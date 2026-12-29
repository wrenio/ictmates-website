import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { calculatorTracker, rememberEntry, trackEvent, trackLink, trackWhatsApp } from '../webstore/src/scripts/analytics.ts';

function visit(t) {
  const events = [];
  const origin = 'https://webstore.pk';
  const location = new URL(origin);
  const storage = new Map();
  const window = {
    location,
    gtag: (...args) => events.push(args),
    sessionStorage: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value),
    },
  };
  const document = { referrer: '' };
  for (const [key, stub] of Object.entries({ location, window, document })) {
    const original = globalThis[key];
    t.after(() => {
      if (original === undefined) delete globalThis[key];
      else globalThis[key] = original;
    });
    globalThis[key] = stub;
  }
  rememberEntry('/');
  return { events, window, document, location };
}

test('a guide visit stays attributed through comparison, pricing and contact without query data', t => {
  const { events, document, location } = visit(t);
  const guide = '/guides/shopify-store-setup-pakistan/';
  document.referrer = 'https://www.google.com/';
  rememberEntry(guide);
  document.referrer = location.origin + guide;
  rememberEntry('/why-wrenio/');
  trackLink(new URL('/pricing/', location));
  document.referrer = location.origin + '/why-wrenio/#comparison';
  rememberEntry('/pricing/');
  trackLink(new URL('/?plan=monthly#contact', location));
  document.referrer = location.origin + '/pricing/';
  rememberEntry('/');
  trackWhatsApp();
  trackLink(new URL('https://example.com/pricing/'));
  assert.deepEqual(events, ['pricing_click', 'contact_click', 'whatsapp_click'].map(name =>
    ['event', name, { entry_path: guide, enquiry_type: 'store', send_to: 'G-QCFERCC3L6' }]));

  location.pathname = '/partners/';
  document.referrer = 'https://example.com/';
  rememberEntry('/partners/');
  trackWhatsApp();
  assert.deepEqual(events.at(-1)[2], { enquiry_type: 'partner', entry_path: '/partners/', send_to: 'G-QCFERCC3L6' });
});

test('WhatsApp navigation stays native and automatic click listeners never see the message', t => {
  const { events } = visit(t);
  const source = readFileSync(new URL('../webstore/src/components/GoogleTagManager.astro', import.meta.url), 'utf8');
  const inline = source.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];
  assert.ok(source.indexOf(inline) < source.indexOf('googletagmanager.com'));
  const target = new EventTarget();
  const context = { window: target, dataLayer: [], Event, Element: class {} };
  runInNewContext(inline, context);
  target.addEventListener('webstore:whatsapp', trackWhatsApp);
  const automatic = [];
  for (const type of ['click', 'auxclick']) {
    target.addEventListener(type, e => automatic.push(e.target.closest().href), true);
  }
  function click(url, button) {
    const link = new URL(url);
    const element = new context.Element();
    element.closest = () => link;
    const event = new Event(button ? 'auxclick' : 'click', { cancelable: true });
    Object.defineProperty(event, 'target', { value: element });
    Object.defineProperty(event, 'button', { value: button });
    assert.ok(target.dispatchEvent(event));
    assert.equal(link.href, url);
  }
  click('https://wa.me/123?text=private', 0);
  click('https://wa.me/123?text=private', 1);
  click('https://wa.me/123?text=private', 2);
  click('https://example.com/', 0);
  assert.deepEqual(automatic, ['https://example.com/']);
  assert.deepEqual(events.map(event => event[1]), ['whatsapp_click', 'whatsapp_click']);
  assert.ok(!JSON.stringify(events).includes('private'));
});

test('invalid paths, previews, blocked storage and unavailable analytics are safe', t => {
  const { window, events } = visit(t);
  rememberEntry('/guides/example/?email=private');
  trackEvent('contact_click', { enquiry_type: 'store' });
  assert.equal(events[0][2].entry_path, undefined);
  window.sessionStorage.getItem = () => { throw new Error('Storage disabled'); };
  rememberEntry('/guides/');
  trackEvent('pricing_click', { enquiry_type: 'store' });
  assert.equal(events[1][2].entry_path, undefined);
  window.location = new URL('http://127.0.0.1:4322/');
  trackEvent('calculator_use', { calculator_name: 'store_cost' });
  assert.equal(events.length, 2);
  window.location = new URL('https://webstore.pk/');
  window.gtag = () => { throw new Error('Tag blocked'); };
  assert.doesNotThrow(() => trackEvent('generate_lead', { enquiry_type: 'partner' }));
});

test('a calculator counts a valid changed result once and omits the numbers', t => {
  const { events } = visit(t);
  const field = { value: '20', defaultValue: '20' };
  const form = Object.assign(new EventTarget(), {
    querySelectorAll: () => [field], checkValidity: () => Number(field.value) >= 0,
  });
  const record = calculatorTracker(form, 'daraz_comparison');
  record();
  form.dispatchEvent(new Event('input'));
  record();
  field.value = '-1';
  record();
  form.dispatchEvent(new Event('reset'));
  field.value = '3456';
  record();
  assert.equal(events.length, 0);
  form.dispatchEvent(new Event('input'));
  record();
  record();
  assert.deepEqual(events, [['event', 'calculator_use', {
    calculator_name: 'daraz_comparison', entry_path: '/', send_to: 'G-QCFERCC3L6',
  }]]);
});

type EnquiryType = 'store' | 'partner';
type Calculator = 'daraz_comparison' | 'store_cost' | 'selling_price';
type Events = {
  calculator_use: { calculator_name: Calculator };
  generate_lead: { enquiry_type: EnquiryType };
  whatsapp_click: { enquiry_type: EnquiryType };
  pricing_click: { enquiry_type: 'store' };
  contact_click: { enquiry_type: 'store' };
};
type TagWindow = Window & {
  gtag?: (command: 'event', name: keyof Events, data: Record<string, string>) => void;
};

const entryKey = 'webstore:entry';
const publicPage = /^\/(?:pricing\/|stores\/|partners\/|why-wrenio\/|(?:ur\/)?guides\/(?:[a-z0-9-]+\/)?)?$/;
let entryPath: string | undefined;

// Keep only a public page path for this tab, never query strings or form data.
export function rememberEntry(path: string) {
  entryPath = undefined;
  if (!publicPage.test(path)) return;
  try {
    const previous = window.sessionStorage.getItem(entryKey);
    if (previous && publicPage.test(previous) && document.referrer.startsWith(window.location.origin + '/')) {
      entryPath = previous;
    } else {
      window.sessionStorage.setItem(entryKey, path);
      entryPath = path;
    }
  } catch {
    // Omit attribution when the browser blocks storage.
  }
}

export function trackEvent<T extends keyof Events>(name: T, params: Events[T]) {
  try {
    if (!['webstore.pk', 'www.webstore.pk'].includes(window.location.hostname)) return;
    (window as TagWindow).gtag?.('event', name, {
      ...params,
      ...(entryPath ? { entry_path: entryPath } : {}),
      send_to: 'G-QCFERCC3L6',
    });
  } catch {
    // A blocked tag must never interrupt a calculation, navigation or enquiry.
  }
}

export function trackWhatsApp() {
  trackEvent('whatsapp_click', { enquiry_type: location.pathname === '/partners/' ? 'partner' : 'store' });
}

export function trackLink(link: HTMLAnchorElement) {
  if (link.origin === location.origin) {
    if (link.pathname === '/pricing/' || (link.pathname === '/' && link.hash === '#pricing')) {
      trackEvent('pricing_click', { enquiry_type: 'store' });
    } else if (link.pathname === '/' && link.hash === '#contact') {
      trackEvent('contact_click', { enquiry_type: 'store' });
    }
  }
}

// Report a tool once per page, after the seller changes a figure and gets a valid result.
export function calculatorTracker(form: HTMLFormElement, name: Calculator) {
  let edited = false;
  let tracked = false;
  form.addEventListener('input', () => { edited = true; });
  form.addEventListener('reset', () => { edited = false; });
  return () => {
    if (!edited || tracked || !form.checkValidity()) return;
    const changed = Array.from(form.querySelectorAll<HTMLInputElement>('input[type="number"]'))
      .some(field => Number(field.value) !== Number(field.defaultValue));
    if (!changed) return;
    tracked = true;
    trackEvent('calculator_use', { calculator_name: name });
  };
}

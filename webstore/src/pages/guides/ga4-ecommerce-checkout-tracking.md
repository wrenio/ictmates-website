---
layout: ../../layouts/EditorialGuide.astro
title: "How to track online store sales and checkout drop-offs with GA4"
description: "Set up GA4 ecommerce events, test your first purchase and use the checkout funnel to investigate where shoppers leave."
published: "2026-12-18"
sections:
  - id: events
    label: "Map events"
  - id: test
    label: "Test a purchase"
  - id: funnel
    label: "Read the checkout funnel"
  - id: ops
    label: "Compare with actual orders"
---

<h2 id="events">Map one event to each real store action</h2>

Connect your store to the intended Google Analytics 4 property and web data stream using the platform’s ecommerce integration or Google Tag Manager. Follow the controls for consent that apply to your store. Pick a single implementation to own each event so an integration and a custom tag don't both send the same order. Check that item IDs are stable across actions.

- **`view_item`** when a shopper views a product detail page. Send the item or selected variant.
- **`add_to_cart`** after a product is successfully added to the cart. Include the quantity added.
- **`begin_checkout`** when the checkout actually starts. Send the current basket.
- **`add_shipping_info` and `add_payment_info`** at the corresponding checkout steps if the integration supports them.
- **`purchase`** once a valid order is placed at the defined confirmation point. Send a unique `transaction_id`, `value`, `currency` and the `items` array. Set event `value` to the sum of item prices times quantities. Send shipping and tax in their own fields. [Google's recommended event reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)

<h2 id="test">Verify a real test journey before reading reports</h2>

Use a test property or the integration’s debug mode and a checkout that won’t book a real courier. Place one order on a phone and another as a guest on desktop. In DebugView, follow the event sequence and confirm item IDs, quantities and numeric amounts. If the checkout uses a separate domain, check that the consented session and purchase tracking still work across the handoff. Reload the confirmation page and confirm that the implementation avoids sending another purchase for the same order. Leave payment details, phone numbers and emails out of analytics. [Google's purchase event walkthrough](https://developers.google.com/analytics/devguides/collection/ga4/set-up-ecommerce)

<h2 id="funnel">Find where shoppers leave checkout</h2>

Use [GA4’s checkout journey report](https://support.google.com/analytics/answer/14000977?hl=en) if your integration sends its required events, or create a Funnel exploration with product view → cart → checkout → purchase. Keep the date range, device segment and counting unit consistent. Use users through ordered steps to interpret a funnel. Use event counts separately to look for duplicate tags.

In an illustrative checkout funnel, 120 users begin checkout, 84 provide payment information and 60 purchase. Checkout-to-purchase completion is **50%**. The largest measured drop is between checkout start and payment details, with 36 fewer users reaching that step. Test for an unexpected delivery charge or required field before drawing a conclusion. A tracking gap is also possible, so compare with your platform’s order admin and test each payment method on mobile.

<h2 id="ops">Compare analytics with actual fulfilment records</h2>

A placed cash-on-delivery order can show up in analytics before it is delivered or paid. Use store, courier and bank records for kept orders and cash received. Compare these with the analytics trend by order period, and check how the integration handles cancellations and refunds. Some shoppers decline analytics consent, so the two totals can legitimately differ.

Related guides include [WhatsApp checkout recovery](/guides/abandoned-checkout-whatsapp/) and [COD payout reconciliation](/guides/cod-payout-reconciliation-pakistan/).

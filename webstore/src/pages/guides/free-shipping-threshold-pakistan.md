---
layout: ../../layouts/EditorialGuide.astro
title: "How to set a free-shipping threshold for your online store in Pakistan"
description: "Find a minimum order value for free shipping in PKR using basket margin, courier costs and the contribution you want to keep."
published: "2026-12-18"
sections:
  - id: inputs
    label: "Build the inputs"
  - id: example
    label: "Calculate the threshold"
  - id: rollout
    label: "Test the offer"
---

<h2 id="inputs">Use basket economics and the courier cost you will pay</h2>

Base a free-shipping threshold on what a basket contributes before outbound delivery. The basket subtotal is the amount paid for merchandise after discounts, excluding delivery and any sales tax you collect and remit. Subtract the cost of the goods and percentage fees from that amount. Estimate the resulting share from orders that resemble the baskets you want the offer to attract.

Record fixed amounts separately. Include the outbound cost you pay, packaging, flat order fees, and any allowance for failed or refunded parcels you have allocated per kept order. Avoid counting one charge both in the margin and as a separate cost. Choose the PKR contribution per kept order that you still want available for overhead and earnings.

<p><a href="/downloads/free-shipping-threshold-pkr.txt" download="free-shipping-threshold-pkr.csv">Download the free-shipping threshold worksheet (CSV)</a>.</p>

Open the file in Excel or your spreadsheet app using comma as the delimiter. Enter rates as percentages, for example 30%. Use another row for a different courier zone or weight class. If your app imports formulas as text, use the calculation below.

<h2 id="example">Calculate a minimum order value in PKR</h2>

**Minimum basket subtotal = (outbound courier charge + other fixed order costs + target contribution) ÷ basket margin rate after percentage fees.**

Example assumptions provided for illustration:

- Basket margin after product costs and percentage fees is **30%**.
- Outbound courier charge is **PKR 210**.
- Packaging, flat fees and expected return costs together are **PKR 90** per kept order.
- Target contribution is **PKR 300** per kept order.

The threshold is **PKR 2,000**, since PKR 600 ÷ 0.30 = PKR 2,000. At a 24% margin the same costs and target call for **PKR 2,500**. A basket with no positive margin before fixed costs cannot support this calculation. Round your threshold up to a practical amount.

<h2 id="rollout">Test the promotion on a few representative baskets</h2>

Use the subtotal after discounts if your checkout supports that rule. Test a basket just below, exactly on and just above the threshold. Include a discount code, a bulky parcel and an address outside your normal service area. If the store calculates eligibility on a different basis, show the rule clearly and test the actual amount charged on a phone.

Track how much you keep per dispatched order as well as how many shoppers reach the threshold. An increase in basket value can still leave less contribution when popular low-margin products or heavy parcels trigger free shipping. Compare actual orders by courier zone and product mix. Use the results to adjust the threshold, the eligible products or the service area.

See the [PKR selling-price calculator](/guides/selling-price-calculator-pkr/), [courier quote worksheet](/guides/ecommerce-courier-pakistan/) and [guide to bundle pricing](/guides/product-bundle-pricing-pkr/).

---
layout: ../../layouts/EditorialGuide.astro
title: "How to reconcile COD payments and courier payouts in Pakistan"
description: "Match delivered cash-on-delivery orders to courier statements and bank deposits with a reusable PKR payout tracker."
published: "2026-12-18"
sections:
  - id: records
    label: "What to export"
  - id: match
    label: "Match orders and deposits"
  - id: example
    label: "Worked example"
  - id: exceptions
    label: "Resolve differences"
---

<h2 id="records">Collect the three records for the same payout period</h2>

A COD sale creates three different records. Your store shows what you expected the customer to pay. The courier settlement shows what the courier collected and deducted. Your bank statement shows what reached your account. Reconcile all three before marking a payout as settled.

- **Orders or dispatches.** Export order ID, courier, tracking number, dispatch date and expected COD amount. Include the shipping charge only if the courier collected it from the buyer.
- **Courier settlements.** Keep the payout reference, parcel-level lines and the breakdown of fees, withholding and credits. Use the courier’s official settlement statement to verify unusual adjustments.
- **Bank deposits.** Record the posting date, reference and credit amount. Use a single row per deposit. Keep the original export separate so you can trace any change.

<p><a href="/downloads/cod-payout-tracker-pkr.txt" download="cod-payout-tracker-pkr.csv">Download the COD parcel tracker (CSV)</a> and <a href="/downloads/cod-bank-payout-check-pkr.txt" download="cod-bank-payout-check-pkr.csv">download the bank payout check (CSV)</a>.</p>

Open the two CSV files in Excel or your spreadsheet app using comma as the delimiter. Replace the fictional examples and keep tracking numbers as text if they start with zero. Enter zero for a confirmed zero and leave an amount blank while you are waiting for it. The parcel file has 100 prepared lines and the bank file has 50. Use a fresh copy for the next group of settlements. If your app imports formulas as text, use the calculations below.

<h2 id="match">Match parcel lines first, then reconcile each deposit</h2>

1. Match the courier’s tracking number and your courier account to the store order. Where one order used two parcels, check which parcel actually carried the COD amount.
2. Enter each settlement line once. Use **courier + payout reference** as the batch key and **courier + tracking number** to look up the parcel. The same tracking number can appear on a later credit or reversal. Verify whether the second entry is a duplicate or a real adjustment.
3. Calculate the expected deposit as **gross cash collected − fees − withholding + net adjustments**. A credit is positive and an extra deduction is negative. Use a separate line for a batch-level adjustment if the statement gives no parcel reference.
4. Add the expected net amounts for each payout reference and copy the total into the bank payout check. Check all expected lines are complete before using the sum. If the courier combines batches in one payment, combine their expected amounts before entering the single bank credit. For a split deposit, total only the deposits confirmed for that payout and note their references.

<h2 id="example">Worked example in PKR</h2>

A fictional courier batch contains PKR 3,200 and PKR 2,600 in collections. It deducts PKR 360 in total service fees and PKR 116 in withholding shown on the statement, then credits PKR 50 for an overcharge. The expected deposit is **PKR 5,374**. If the bank shows PKR 5,274, the shortfall is **PKR 100**. Record it as an open difference and check the statement for a missed adjustment before disputing it.

Use the withholding amounts on your own statements and retain any supporting certificates. The tracker reconciles cash settlements. Confirm the tax treatment for your business with a qualified adviser. See the [Federal Board of Revenue's sales tax rules for digitally ordered taxable goods](https://download1.fbr.gov.pk/SROs/2025858833282SRO1429DATED04-08-2025.pdf).

<h2 id="exceptions">Follow up on missing or unexpected amounts</h2>

Sort exceptions by the courier’s agreed payout date. For a late deposit, collect the payout reference, tracking numbers, expected net amount, bank date range and a redacted excerpt. Ask the courier whether the payout was held, combined or paid under another reference. Keep an owner and follow-up date until the difference is resolved. Restrict access to the tracker and leave customer names and phone numbers out of it.

See the [COD setup guide](/guides/cash-on-delivery-pakistan/), the [courier comparison worksheet](/guides/ecommerce-courier-pakistan/) and the [COD returns guide](/guides/reduce-cod-returns-pakistan/).

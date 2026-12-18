---
layout: ../../layouts/EditorialGuide.astro
title: "Google Merchant Center and product feeds for Pakistani sellers"
description: "Check which Google Shopping destinations apply to your store, prepare a product feed and improve product discovery in organic Search."
published: "2026-12-18"
sections:
  - id: eligibility
    label: "Check destination eligibility"
  - id: feed
    label: "Map your product feed"
  - id: review
    label: "Verify a small upload"
  - id: search
    label: "Improve organic product visibility"
---

<h2 id="eligibility">Check country and feature eligibility first</h2>

A product feed sends Google the title, price, stock status, link and other details for each sellable item. Before building a feed, identify where buyers can complete checkout and receive delivery. Then verify that Google supports the feature you need for that destination.

As checked on 18 December 2026, Pakistan was absent from Google’s [supported target countries for Shopping ads and free listings](https://support.google.com/merchants/answer/12472394?hl=en) and [list of beta targets](https://support.google.com/merchants/answer/7101265?hl=en). Google includes Pakistan in its [Shopify product sync country and language table](https://support.google.com/merchants/answer/13693394), which describes sending catalogue data to Merchant Center. A synced item still needs the target country and programme to be eligible before Google can serve it through that feature. Check your account’s target countries, shipping settings and the product’s status for the specific programme before planning a domestic Shopping campaign.

If you sell abroad, choose a supported destination where your business can legitimately ship, accepts payment and handles returns. Use the actual storefront language, currency and delivery rules for that destination. A Pakistan-only store can start with the organic Search steps below.

<h2 id="feed">Map your product fields before you upload</h2>

Start with a small set of products, including one item with variants. Use Merchant Center’s product data specification to check which fields are required for your product category and target country. [Google product data specification](https://support.google.com/merchants/answer/7052112?hl=en)

- **ID.** Use a stable identifier for each sellable variant. For example, give a navy kurta in M and L distinct IDs and group the variants with the same item group ID where applicable.
- **Title, description and link.** Name the item and its relevant options. Use the public landing page where shoppers can see and buy that product.
- **Image.** Use a crawlable product photo that shows the exact item. Check that the image link resolves on its own.
- **Price and availability.** Use a supported currency and keep the feed, landing page and checkout in agreement for the destination.
- **Identifiers.** Use the genuine brand and manufacturer identifiers when assigned and required. Check the rules for products without identifiers before populating those fields.

<h2 id="review">Verify your site and test one primary data source</h2>

In an eligible setup, verify and claim the website as required in Merchant Center. Create a test batch using the platform sync, a Google Sheets template or the file upload route suited to your shop. Use one primary source for those offers so two uploads don't compete over price or stock. [Merchant Center product data sources](https://support.google.com/merchants/answer/14990942?hl=en)

Review the item status for the target country after processing. Check an in-stock item and an out-of-stock item. If the item is disapproved, open the exact issue and compare what the feed sends with the page and checkout in that country. Fix the source of the mismatch before adding the rest of the catalogue.

<h2 id="search">Help Google find products in organic Search</h2>

Give each product a crawlable landing page with links from category pages. Keep the public price, availability and product details consistent with the structured data when your site supports it. Submit a sitemap of the preferred product URLs and inspect an example in Search Console. Google describes a product feed as an additional way to share inventory and treats organic Search visibility separately. [Google Search Central guidance on sharing product data](https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google)

Follow the [product URL inspection guide](/guides/ecommerce-product-page-indexing/) and [product-page SEO guide](/guides/product-page-seo-pakistan/).

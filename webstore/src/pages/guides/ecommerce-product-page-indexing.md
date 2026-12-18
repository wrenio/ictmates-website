---
layout: ../../layouts/EditorialGuide.astro
title: "How to get ecommerce product pages indexed in Google"
description: "Use Google Search Console to diagnose missing ecommerce product pages, verify canonical URLs and submit a useful sitemap."
published: "2026-12-18"
sections:
  - id: check
    label: "Inspect the exact URL"
  - id: diagnose
    label: "Diagnose the status"
  - id: variants
    label: "Check variants and links"
  - id: recheck
    label: "Verify and recheck"
---

<h2 id="check">Inspect the exact product URL in Search Console</h2>

Start with a named product that is live and in stock. Open its product link from the category in a private browser window. Copy the final URL after any redirects, then inspect that URL in the property you own in Google Search Console. Look for its last crawl, the indexing reason and the canonical Google selected. [Google's URL Inspection guide](https://support.google.com/webmasters/answer/12482179)

The standard report describes Google’s stored information about the page. A live test checks whether Google can fetch the current version and detects some indexing barriers. Use it after fixing an issue and keep the result next to the standard report in your notes.

<h2 id="diagnose">Decide what to do for the reported status</h2>

- **URL is unknown to Google.** Check that a browsable category links directly to the product. Confirm that your sitemap includes the final URL and that Search Console can read the sitemap. Test the live page to verify that Google can access it.
- **Discovered – currently not indexed.** Google knows the URL. Look for the last crawl date, check for accidental gating and make sure the product remains accessible through the catalogue.
- **Crawled – currently not indexed.** Inspect the rendered page, its product details and similar URLs. A product page should show the actual item, images and buying information even on mobile. Check whether almost identical catalogue copies or filter URLs are competing with it.
- **Duplicate or alternate canonical.** Open the canonical Google selected. If it is the product you intended to represent, check that the preferred URL matches your internal links and sitemap. If it is wrong, correct conflicting page canonicals, redirects, internal links and sitemap URLs.
- **Excluded by noindex or blocked by robots.txt.** Review the specific instruction on the live page. For a product intended for search, remove an accidental block and let Google access the page to read its indexing directives. Keep private, staging and checkout pages protected.

<h2 id="variants">Give variants a consistent URL and a way to be found</h2>

Suppose your shop has a kurta page and query URLs for blue and green. If one product page contains all the choices and is the preferred search landing page, keep that product URL in the sitemap, canonical tag and category link. Let variant links show the correct option when useful. If your store uses separate variant pages with a different architecture, follow the platform’s supported configuration and Google’s variant guidance before changing the canonicals. [Google ecommerce URL guidance](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites)

Use normal links from categories to product pages. Make sure pagination or a collection view lets shoppers and crawlers reach products beyond the first screen. Add the final canonical product URLs you want indexed to the sitemap. Review a small sample from each category before making site-wide changes.

<h2 id="recheck">Verify the fix and record what changed</h2>

Run a live test after the fix, note the date and submit a request for a priority URL if useful. For a catalogue, submit or update the sitemap. Use the same URL on a later check and compare the crawl date and reason. Google decides which pages enter its index and when. [Google URL Inspection and indexing requests](https://support.google.com/webmasters/answer/9012289)

If the page is already indexed, check its content with the [product-page SEO guide](/guides/product-page-seo-pakistan/). For a product feed, see [Merchant Center for Pakistani sellers](/guides/google-merchant-center-pakistan/).

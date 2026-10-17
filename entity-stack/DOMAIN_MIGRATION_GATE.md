# Domain migration gate: mavenu.co → mavenugroup.com

**Status: BLOCKED pending live-domain verification.**

The base branch (`main`) already uses `https://mavenugroup.com/` in its HTML canonicals, structured data, Open Graph URLs, and sitemap (migrated by PR #1). This branch adds new files only and does not change main's existing pages. Repository consistency is necessary but does not prove the live migration is complete; DNS, TLS, old-host redirects, email authentication, webmaster properties, and live forms remain external release gates.

Before switching:
1. Confirm `mavenugroup.com` and `www.mavenugroup.com` resolve to the intended production host and have valid TLS.
2. Confirm the host serves the complete production site at the new domain, including assets, forms, confirmation routes, privacy, and terms.
3. Configure permanent one-to-one redirects from every old `mavenu.co` URL to the corresponding new URL at the old domain's DNS/hosting layer. A `_redirects` file deployed only on the new domain cannot redirect requests that never reach that deployment.
4. Confirm email at `hello@mavenugroup.com` is live and SPF, DKIM, and DMARC are configured.
5. Verify the new domain in Google Search Console and Bing Webmaster Tools; preserve old properties to monitor migration.
6. Verify that all indexable HTML pages use `mavenugroup.com` for canonical tags, structured data URLs/IDs, Open Graph URLs, and any absolute site links; verify the sitemap and robots sitemap reference. Audit downloadable assets separately for hard-coded legacy URLs.
7. Ensure thank-you and form-confirmation pages are not in the XML sitemap and have appropriate noindex behavior.
8. Crawl both domains, verify redirect status and destinations, test forms, and compare every indexable route before announcing completion.

The branch sitemap is a proposed `mavenugroup.com` sitemap, not evidence that the host is live. Do not submit it until the domain is live and every listed URL returns the expected page. Search engines choose canonical URLs based on multiple signals; markup alone does not guarantee selection.

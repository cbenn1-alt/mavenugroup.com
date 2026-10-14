# Domain migration gate: mavenu.co → mavenugroup.com

**Status: BLOCKED pending live-domain verification.**

Repository inspection found existing HTML canonicals, structured data, Open Graph URLs, and the sitemap consistently pointing to `https://mavenu.co/`. A domain switch must be atomic. Updating only the homepage or a few pages would split canonical signals.

Before switching:
1. Confirm `mavenugroup.com` and `www.mavenugroup.com` resolve to the intended production host and have valid TLS.
2. Confirm the host serves the complete production site at the new domain, including assets, forms, confirmation routes, privacy, and terms.
3. Configure permanent one-to-one redirects from every old `mavenu.co` URL to the corresponding new URL at the old domain's DNS/hosting layer. A `_redirects` file deployed only on the new domain cannot redirect requests that never reach that deployment.
4. Confirm email at `hello@mavenugroup.com` is live and SPF, DKIM, and DMARC are configured.
5. Verify the new domain in Google Search Console and Bing Webmaster Tools; preserve old properties to monitor migration.
6. Replace canonical tags, structured data URLs/IDs, Open Graph URLs, internal absolute links, sitemap, robots sitemap reference, and any hard-coded URL in downloadable assets.
7. Ensure thank-you and form-confirmation pages are not in the XML sitemap and have appropriate noindex behavior.
8. Crawl both domains, verify redirect status and destinations, test forms, and compare every indexable route before announcing completion.

Do not submit the draft sitemap until the domain is live and every listed URL returns the expected page. Search engines choose canonical URLs based on multiple signals; markup alone does not guarantee selection.

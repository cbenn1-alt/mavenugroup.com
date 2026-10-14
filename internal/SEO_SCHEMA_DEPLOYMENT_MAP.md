# MavenuGroup.com Definitive Schema Deployment Map

**Repository:** `cbenn1-alt/mavenugroup`  
**Prepared:** 2026-10-14  
**Scope:** Structured data, sitemap hygiene, and crawler directives.

## 1. Canonical-domain gate

The current source files declare **`https://mavenu.co/`** as canonical. The existing `index.html`, page-level canonical tags, Open Graph URLs, schema block, sitemap, and robots directive use that host. This change therefore keeps schema identifiers, sitemap URLs, and robots aligned to `mavenu.co`; it does **not** silently migrate the site to `mavenugroup.com`.

Before treating `MavenuGroup.com` as the production canonical domain, verify the chosen primary host and redirect behavior, then migrate **all** canonical tags, Open Graph URLs, structured-data IDs, sitemap URLs, robots sitemap directive, hosting-domain settings, and redirects in one release. Do not mix `.co` and `.com` identifiers in the same entity graph.

## 2. Implementation model

The current static site loads `/assets/site.js` on its HTML pages. This release adds one shared, route-aware JSON-LD `@graph` to that script. At runtime it removes the legacy standalone Organization block, then emits a single graph for each indexable page. The graph uses the page's canonical URL as the page identifier and links each page to the same Organization and WebSite entities.

The graph contains:
- **Organization** — `#organization`, legal name `Mavenu Ltd. Co.`, brand `Mavenu`, logo and social-card image.
- **WebSite** — `#website`, published by the Organization.
- **WebPage** or the most applicable page subtype.
- **BreadcrumbList** on non-homepage indexable pages.
- **Service** only on actual solution, industry, revenue-review, pilot, managed-service, enterprise-review, and multi-location service pages.
- **CollectionPage** on solution, industry, resources, and service-package collections.
- **ItemList** on the Solutions and Industries collection pages, generated from the visible in-page links.
- **FAQPage** on `/faq/`, generated from the visible question-and-answer disclosure elements.
- **WebApplication** on the interactive revenue calculator and workflow explorer.

No unsupported phone, street address, geographic service area, founder profile, social-profile URLs, prices, reviews, ratings, or guaranteed outcomes are invented. The site does not currently publish a verifiable storefront address, a founder profile page, a site-search endpoint, public product pricing, or a reviews corpus. Accordingly, this release does not add LocalBusiness/ProfessionalService, Person, SearchAction, Offer/OfferCatalog, Product, Review/AggregateRating, Article/BlogPosting, HowTo, DefinedTermSet, or Report markup.

## 3. Page-by-page deployment map

The table covers the canonical URLs in the sitemap after adding the public Privacy Policy page. Every indexable page receives the shared Organization and WebSite entities; the table lists its page-specific schema.

| Canonical path | Page-specific structured data |
|---|---|
| `/` | Organization + WebSite + WebPage |
| `/about/` | Organization + WebSite + AboutPage + BreadcrumbList |
| `/client-readiness/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/contact/` | Organization + WebSite + ContactPage + BreadcrumbList |
| `/data-lifecycle/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/data-practices/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/decision-brief/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/deployment-plan/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/engagement/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/enterprise-review/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/expansion-decision/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/faq/` | Organization + WebSite + FAQPage + BreadcrumbList |
| `/how-it-works/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/implementation-roles/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/implementation/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/industries/` | Organization + WebSite + CollectionPage + ItemList + BreadcrumbList |
| `/industries/electrical/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/industries/hvac/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/industries/plumbing/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/industries/restoration/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/industries/roofing/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/inquiry-guide/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/integration-readiness/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/managed-service/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/measurement/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/multi-location/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/operations-health/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/pilot-economics/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/pilot-scorecard/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/pilot/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/portfolio-governance/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/privacy/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/procurement/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/proof-methodology/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/proposal-request/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/readiness/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/resources/` | Organization + WebSite + CollectionPage + BreadcrumbList |
| `/revenue-opportunity/` | Organization + WebSite + WebPage + WebApplication + BreadcrumbList |
| `/revenue-playbook/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/revenue-review/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/review-prep/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/rollout-planner/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/sales-handoff/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/scope-builder/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/service-commitments/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/service-packages/` | Organization + WebSite + CollectionPage + BreadcrumbList |
| `/solutions/` | Organization + WebSite + CollectionPage + ItemList + BreadcrumbList |
| `/solutions/ai-receptionist/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/solutions/customer-reactivation/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/solutions/estimate-recovery/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/solutions/lead-qualification-booking/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/solutions/missed-call-recovery/` | Organization + WebSite + WebPage + Service + BreadcrumbList |
| `/sow-builder/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/standards/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/start/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/transition-plan/` | Organization + WebSite + WebPage + BreadcrumbList |
| `/workflow-demo/` | Organization + WebSite + WebPage + WebApplication + BreadcrumbList |

## 4. Noindex / excluded routes

These routes are not sitemap entries and should not emit structured data:
- `/terms/` — draft terms; `noindex,nofollow`.
- `/thank-you/` — submission confirmation; `noindex,nofollow`.
- `/contact-received/` — submission confirmation; `noindex,follow`.
- `/enterprise-received/` — submission confirmation; `noindex,follow`.
- `/proposal-received/` — submission confirmation; `noindex,nofollow`.
- `/review-received/` — submission confirmation; `noindex,follow`.
- `/404.html` — noindex error template.

The shared script removes legacy JSON-LD and exits on any page whose robots meta contains `noindex`. The 404 template's incorrect canonical-to-contact reference and legacy JSON-LD block are also removed in this change. The robots file intentionally does not block these URLs, because crawlers must be able to fetch the page to read its `noindex` directive. They remain excluded from the sitemap.

## 5. Sitemap and robots policy

- `/sitemap.xml` contains only canonical indexable URLs, including `/privacy/`; no confirmation pages, draft terms, or 404 page.
- `/robots.txt` allows crawling and points to `https://mavenu.co/sitemap.xml`.
- `robots.txt` is a crawl directive, not an access-control mechanism.
- No `lastmod` timestamps are fabricated.

## 6. Validation and release gates

1. Confirm the primary domain decision: `mavenu.co` or `mavenugroup.com`.
2. Confirm every public indexable page has one canonical URL and that its host matches the sitemap and Organization/WebSite IDs.
3. Deploy the branch through the existing release process; do not upload internal documentation or a source ZIP as public site content.
4. Test representative pages: homepage, About, Contact, FAQ, one solution page, one industry page, calculator, workflow demo, and Privacy Policy.
5. Validate the rendered JSON-LD using Schema.org Validator and Google Rich Results Test where supported. FAQ structured data is semantically valid, but a typical commercial website should not expect a Google FAQ rich result.
6. Check Search Console for sitemap processing, canonical selection, indexing, and structured-data errors after deployment.
7. Keep pricing, reviews, service-area claims, and founder/social identifiers out of schema until the same facts are accurately published on the site.

**Release boundary:** This branch changes the GitHub source. It does not merge to `main`, change the hosting provider's primary domain, or deploy the production site.

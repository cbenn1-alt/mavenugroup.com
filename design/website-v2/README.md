# Mavenu Group — Corporate Website Design Preview V2

## Scope
An **isolated, static, responsive 10-page design proposal** using the evergreen/lime/teal branding and the current Mavenu Ltd Co business identity. The existing root website (and its advanced production release process, forms, analytics, and operations controls) is **intentionally preserved**.

Open this directory with a local static server, e.g. `python -m http.server 8080` from the repository root, then visit `http://localhost:8080/design/website-v2/`.

## Pages
Home / Solutions / Industries / Platforms / Approach / Company / Investors / Contact / Privacy / Terms.

## Public claims / evidence boundaries
- Proposed agriculture and election platforms are *concepts*, not validated customer deployments.
- The proposed **$250,000** financing and 95k/50k/35k/30k/25k/15k spending allocations are *uncommitted illustrative scenarios*.
- Current company identity remains **Mavenu Ltd Co**, trading as Mavenu Group. No claim that Delaware reincorporation or subsidiaries are complete.
- The election technology offering is described as nonpartisan, with private campaign datasets segregated from official-source public data.
- The 120-increment architecture is a planning standard, not a measured product maturity or a claim of gate completion.
- Privacy and Terms are explicitly *draft* and not approved for publication.

## Accessibility and privacy
- Semantic page structure, skip link, focus styles, responsive menu, reduced-motion adaptation, labelled inputs and email-only inquiry workflow.
- Inquiry form does not submit to a server. It opens the user's mail application after local HTML validation. No contact-form backend is represented.
- Every preview page has `noindex,nofollow`. No public production redirect, canonical or sitemap is changed.

## V2 readiness checks
1. Verify all 10 pages and links work from the preview base directory (including mobile navigation).
2. Run accessibility review (keyboard, screen reader, WCAG 2.2 AA where applicable).
3. Review copy and numerical assumptions with executive/finance/domain owners.
4. Replace graphic placeholders with separately approved final visual assets and confirm mark/IP rights.
5. Approve Privacy and Terms with competent review and verify real production data flows.
6. Integrate approved changes into the **existing root site** only after test/release impact review.
7. Re-run repository production release scripts, CI, and Netlify form/DNS/TLS validation as applicable.

This is not an authorized release or production deployment. No existing public-site files are overwritten.

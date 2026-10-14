[README.md](https://github.com/user-attachments/files/32975600/README.md)
# v116 update — distinct legal approval references

Production evidence may count policy publication URLs only when the Privacy and Terms approval references are distinct and neither is substituted with a published policy-page URL. These are self-reported inventory checks, not independently verified legal approval.

# mavenugroup.com v116 — Production-site root evidence integrity

The public website is preserved: **64 HTML pages, 56 sitemap URLs, and four Netlify forms**. The public-only deployment ZIP excludes internal agency documentation.

## Release commands

```sh
python -m pip install beautifulsoup4
python operations/release_v116.py build
python operations/release_v116.py verify
python operations/deployment_rehearsal_v116.py --output ../Mavenu_v116_local_rehearsal.json
python operations/verify_rehearsal_v116.py ../Mavenu_v116_local_rehearsal.json
python operations/test_rehearsal_binding_v116.py
```

The loopback-only HTTP rehearsal now collects individual SHA-256 body hashes for **all 74 public files**, as well as all 56 sitemap routes, four confirmation routes and HTTP statuses for six blocked routes. Independent verification requires the exact 74-name/hash mapping from the attested public deployment ZIP. Missing, extra and tampered file entries cause rejection. This attestation does not authenticate the person who produced the archive.

Do not upload the full source ZIP to Netlify. Use `Mavenu_co_Website_v116_PUBLIC_DEPLOY.zip` for manual deployment. The external attestation and rehearsal JSON are release records, not public content.

**Commercial status: NO-GO.** Local HTTP checks do not emulate live Netlify forms, DNS, TLS, legal review or authenticated HighLevel delivery.

## v116 response-metadata attestation

The local rehearsal records SHA-256 body hashes plus status, MIME type, and response length per public file. Run `python operations/deployment_rehearsal_v116.py --output ../Mavenu_v116_local_rehearsal.json`, then `python operations/verify_rehearsal_v116.py ../Mavenu_v116_local_rehearsal.json`. These checks exercise a local loopback ZIP server, not production Netlify.

## v116 HEAD response contract

The local HTTP rehearsal issues both GET and HEAD for every public-file path. HEAD must return HTTP 200, the expected content type and byte length, and no response body. Independent verification compares each recorded HEAD response with the v116 deployment ZIP. This does not prove Netlify HEAD handling.

## v116 byte-for-byte archive reproduction

Run `python operations/release_v116.py verify` to repeat the full static audit, manifest and SHA-256 attestation checks, and independently regenerate both distribution ZIPs in a temporary directory. Verification fails if the rebuilt public or source ZIP differs by even one byte from the distributed archive. This also detects changes in ZIP ordering, compression and file metadata that file-content comparisons alone do not catch.

Run `python operations/test_reproducible_archives_v116.py` for five regression checks; GitHub Actions runs these checks on every push and pull request. The regeneration process does not overwrite either distribution archive and does not establish authenticated signing or production deployment.

## v116 CI handoff (four files + evidence manifest)

After `build`, independent `verify` and `deployment_rehearsal_v116.py --output ../Mavenu_v116_local_rehearsal.json`, run:

```sh
python operations/ci_handoff_v116.py build
python operations/ci_handoff_v116.py verify
python operations/test_ci_handoff_v116.py
```

The GitHub Actions workflow uploads the verified source ZIP, Netlify ZIP, external SHA-256 attestation, local HTTP rehearsal report, and CI handoff manifest together as one downloadable artifact. The handoff builder refuses to overwrite an existing directory. Copying occurs *outside* the source tree so reproducible ZIP verification remains valid. GitHub Actions validates local ZIP behavior only; no production deployment is implied.

## v116 portable handoff verification

The CI handoff now includes `VERIFY_HANDOFF.py` (Python standard library only). Download or extract the CI handoff and run `python VERIFY_HANDOFF.py <handoff-folder-or-zip>`. The script checks package fingerprints, release attestation, file inventory, source/deploy byte parity, public-file rehearsal fingerprints, and release identifiers offline. The portable verifier now checks every recorded GET and HEAD response (including HEAD empty-body evidence), all 56 sitemap routes, all four confirmation pages, six blocked-route statuses, inquiry coverage, and required evidence fields against the exact attested ZIP. The repository-backed verifier remains available as a second implementation. Neither proves live Netlify or HighLevel activation.

## v116 cross-platform archive safety

Both the repository release validator and offline `VERIFY_HANDOFF.py` reject archive paths that can alias on case-insensitive or Unicode-normalizing filesystems, reserved Windows device names, alternate-data-stream colons, trailing spaces/dots, and control characters. Run `python operations/test_ci_handoff_v116.py` for eight additional regression checks. This is a local extraction-safety guard, not authenticated signing.

## v116 archive hierarchy protection

Archive preflight rejects an entry that must be both a regular file and a directory for another entry (for example, `assets` alongside `assets/site.js`), including case-insensitive and Unicode NFC variants. Run `python operations/test_archive_hierarchy_v116.py` for direct regression tests; the CI handoff verifier applies the same rule to the source, deployment, and handoff ZIPs.

## v116 — full ZIP payload-integrity gate

The portable `VERIFY_HANDOFF.py` preflights and reads **every ZIP entry** in the source, deployment and handoff archives with `ZipFile.testzip()`, rejecting CRC mismatches and unreadable compressed payloads, even for historical source files not used by the public deployment. Run `python operations/test_zip_payload_integrity_v116.py` for adversarial tests. These are offline release checks, not evidence of live deployment or authenticated provenance.

## v116 — independent inquiry-form markup verification

The standard-library portable handoff verifier inspects the four form HTML documents inside the attested public deployment ZIP. It requires the intended POST destination, Netlify form registration and matching hidden form-name, a present and optional honeypot field, an unchecked required contact-consent checkbox, a Privacy link inside the form, and a submit button. Run `python operations/test_portable_form_contract_v116.py` for ten markup regression tests. This verifies static markup only; it cannot prove Netlify or HighLevel receives a real submission or that the policies are legally approved.

## v116 — reject ambiguous inquiry-form HTML

The portable handoff verifier rejects duplicate HTML attributes, nested or unclosed forms, and unmatched form closing tags on the four inquiry pages. These checks prevent ambiguous form controls from passing offline assurance. Run `python operations/test_portable_form_ambiguity_v116.py` for the dedicated regression suite. This static inspection is not proof of real production form delivery.

## v116 — offline business-field and attribution contract

The portable CI handoff verifier enforces a versioned schema for each inquiry form: exact field names, control types, requiredness, no disabled business fields, and all six hidden attribution fields with matching source markers. Missing, extra, duplicate, renamed or silently optional business fields fail verification. Run `python operations/test_portable_form_fields_v116.py`. This does not establish correct live Netlify/HighLevel field mapping.

### v116 frozen dropdown-choice contract
`operations/portable_handoff_v116.py` independently checks SHA-256 fingerprints of all
inquiry dropdown markup (option text, values, placeholder, and order). A change
requires an explicit schema update and reviewed new CI handoff. Run
`python operations/test_portable_select_options_v116.py` before building.
These checks do not establish live form delivery or legal approval.

## v116 accessibility contract

The portable handoff verifier independently checks form field label associations and unique control IDs. Run `python operations/test_portable_form_labels_v116.py` from the project root. The release remains local-only until the go-live gate is satisfied.

## v116 inquiry label-content integrity

The portable handoff verifier now checks that form-control labels contain non-whitespace text and are not explicitly marked `hidden` or `aria-hidden="true"`. Run `python operations/test_portable_label_content_v116.py`. This check complements, but does not replace, manual accessibility testing.

## v116 — readable accessible label text

The offline handoff verifier excludes text in explicitly hidden descendants when checking inquiry-field labels. Labels containing only zero-width Unicode format characters, whitespace or punctuation fail the release. Run `python operations/test_portable_readable_labels_v116.py` for regression tests. This narrow static safeguard does not replace manual screen-reader testing.

## v116 — inquiry-form operability guard

Portable release verification rejects disabled fieldsets inside an inquiry form, read-only or inert business fields, and inert forms. These static checks cannot substitute for browser testing or live submission and CRM reconciliation. Test: `python operations/test_portable_form_operability_v116.py`.

## v116 — inquiry-form visibility guard

Portable handoff verification rejects forms, business controls or nested fieldsets explicitly hidden with `hidden`, `inert`, `aria-hidden="true"`, or inline `display:none` / `visibility:hidden` / `visibility:collapse`. This targeted static audit does not infer computed CSS or prove actual browser accessibility. Test: `python operations/test_portable_form_visibility_v116.py`.

## v116 — inherited inquiry visibility

The portable handoff verifier rejects inquiry forms and business controls placed beneath explicitly hidden, inert, or `aria-hidden` ancestors, including inline `display:none` and `visibility:hidden` wrappers. Intentionally hidden attribution inputs and the Netlify honeypot remain exempt as controls, but the business form itself must remain accessible. Run `python operations/test_portable_ancestor_visibility_v116.py`. This is a static markup check and does not detect computed CSS or browser-specific behavior.

## v116 — machine-readable launch-readiness record

After building and verifying the release, running the local rehearsal, and creating the verified CI handoff:

```sh
python operations/test_launch_readiness_v116.py
python operations/launch_readiness_v116.py --output ../Mavenu_v116_LAUNCH_READINESS.json
```

The JSON explicitly differentiates **local validation** from unverified external launch gates. A passing report is **not** a production GO: it does not establish a live Netlify deployment, legal approval, real HighLevel lead delivery, or manual accessibility verification.

## v116 deployment-channel correction and production evidence inventory

Netlify web manual deploy: **extract the public ZIP and upload its site folder**. Netlify API ZIP deploy: upload the **public ZIP** with the authenticated API request. Never upload the complete source archive as the public site. Consult `operations/v116_PRODUCTION_DEPLOYMENT_RUNBOOK.md` before production deployment.

Generate the not-yet-verified inventory with `python operations/production_evidence_v116.py --output ../Mavenu_v116_PRODUCTION_EVIDENCE_TEMPLATE.json`. Validate its structure using `python operations/production_evidence_v116.py --check ../Mavenu_v116_PRODUCTION_EVIDENCE_TEMPLATE.json`; run `python operations/test_production_evidence_v116.py` for regression coverage. This is a collection template, **not** a live deployment certificate or authorization to go live.

## v116 — Production evidence completeness assessment

Generate an **unverified** inventory and a read-only assessment:

```sh
python operations/production_evidence_v116.py --output ../Mavenu_v116_PRODUCTION_EVIDENCE_TEMPLATE.json
python operations/assess_production_evidence_v116.py ../Mavenu_v116_PRODUCTION_EVIDENCE_TEMPLATE.json --output ../Mavenu_v116_PRODUCTION_EVIDENCE_ASSESSMENT.json
python operations/test_assess_production_evidence_v116.py
```

The assessment tracks missing references and observation flags by gate and by inquiry form. A populated field is merely *recorded*, never authenticated or automatically approved. Both template and assessment remain NO-GO. A reviewer must independently inspect real Netlify, legal, accessibility and CRM evidence before launch; do not fabricate records or use test placeholders as proof.

## v116 — Production URL quality check

`python operations/test_production_url_quality_v116.py` covers documentation domains, local/private HTTPS URLs, malformed URLs, and incorrect or identical legal links. `python operations/assess_production_evidence_v116.py ../Mavenu_v116_PRODUCTION_EVIDENCE_TEMPLATE.json --output ../Mavenu_v116_PRODUCTION_EVIDENCE_ASSESSMENT.json` evaluates inventory completeness without contacting the listed site or granting launch approval.

## v116 — HighLevel summary/detail evidence reconciliation

`python operations/test_form_evidence_reconciliation_v116.py` tests that a HighLevel summary reference cannot count until the corresponding detailed record includes Netlify submission, CRM record, field reconciliation and consent evidence. `assess_production_evidence_v116.py` never declares GO or independently contacts Netlify/HighLevel.

## v116 — cross-form reference evidence integrity

Run `python operations/test_cross_form_reference_integrity_v116.py`. The self-reported assessor flags repeated Netlify submission or HighLevel CRM record references across form types and requires the HighLevel summary pointer to match its detailed CRM reference. Conflicting observations do not contribute to completeness totals. The inventory stays NO-GO and is not independently authenticated.

## v116 — legal-policy evidence reconciliation

Run `python operations/test_policy_url_evidence_integrity_v116.py`. Contradictory Privacy/Terms origin or identical destinations are flagged and no longer counted as recorded legal-policy URL evidence. All observations remain self-reported and production status remains NO-GO.

## v116 — legal publication-route evidence

Run `python operations/test_policy_route_evidence_integrity_v116.py`. Recorded legal publication URLs must correspond to `/privacy/` and `/terms/` on the stated production origin. Offline URL checks are not live verification or legal approval; status remains NO-GO.

## v116 reference-dependent form assertions

The production-evidence assessor does not count affirmative field-reconciliation or consent assertions unless both a Netlify submission reference and a HighLevel record reference are present for that inquiry. References and assertions remain self-reported and require independent review. Run `python operations/test_form_assertion_dependencies_v116.py` and `python operations/assess_production_evidence_v116.py INPUT.json --output OUTPUT.json`. The site remains NO-GO until external launch requirements are fulfilled.

## v116: shared-reference invalidation

The production-evidence assessor invalidates **all** inquiry records that reuse a Netlify submission or HighLevel CRM reference across different forms, including the first occurrence. Other independently evidenced forms are unaffected. This is a self-reported inventory consistency check, not an API-backed delivery verification. Run `python operations/test_shared_reference_invalidation_v116.py`. Launch remains NO-GO.

## v116 evidence reconciliation
The production-evidence assessor now excludes a mismatched HighLevel summary and the detailed CRM linkage and dependent reconciliation/consent assertions. A distinct Netlify submission reference remains recorded but unverified. Run `python operations/test_summary_crm_dependency_v116.py` to check the regression cases. No evidence inventory automatically authorizes commercial launch.

## v116 — policy publication requires a production-site anchor

The evidence assessor does not count a pair of plausible Privacy and Terms URLs when `netlify_deployment.observations.production_url` is absent, non-HTTPS, local, or a placeholder. Once a valid public HTTPS production URL is recorded, the inherited same-origin and exact `/privacy` and `/terms` route rules still apply. The assessment remains `NO-GO`, because recorded URLs have not been fetched or independently authenticated. Run `python operations/test_policy_production_dependency_v116.py`.

## v116 — anchored deployment observations

`dns_tls_checked`, `public_routes_checked`, and `netlify_forms_detected` are excluded from recorded evidence unless the same inventory also records a valid Netlify deployment ID and a plausible public HTTPS production URL. These are dependency checks on self-reported observations, not live network checks. Run `python operations/test_deployment_observation_dependency_v116.py`.

## v116 root-anchor integrity

The recorded production URL must be the public HTTPS site root, without a path beyond `/` or any query. This ensures that deployment and legal-publication observations refer to the same site-level anchor. Run `python operations/test_production_site_root_v116.py`. These checks do not fetch production URLs or prove launch activation.

## v116 legal-policy evidence dependency
A recorded policy-publication URL pair is not counted without both privacy and terms approval references. These references remain self-reported, not authenticated legal approval or live publication. See `operations/v116_RELEASE_NOTES.md`.

## v116 — approval-reference quality

Run `python operations/test_approval_reference_quality_v116.py`. Generic statuses such as `approved` are not review artifacts, and case/Unicode-equivalent approval references cannot support two separate legal approvals. Local production evidence remains self-reported and `NO-GO`.
[Mavenu_v116_PRODUCTION_EVIDENCE_ASSESSMENT.json](https://github.com/user-attachments/files/32975620/Mavenu_v116_PRODUCTION_EVIDENCE_ASSESSMENT.json)

{
  "coverage": {
    "form:contact": {
      "evidence_status": "incomplete",
      "expected_count": 4,
      "missing_fields": [
        "netlify_submission_reference",
        "highlevel_record_reference",
        "fields_reconciled",
        "consent_verified"
      ],
      "recorded_count": 0
    },
    "form:enterprise-review": {
      "evidence_status": "incomplete",
      "expected_count": 4,
      "missing_fields": [
        "netlify_submission_reference",
        "highlevel_record_reference",
        "fields_reconciled",
        "consent_verified"
      ],
      "recorded_count": 0
    },
    "form:proposal-request": {
      "evidence_status": "incomplete",
      "expected_count": 4,
      "missing_fields": [
        "netlify_submission_reference",
        "highlevel_record_reference",
        "fields_reconciled",
        "consent_verified"
      ],
      "recorded_count": 0
    },
    "form:revenue-review": {
      "evidence_status": "incomplete",
      "expected_count": 4,
      "missing_fields": [
        "netlify_submission_reference",
        "highlevel_record_reference",
        "fields_reconciled",
        "consent_verified"
      ],
      "recorded_count": 0
    },
    "highlevel_delivery": {
      "evidence_status": "incomplete",
      "expected_count": 4,
      "missing_fields": [
        "contact",
        "enterprise-review",
        "proposal-request",
        "revenue-review"
      ],
      "recorded_count": 0
    },
    "legal_disclosures": {
      "evidence_status": "incomplete",
      "expected_count": 3,
      "missing_fields": [
        "privacy_approval_reference",
        "terms_approval_reference",
        "published_policy_urls"
      ],
      "recorded_count": 0
    },
    "manual_accessibility": {
      "evidence_status": "incomplete",
      "expected_count": 4,
      "missing_fields": [
        "test_environment",
        "keyboard_review",
        "screen_reader_review",
        "reviewer_reference"
      ],
      "recorded_count": 0
    },
    "netlify_deployment": {
      "evidence_status": "incomplete",
      "expected_count": 5,
      "missing_fields": [
        "deploy_id",
        "production_url",
        "dns_tls_checked",
        "public_routes_checked",
        "netlify_forms_detected"
      ],
      "recorded_count": 0
    }
  },
  "decision": "NO-GO",
  "expected_count": 32,
  "needs_independent_review": true,
  "note": "Recorded fields are not independently authenticated. This assessment cannot approve launch.",
  "recorded_count": 0,
  "release": "v116",
  "schema_issues": [],
  "scope": "self_reported_inventory_completeness_only"
}

[v116_RELEASE_NOTES.md](https://github.com/user-attachments/files/32975635/v116_RELEASE_NOTES.md)
# mavenugroup.com — v116 release notes

## Legal approval reference quality

The read-only production evidence assessor now withholds legal approval evidence credit when the reference is a bare status word (for example `approved`, `yes`, or `reviewed`). Approval reference collisions are evaluated after Unicode NFKC normalization, trimming and case folding, so `Review-101` and `review-101` cannot represent independent Privacy and Terms approvals. Policy publication evidence remains dependent on *both* usable approval references. The assessment remains NO-GO and never independently authenticates legal review or publication.

Run `python operations/test_approval_reference_quality_v116.py`. Historical v115 notes remain archival and the public site remains unchanged.

## Release gate

Live Netlify deployment, actual legal approval, four Netlify→HighLevel end-to-end tests, and manual accessibility signoff remain unverified.

[Mavenu_v116_LAUNCH_READINESS.json](https://github.com/user-attachments/files/32975642/Mavenu_v116_LAUNCH_READINESS.json)

{
  "decision": "NO-GO",
  "external_gates": {
    "highlevel_delivery": {
      "required_evidence": "Four consented, end-to-end Netlify-to-HighLevel test submissions and field reconciliation",
      "status": "unverified"
    },
    "legal_disclosures": {
      "required_evidence": "Approved, published Privacy Policy and Terms",
      "status": "unverified"
    },
    "manual_accessibility": {
      "required_evidence": "Real-browser keyboard and assistive-technology inspection",
      "status": "unverified"
    },
    "netlify_deployment": {
      "required_evidence": "Actual public Netlify deployment, DNS/TLS and live response inspection",
      "status": "unverified"
    }
  },
  "local_evidence": {
    "archive_attestation": "Mavenu_co_Website_v116_ATTESTATION.json",
    "checks": "failed",
    "deployment_zip": "Mavenu_co_Website_v116_PUBLIC_DEPLOY.zip",
    "issues": [
      "unreadable or malformed handoff: [Errno 2] No such file or directory: '/mnt/data/Mavenu_v116_CI_HANDOFF'"
    ],
    "portable_handoff": "Mavenu_v116_CI_HANDOFF",
    "rehearsal": "Mavenu_v116_local_rehearsal.json"
  },
  "local_validation": "failed",
  "note": "This report never grants launch approval. A human must review independent production evidence.",
  "release": "v116",
  "scope": "local_package_only"
}

[v116_GO_LIVE_GATE.md](https://github.com/user-attachments/files/32975645/v116_GO_LIVE_GATE.md)

# mavenugroup.com — v116 go-live gate

**NO-GO / local validation only.** Before authorizing launch, obtain actual Netlify deployment evidence, production DNS/TLS and route checks, separately attributable Privacy and Terms approval records, confirmation of live policy publication, consented test submissions for all four forms with reconciled HighLevel contacts, and a manual keyboard/screen-reader review. Record real references in the production evidence inventory and have an authorized reviewer inspect them. Neither static audits nor populated fields authorize launch.

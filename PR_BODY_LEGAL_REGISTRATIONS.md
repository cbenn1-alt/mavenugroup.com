## Summary
Adds a new public-facing Legal & Registrations page for Mavenu Ltd Co, together with a capabilities statement placeholder PDF and a sitemap update. This also adds a discoverable navigation link to the page from the homepage.

## Included
- `legal-registrations.html`: new public page with legal name, address, contact email, JSON-LD organization markup, verification guidance, and an operational checklist.
- `assets/docs/capabilities-statement.pdf`: placeholder PDF for a downloadable capabilities statement.
- `sitemap.xml`: includes `/legal-registrations` for discoverability.
- `index.html`: adds a top-level nav link to Legal & Registrations.

## Verification status
This commit intentionally does not publish a direct UEI, DUNS, SAM.gov entry, or business-database profile because no authoritative public match was found during the checks. The page links to official search pages so procurement officers and partners can verify the status without relying on unconfirmed records.

## Review checklist
- Confirm the legal name and address are correct: Mavenu Ltd Co, 1209 Mountain Road Pl NE, Ste N, Albuquerque, NM 87110.
- Confirm the public contact email: hello@mavenugroup.com.
- If you have a verified public UEI, SAM.gov entity URL, NM SOS filing link, or any public business-directory/profile links, add them before merging.
- Replace the placeholder capabilities statement PDF with the final document if needed before production release.
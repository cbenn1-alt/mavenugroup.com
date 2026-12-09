# Mavenu — mavenugroup.com

The public marketing website for **Mavenu Group**, live at
[https://mavenugroup.com](https://mavenugroup.com).

## What Mavenu does

Mavenu is a managed AI revenue operations service for home-service
businesses. Instead of another app to figure out, Mavenu builds and runs
the systems that turn more calls and inquiries into booked work:

- **AI reception** — answers customers when the team can't, with a clear
  AI disclosure up front.
- **Missed-call recovery** — follows up on calls that went unanswered.
- **Estimate follow-up** — chases open estimates so they don't go cold.
- **Lead qualification & booking** — qualifies the inquiry, then books the
  appointment.
- **Reactivation** — brings past customers back for repeat work.

The focus is practical: useful workflow design, human oversight, and
measurement based on real outcomes — not counting bots or messages.

## What this repo is

The static source for the Mavenu marketing site. Every page is plain
HTML in its own directory, with shared styles and scripts under
`assets/`. There is no build step, no framework, and no server code.

- `index.html` — homepage
- `about/`, `solutions/`, `industries/`, `how-it-works/` — the main pages
- `contact/`, `start/`, `pilot/`, `revenue-review/` — inquiry pages
- `privacy/`, `terms/` — legal pages
- `assets/` — shared CSS, JavaScript, logo and social-card images
- `design/website-v2/` — an isolated design proposal (noindex); not the
  live site

Forms on the contact and inquiry pages submit through FormSubmit to the
business email below.

## Preview locally

No install needed — serve the folder with any static server:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>.

## Deployment

The site is deployed as static files (currently GitHub Pages, served
from the `main` branch). No build step is required.

## Contact

**Mavenu Ltd. Co.** (trading as Mavenu Group)

- Phone (direct): +1 917 979 3942
- Phone (office): +1 505 358 3314
- Email: cecilioseo@gmail.com · hello@mavenugroup.com
- LinkedIn: [linkedin.com/in/cecilio-benn](https://linkedin.com/in/cecilio-benn)
- Address: 1209 Mountain Road Pl NE, Ste N, Albuquerque, NM 87110, USA

## License

© 2026 Mavenu Ltd. Co. All rights reserved.

The site content, copy, logo, and design in this repository are the
property of Mavenu Ltd. Co. You may not reuse or republish them without
permission. Nothing in this repository is a claim about clients, results,
or funding — descriptions of services are proposals and capabilities,
not completed client work.

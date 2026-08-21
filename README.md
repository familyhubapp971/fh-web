# fhapp.co coming soon

A dependency-free static site announcing FamilyHub, kept deliberately separate
from the product repo so it can be hosted, changed, and retired on its own.

## Project structure

```text
.
├── assets/
│   ├── css/
│   │   └── styles.css   # Design tokens, layout, and responsive styles
│   └── js/
│       └── main.js      # Early-access form and focus behavior
├── tasks/
│   ├── plan.md          # Architecture and delivery plan
│   └── todo.md          # Verifiable implementation tasks
├── index.html           # Page content, metadata, and semantic structure
└── README.md
```

There is no build step and there are no package dependencies. Design tokens in
`assets/css/styles.css` mirror the FamilyHub application, so the announcement
page looks like the product it introduces.

## Collecting emails

Open `assets/js/main.js` and set `FORM_ENDPOINT` near the top to a form service
URL such as Formspree, Buttondown, or Mailchimp. Until it is set, the form opens
the visitor's mail client instead, so the page still works.

## Preview locally

```
python3 -m http.server 4321
```

Then visit http://localhost:4321.

## Deploy

Connect Cloudflare Pages to this repository with no build command and `/` as the
output directory. Point `fhapp.co` at the Pages project. Cloudflare handles the
bare domain, which GoDaddy's DNS cannot do for the app's Railway hosting.

When the product is ready, repoint `fhapp.co` at the Railway frontend and retire
this site.

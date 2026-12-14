# Hybernax — Freelance Software & Security

A responsive, standalone website for Hybernax, an independent freelance team offering software and cybersecurity services. It covers software/product engineering, automation, cloud infrastructure, and defensive security services, with a privacy-conscious project enquiry form.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 4173
```

Then open <http://localhost:4173>.

The project form validates the brief and opens the visitor's default email app with an addressed, pre-filled message to `hello@hybernax.tech`. It does not store or transmit form data itself. Connect a form service or a backend if you want submissions collected directly on the site.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive visual design
- `script.js` — mobile navigation, current year, and email handoff
- `favicon.svg` — simple brand mark

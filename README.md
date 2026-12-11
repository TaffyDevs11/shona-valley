# Shona Valley Associates — Website & Portal Preview

Static preview for client approval. No build step: plain HTML, CSS and JavaScript, ready for GitHub Pages.

## Publish on GitHub Pages
1. Create a new GitHub repository (e.g. `shona-valley-preview`).
2. Upload **everything inside this folder** (including the hidden `.nojekyll` file) to the repository root.
3. Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
4. After about a minute the site is live at `https://<username>.github.io/shona-valley-preview/`.

## What's inside
| Path | What it is |
|---|---|
| `index.html` | Home page |
| `services.html`, `how-we-work.html`, `trust.html`, `suppliers.html`, `about.html`, `faq.html`, `contact.html` | Public pages |
| `terms.html`, `privacy.html` | **Draft** legal pages, marked for Zimbabwean legal review |
| `404.html` | Custom not-found page |
| `portal/index.html` | Client sign-in (the only portal linked from the public site) |
| `portal/supplier.html` | Supplier sign-in (unlisted — share the link with suppliers directly) |
| `portal/ops.html` | Staff sign-in (unlisted) |
| `portal/app.html?role=client \| admin \| supplier` | Client portal, operations console, supplier dashboard |

**Portal access:** clients see only the client portal. Suppliers see their dashboard, plus a read-only view of the client portal. Staff see the operations console, plus read-only views of both other portals. Going to a portal you're not allowed to see sends you back to your own portal. This is a front-end demo gate only: the live build must enforce access on the server.
| `assets/css/style.css` | Design system (tokens, light/dark themes, components) |
| `assets/css/portal.css` | Portal styles |
| `assets/js/main.js` | Loader, page transitions, smooth scroll, theme, language, forms |
| `assets/js/i18n.js` | ChiShona translations (English lives in the HTML) |
| `assets/js/portal.js`, `portal-data.js` | Portal prototype and its demo data |

## Notes for approval
- **Demo only:** every portal person, supplier, amount and reference is fictional and labelled "(demo)". Portal actions are saved in the visitor's browser only (Reset demo data in the sidebar).
- **No payments:** per the product spec, nothing in the site or portal holds or moves money.
- **Contact form:** not connected yet. To make it live, create a free Formspree (or similar) form and add `data-endpoint="https://formspree.io/f/XXXX"` to the `<form>` in `contact.html`.
- **ChiShona:** translations are a draft and should be checked by a native speaker before launch.
- **Images:** the site uses drawn illustrations and the logo. Real project photos can replace them later.
- **Fonts:** Fraunces (headlines), Plus Jakarta Sans (body), Cinzel (wordmark), all from Google Fonts.
- **Smooth scrolling:** Lenis, loaded from jsDelivr. The site falls back to native scrolling if it can't load.

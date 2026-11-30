# Ronin Global Solutions: website

Static corporate website built with Astro, HTML and CSS.

## Commands
| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Production build to `./dist/` |
| `npm run preview` | Preview the build locally |

Requires Node 22.23.4 or newer (see `engines` in `package.json`).

## Where to edit
| What | File |
| :-- | :-- |
| Email, WhatsApp number, form URL, placeholder switch | `src/data/site.ts` |
| The four services and their text | `src/data/services.ts` |
| Home page sections | `src/components/` |
| Shared page shell (head, header, footer) | `src/layouts/BaseLayout.astro` |
| Colours, fonts, spacing tokens | `src/styles/global.css` |
| Quote form | `src/pages/quote.astro` (setup: `docs/google-sheets-setup.md`) |

## Before going live
1. Replace the placeholder email, WhatsApp number and form URL in `src/data/site.ts`.
2. Replace draft service and company text with approved copy.
3. Set `usesPlaceholders` to `false` in `src/data/site.ts`.
4. Set up the Google Sheet form (`docs/google-sheets-setup.md`) and test it.

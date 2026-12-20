# Melty Studio — Claude Context

## Project
Kaarsenshop voor Nga Nguyen (@meltystudio.nl op Instagram). Single-page marketing + verkoopsite voor handgemaakte soja kaarsen en workshops.

## Tech stack
- **Framework:** Vite + React 19
- **Styling:** Puur CSS (geen UI-library, geen Tailwind)
- **Routing:** Geen — alles één pagina, navigatie via anchor links
- **State:** Lokale React state, geen externe state manager
- **Assets:** Foto's en video's in `src/assets/`

## Bestandsstructuur
```
src/
  App.jsx       — alle componenten + logica (~700 regels)
  App.css       — alle stijlen
  index.css     — globale reset / body
  assets/       — meltystudio1-20.jpeg, 2x mp4-video, gif, logo, SVG's
```

## Secties op de pagina
| Sectie | ID | Status |
|--------|----|--------|
| Navbar (sticky, hamburger mobiel) | — | Compleet |
| Hero (tekst in het midden, foto links en rechts) | — | Compleet |
| About (polaroid-foto's + stats) | `#about` | Compleet |
| Galerij (ronde foto's + lightbox, "meer laden") | `#gallery` | Compleet |
| Workshops (3 kaarten) | `#workshops` | UI klaar, knop doet niets |
| Instagram (fotostrip + link) | `#video` | Compleet |
| Shop (6 productkaarten) | `#shop` | UI klaar, geen winkelwagen |
| FAQ (accordion, 6 vragen) | `#faq` | Compleet |
| Newsletter / Contact (e-mail) | `#contact` | Formulier zonder backend |
| Footer | — | Compleet |

## CSS design tokens (`:root`)
```
--cream: #FFF8F1   --blush: #FCE9E6   (sectie-achtergronden, om en om)
--cocoa: #5B3A29   --rose: #E8798F    --rose-deep: #B5475F   --rose-soft: #FBD5DB
--butter: #FBE5A2  --mint: #C5E6D4    --lilac: #D6C6EC       --apricot: #F9CFAE
--text: #4A3024    --text-light: #87675A
--radius: 28px     --shadow: 0 10px 30px rgba(91,58,41,0.09)
```
Koppen: Fraunces (zachte serif, past bij het logo). Lopende tekst: Nunito.
Kleuren komen uit het logo (chocoladebruin, roze) en de kaarsen (pastels).
Secties worden gescheiden door een druip-rand (`.drip`), geen golven.

## Componenten
- `Icon` — getekende lijn-iconen (vervangt emoji in de interface)
- `ScrollBear` — beer die meebeweegt met scroll
- `GalleryLightbox` — fotoviewer die uit de aangeklikte foto groeit (Escape sluit)
- `PhotoGrid` — ronde galerijfoto's met "meer laden"
- `FaqItem` — accordion item (open/dicht)
- `WorkshopCard` — kaart met datum/prijs/plekken
- `ProductCard` — productkaart met foto en like-knop (alleen visueel)

## Wat er nog niet is (toekomstige features)
- **Winkelwagen** — geen cart state, geen totaal, geen checkout
- **Betaling** — Stripe of Mollie nog niet geïntegreerd
- **Workshop inschrijven** — knop doet niets, geen formulier/backend
- **Newsletter backend** — formulier werkt lokaal, maar verstuurt niets
- **Routing** — geen productpagina's of detailpagina's

## Commands
```bash
npm run dev      # lokale dev server
npm run build    # productie build
npm run preview  # preview van build
npm run lint     # ESLint
```

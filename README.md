# Charmi Padh — Portfolio

Personal portfolio site. React 19 + TypeScript + Vite 7, styled with Tailwind CSS v4.

## Layout

```
.
├── README.md
├── .gitignore
└── client/                     # the web app (all app code lives here)
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    ├── eslint.config.js
    ├── tsconfig.json           # solution file → app + node configs
    ├── tsconfig.app.json       # src/ (browser)
    ├── tsconfig.node.json      # vite.config.ts (node)
    ├── public/                 # static assets served from /
    │   ├── achievements/
    │   ├── certificates/
    │   ├── resume/
    │   └── og.jpg              # image shown when the site link is shared
    └── src/
        ├── main.tsx            # entry point
        ├── App.tsx             # page sections
        ├── data.ts             # all site content
        ├── index.css           # light and dark theme tokens
        └── components/         # Nav, Work, Awards, Portrait, plus Mosaic (the
                                #   network behind the page) and Cover (typed pictures)
```

The app is a single page with anchor navigation (`#research`, `#projects`, …). There is
no router. Visitors can pick one of five colour themes, light or dark; until they do, light or dark
follows their system setting. Theme colours are at the top of `src/index.css`. The pause
button in the menu stops every automatic movement.

## Getting started

All commands run from `client/`.

```bash
cd client
npm install
npm run dev
```

## Scripts

| Script              | Does                                          |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Vite dev server with HMR                      |
| `npm run build`     | `tsc -b` typecheck, then production build     |
| `npm run typecheck` | Typecheck only                                |
| `npm run lint`      | ESLint (typescript-eslint + React rules)      |
| `npm run preview`   | Serve the production build locally            |

## Content

Edit `src/data.ts`; the page updates from it. A paper with a `doi` shows as published, one
without shows as under review. An item without a photo names a `cover`, drawn in
`src/components/Cover.tsx`. Photo paths are relative to `client/public/`.

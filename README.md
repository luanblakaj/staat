# staatslabor website

A multilingual, motion-led website and self-hosted CMS for staatslabor.

## Creative direction

**Der Staat ist kein Zustand.**

The identity starts with the visual language of Swiss administration: a strict grid, numbered systems, direct typography, and the staatslabor red. During the homepage narrative, that structure starts moving. Columns separate, nodes connect, geometric project placeholders transform, and rigid lists become open invitations. The system itself demonstrates the message: public institutions can remain dependable while learning and changing.

- Display type: Anybody Variable, used with a condensed/expanded variable axis
- Body type: Source Sans 3 Variable
- Logo type: Dosis Variable
- Palette: `#a50010`, `#ffffff`, `#000000`
- Signature interaction: the supplied logo mark becomes a transforming cursor on fine pointers
- Motion: CSS transforms, Intersection Observer, and a sticky hero; no heavy WebGL runtime
- Reduced motion: spatial motion and the intro sequence are disabled automatically

## Information architecture

1. Home — scroll narrative from pressure → possibility → action
2. Services — consulting, training, keynotes/retreats, and staatsBox
3. Events — upcoming events, registration, capacity, and date-driven archive
4. Projects — selected collaborations and proof
5. Insights — articles, studies, and practical notes
6. staatsBox — the seven-step innovation toolkit
7. About — mission, values, team, board, and jobs
8. Contact

German, English, and French routes live at `/de`, `/en`, and `/fr`.

## Stack

- Next.js 16 / React 19
- Payload CMS 3
- SQLite/libSQL with WAL mode
- Docker Compose for self-hosting
- Local variable fonts via Fontsource (no third-party font requests)

CMS collections include users, services, events, registrations, posts, projects, publications, people, partners, jobs, and media. Editorial capabilities include drafts, autosave, preview-ready versions, scheduled publishing, localized content/status, localized review status, and admin/publisher/editor roles.

## Local development

Install dependencies and start the site:

```bash
npm install
npm run dev
```

Without a database connection, the public frontend uses curated placeholder content. This makes visual development possible immediately.

To run the complete website and CMS stack:

```bash
docker compose up --build
```

Then open:

- Website: `http://localhost:3000/de`
- CMS: `http://localhost:3000/admin`

The first visit to `/admin` creates the initial administrator. Before production, set strong values for `PAYLOAD_SECRET` and `CRON_SECRET` (for example in a local `.env` file or VPS secret manager).

## Editorial model

- Localized fields are managed in DE/EN/FR.
- `reviewStatus` tracks translation review independently per language.
- Payload drafts use localized publication status, autosave, and scheduled publishing.
- An event is considered archived after `endDate`, or after `startDate` when no end date exists. No manual archive toggle is needed.
- Registrations check whether registration is open and reject submissions beyond event capacity.
- Media files are stored in a persistent Docker volume; image sizes are generated for thumbnails, cards, and wide layouts.

## Commands

```bash
npm run lint
npm run generate:types
npm run build
npm run generate:importmap
```

## Production deployment

The production stack is isolated in `docker-compose.production.yml`: the Next.js service binds to `127.0.0.1:${STAATSLABOR_PORT}` for a host-level reverse proxy. Uploaded media and the WAL-enabled SQLite database use separate persistent volumes. The same application can run directly under a process manager such as PM2 without Docker.

```bash
cp .env.production.example .env.production
# replace every placeholder with a strong secret and the public HTTPS URL
docker compose --env-file .env.production -f docker-compose.production.yml up -d --build
```

The generated Payload migration is executed automatically the first time Payload initializes in production. The reverse proxy should forward the public hostname to the configured loopback port and set the usual `Host`, `X-Forwarded-For`, `X-Forwarded-Proto`, and WebSocket upgrade headers.

Image uploads are stored and served as their original files. This keeps the CMS reliable on VPS hardware without modern SIMD extensions; responsive presentation and size constraints remain the frontend's responsibility.

For an unprivileged PM2 deployment, create `.env.production`, run `npm ci && npm run build`, then start `ecosystem.config.cjs`. It binds only to `127.0.0.1:3017`; nginx remains responsible for public HTTP and HTTPS.

## Content source

The supplied [Content.md](./Content.md) informed the information architecture, narrative, service model, staatsBox structure, mission, values, and project proof. Placeholder events, people, images, and insights are deliberately easy to replace through Payload.

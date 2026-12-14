# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

pnpm workspace (`pnpm-workspace.yaml` → `apps/*`) with two independent apps that share no code yet:

- `apps/web`: React 19 + Vite 8 + TypeScript SPA, the package named `web`.
- `apps/api`: NestJS 12 HTTP API, the package named `api`. It has its own `CLAUDE.md`/`AGENTS.md` with Nest-specific guidance. Read it before touching the API.

The web app doesn't call the API yet: there's no Vite proxy and no shared types package.

## Commands

Run everything from the repo root. The root `package.json` forwards to each app with `pnpm --filter`:

```sh
pnpm install                # install all workspaces (single root pnpm-lock.yaml)
pnpm dev                    # run both apps in parallel (each app's `dev` script)
pnpm dev:web | pnpm dev:api # run one app (api in watch mode)
pnpm build                  # build both; build:web / build:api for one
pnpm lint                   # oxlint in both apps
pnpm test                   # tests of both apps (web components + api unit)

pnpm web <script|pnpm cmd>  # anything in apps/web, e.g. `pnpm web add axios`
pnpm api <script|pnpm cmd>  # anything in apps/api, e.g. `pnpm api test:e2e`
```

Single test file / test name (Vitest, both apps):

```sh
pnpm web test src/components/atoms/Button/Button.test.tsx
pnpm api test src/app.controller.spec.ts
pnpm api test -t "should return"
```

## Database (`apps/api`)

PostgreSQL 17 runs from the root `docker-compose.yml`, with the data in the named volume `postgres-data`: it survives `docker compose down`, and only `docker compose down -v` deletes it. The API talks to it through **Drizzle ORM** (`@nestjs/drizzle`, `pg` driver). The schema is `apps/api/src/database/schema.ts`, and the migrations are SQL files committed in `apps/api/drizzle/`.

```sh
pnpm db:up                  # start Postgres and wait until it's healthy
pnpm db:down                # stop it (keeps the data)
pnpm api db:migrate         # apply pending migrations to the dev database
pnpm api db:generate --name <change>   # after editing schema.ts: write a new migration
pnpm api db:studio          # browse the data
```

- `DATABASE_URL` sets the connection. Outside production it defaults to the Compose database (`codeconnect` / `codeconnect` on `localhost:5432`), and production refuses to start without it.
- Migrations are a separate step, never run at app startup.
- Unit tests don't touch the database: they use `InMemoryUsersRepository` (`src/users/testing/`). The **e2e tests need `pnpm db:up`**: they run against the `codeconnect_test` database (created by `docker/postgres/init/` when the volume is first initialized), apply the migrations in their global setup, and truncate the tables before each test.

## Front-end rules (`apps/web`)

- **Atomic Design.** Components live in `src/components/{atoms,molecules,organisms,templates}`, and pages in `src/pages`. A level may only compose levels below it: atoms use no other components, molecules use atoms, and so on. Each component gets its own folder: `Button/Button.tsx`, `Button/Button.test.tsx` and `Button/index.ts`, which re-exports the component. `src/components/atoms/Button` is the reference example.
- **Tailwind CSS v4** via `@tailwindcss/vite`. The only stylesheet is `src/index.css` (`@import "tailwindcss";`). Style with utility classes in JSX, not with new CSS files or CSS modules.
- **Colors come from the project palette, never from hex values.** The palette from the Figma style guide ("Guia de Estilos") extends Tailwind's theme in the `@theme` block of `src/index.css`, and its tokens keep the Figma names: `verde-destaque` #81FE88, `verde-pastel` #BFFFC3, `verde-petroleo` #132E35, `grafite` #00090E, `cinza-escuro` #171D1F, `cinza` #3E3E3F, `cinza-medio` #888888, `cinza-claro` #BCBCBC and `offwhite` #E1E1E1 (for the Figma "Branco" #FFFFFF, use Tailwind's `white`). Use them as `bg-grafite` or `text-verde-destaque`. Don't write arbitrary color classes such as `text-[#e1e1e1]`. A new Figma color goes into `@theme` first, under its Figma name.
- **Font sizes use Tailwind's default scale.** Map each Figma text style to the closest default step, and don't define custom `--text-*` tokens or arbitrary sizes such as `text-[15px]`. The current mapping is:

  | Figma style | Size | Class |
  |---|---|---|
  | Heading | 44px | `text-5xl` (48px) |
  | Heading Small | 37px | `text-4xl` (36px) |
  | Subtitle Large | 31px | `text-3xl` (30px) |
  | Subtitle | 26px | `text-2xl` (24px) |
  | Paragraph Large | 22px | `text-2xl` (24px) |
  | Paragraph | 18px | `text-lg` (18px) |
  | Paragraph Small | 15px | `text-base` (16px) |
  | Label | 12.5px | `text-xs` (12px) |

  When a size sits exactly between two steps, pick the larger one: it is proportionally closer, and form fields at 16px avoid the iOS auto-zoom.
- **Every component needs a test** covering its essential use: what it renders and its main interaction. 100% coverage is not a goal. Tests use Vitest + jsdom + Testing Library: `@testing-library/jest-dom` matchers are loaded in `src/test/setup.ts`, and Vitest globals (`describe`/`it`/`vi`) are on. Query by role/label (`getByRole`), and use `userEvent` for interactions.

## Back-end rules (`apps/api`)

The API must be **RESTful**, meeting every REST constraint:

- **Client-server:** the API only exposes resources (JSON) and knows nothing about the UI.
- **Stateless:** each request carries everything needed, with auth in headers such as `Authorization` and no server-side session state.
- **Cacheable:** responses state cacheability (`Cache-Control`, `ETag`/`Last-Modified` on GETs where it makes sense).
- **Uniform interface:**
  - Resources are plural nouns with no verbs in URLs (`/posts`, `/posts/:id`, `/posts/:id/comments`).
  - Methods carry their semantics: GET is safe; PUT and DELETE are idempotent; POST creates; PATCH updates partially.
  - Status codes are correct: 200, 201 with a `Location` header, 204, 400, 401, 403, 404, 409 and 422.
  - Representations are self-descriptive (`Content-Type`, consistent error body).
  - Responses include hypermedia links (HATEOAS) to related resources and actions.
- **Layered system:** clients must not depend on whether there's a proxy, cache or gateway in between. Don't leak infrastructure details.
- **Code on demand** is optional and not used.

## Git

Commits in both apps follow **Conventional Commits**: `type(scope): description`, with types `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci` and `chore`, and `!` or a `BREAKING CHANGE:` footer for breaking changes. Use `web`, `api` or `workspace` as the scope, e.g. `feat(web): add Button atom`, `fix(api): return 404 for missing post`.

## Conventions that aren't obvious

- **Both apps are ESM** (`"type": "module"`). In the API, relative imports must end in `.js` (`./app.service.js`), and there's no `__dirname`. Use `import.meta.dirname` instead.
- **Tests run on Vitest, not Jest**, with globals enabled. Use `vi.fn()`. API unit tests are `*.spec.ts` next to the source. E2E tests are `apps/api/test/*.e2e-spec.ts` (separate `vitest.config.e2e.ts`).
- **Linting is oxlint, not ESLint.** The API runs it with `--type-aware`, and `no-floating-promises` is an error. Prettier is configured only in the API (`pnpm api format`).
- **API port:** `src/main.ts` listens on `PORT`, defaulting to **3888**. Vite's dev server uses its default port, 5173.
- **NestJS Observe:** the API wires `@nestjs/observe` in `app.module.ts` and passes `ObserveInstrument` to `NestFactory.create`. It sends no telemetry until `OBSERVE_APP_KEY`/`OBSERVE_APP_SECRET` are set in `apps/api/.env`.
- **Node version:** the Nest 12 tooling wants Node `^22.22.3 || ^24.15.0 || >=26`. Older 22.x installs with engine warnings.

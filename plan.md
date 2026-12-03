# DevFlow implementation plan

## Product scope
DevFlow is a premium dark-first developer collaboration workspace for solo developers and small teams. This first production-quality pass includes the public landing page, auth entry points, responsive authenticated workspace shell, dashboard, projects, task Kanban, issues, GitHub integration, activity, AI insights, team management, settings, notifications, and persistence-ready API seams.

## Implementation approach
- Next.js App Router with TypeScript and a small reusable component system.
- Client-side interaction state is persisted to localStorage for the preview so project/task/issue edits survive refreshes; API route boundaries and schema documentation are included for moving the data layer to the managed database.
- Route-aware rendering is used for the main app pages, with dedicated page files for public and auth surfaces and a shared AppShell for protected workspace routes.
- Use secure server-side patterns as the integration boundary: no secrets in the client bundle, OAuth and AI actions are represented as clearly labeled connection states until environment credentials are supplied.
- Keep the visual system intentionally compact: dark graphite surfaces, violet/cyan accent signals, mono metadata, and data-dense layouts inspired by modern developer tools rather than generic admin templates.

## Project structure
- `app/` route entry points, global styles, route manifest, and metadata.
- `components/` reusable navigation, cards, controls, charts, and page sections.
- `lib/` demo data, persistence helpers, and shared types.
- `public/` static project assets.
- `prisma/` schema placeholder for the normalized production database model.
- `.env.example`, `README.md`, and CI config for handoff and deployment.

## Design direction
Three candidate movements:
1. **Ops console / developer cockpit** — 0.06 probability. Dense, precise, quiet, and highly legible.
2. **Electric studio** — 0.08 probability. Editorial, expressive, and saturated with bold gradients.
3. **Graphite signal** — 0.07 probability. A restrained command center with luminous status signals and generous dark space.

Chosen: **Graphite signal**.

- **Design Movement:** Linear / Vercel-style product precision blended with an observability console.
- **Core Principles:** Every panel earns its space; status is scannable before it is decorative; actions sit beside context; empty space is used to separate signal from noise.
- **Color Philosophy:** Graphite and ink make the interface feel calm during long working sessions. Violet is the ownable product signal for creation and focus; cyan is reserved for integrations and live activity; semantic colors stay muted until they need attention.
- **Layout Paradigm:** A persistent left rail and asymmetric content canvas: a wide primary work area paired with narrow status rails, avoiding a centered marketing grid once inside the app.
- **Signature Elements:** violet command orb, cyan live-pulse markers, and thin progress rails with monospaced labels.
- **Interaction Philosophy:** fast, reversible, and obvious. Buttons update visible state immediately, destructive actions require a confirmation affordance, and every empty state tells the next useful action.
- **Animation:** 160–220ms ease-out transitions, subtle translate/opacity on cards, pulsing live indicators only where activity is real, and no ambient motion that competes with data.
- **Typography System:** Geist Sans for interface hierarchy paired with Geist Mono for IDs, statuses, timestamps, and metric annotations. Headlines are tight and confident; supporting copy is restrained and readable.
- **Brand Essence:** A calm command center for teams who ship; precise, collaborative, trustworthy.
- **Brand Voice:** Direct, helpful, quietly confident. Example lines: “Ship with context.” and “Your next best move is already visible.”
- **Wordmark & Logo:** An angular `D` monogram built from two offset brackets, suggesting a diff and a flow path.
- **Signature Brand Color:** `#8B5CF6` electric violet.

## Phase-wise delivery
1. Foundation: app shell, route map, theme, reusable controls, landing/auth surfaces.
2. Workspace: dashboard, projects, detail views, tasks Kanban, issues, team, activity, settings.
3. Integrations: GitHub connection states and repository/commit/pull request presentation; AI insights with keyless graceful fallback.
4. Production seams: schema, environment contract, API route notes, CI/build checks, README.

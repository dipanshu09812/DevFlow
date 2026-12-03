# DevFlow

DevFlow is a dark-first developer collaboration workspace for teams who ship. It brings projects, tasks, issues, GitHub context, team ownership, activity, and project-health insights into one focused interface.

## What is included

The preview includes a public product landing page, login/register/password reset entry points, a responsive authenticated workspace shell, dashboard, projects, project detail, tasks Kanban, issues tracker, GitHub integration state, team management, activity timeline, AI insights, settings, route manifest, health endpoint, normalized Prisma schema, environment contract, and CI workflow.

The workspace uses seeded demo data and persists edits to browser localStorage in preview so the interactive flows survive refreshes. The data model and integration seams are structured for the managed database/auth services; external OAuth providers, production migrations, webhook signing, and AI credentials are intentionally environment-driven rather than embedded in the client.

## Local setup

```bash
pnpm install
cp .env.example .env.local
./node_modules/.bin/next dev -H 0.0.0.0 -p 3000
```

Open `http://localhost:3000`.

## Useful commands

```bash
./node_modules/.bin/tsc --noEmit
./node_modules/.bin/next build
./node_modules/.bin/next start -H 0.0.0.0 -p 3000
```

## Environment variables

`NEXT_PUBLIC_APP_URL` is the public application origin. `DATABASE_URL` is the production PostgreSQL connection string used by Prisma. `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are browser-safe Supabase Auth values. `SUPABASE_SERVICE_ROLE_KEY` is server-only and must never be exposed to the browser. `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and `GITHUB_WEBHOOK_SECRET` configure the server-side GitHub OAuth and webhook boundary. `AI_API_KEY` is server-only and enables project insights through the chosen AI provider.

## Architecture notes

The UI is built with Next.js App Router, TypeScript, custom CSS tokens, and lucide-react icons. `components/workspace.tsx` owns the shared authenticated shell and feature views, `lib/types.ts` contains the domain types, `lib/mock-data.ts` contains preview seed data, and `lib/store.ts` owns preview persistence. `prisma/schema.prisma` contains the normalized PostgreSQL model for users, workspaces, members, projects, tasks, issues, comments, repositories, GitHub connections, activities, invitations, and notifications.

For production, replace the local store in feature actions with server actions/API handlers that validate the session, authorize the workspace role, persist through Prisma/Supabase, and emit activity/notification records. Keep GitHub access tokens encrypted at rest, request minimum OAuth scopes, validate GitHub webhook signatures, and rate-limit all external calls.

## Deployment checklist

1. Provision Supabase Auth, PostgreSQL, and Storage.
2. Configure OAuth callback URLs for Google and GitHub.
3. Apply the Prisma schema through the production migration workflow.
4. Configure server-only environment variables in Vercel.
5. Register the GitHub webhook endpoint and signing secret.
6. Configure the AI provider key for project insight generation.
7. Run the TypeScript check, production build, and authenticated smoke tests.
8. Deploy through the managed project checkpoint or Vercel and verify `/api/health`.

## Routes

The source route manifest is available at `public/manus-routes.json`. The product routes are `/`, `/login`, `/register`, `/forgot-password`, `/dashboard`, `/projects`, `/projects/:id`, `/tasks`, `/issues`, `/integrations/github`, `/team`, `/activity`, `/ai-insights`, and `/settings`.

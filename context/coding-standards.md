# Coding Standards

## Stack

<!-- Filled in by Phase 01. Exact versions come from package.json. -->

- Next.js <version> (App Router), React <version>, TypeScript <version> (strict)
- Tailwind CSS v4; UI kit: <none | shadcn/ui (Radix) | shadcn/ui (Base UI) | other>
- Data layer profile: <Full-stack | External API> (see Data Layer)
- Validation: <Zod version>; server state: <none | TanStack Query | …>
- Testing: Vitest; browser checks through Playwright MCP
- Hosting: <Vercel | other>

## TypeScript

- Strict mode. No `any`: use proper types or `unknown`.
- Types for component props, API and Server Action payloads, and domain data.
- Infer where obvious; annotate where it helps clarity.
- `type` for composition, `interface` where extension is useful.
- `async`/`await` for asynchronous code.
- Shared types in `src/types/<feature>.ts`. Where Zod is used, types come from `z.infer`, never written by hand beside a schema.

## Imports

- All internal imports use the `@/` alias (`import { cn } from '@/lib/utils'`). Relative imports (`./`, `../`) for internal code are not accepted.
- In a client component, `'use client'` is the first line; `import React from 'react'` is the first import, and other `react` names join it: `import React, { useState, type ReactNode } from 'react'`.

## React

- Functional components only.
- Hooks for state and side effects; reusable logic in custom hooks. A hook used by one component lives with it; a hook two files share goes to `src/hooks/`.
- One responsibility per component.

### Component and page template

Every component and page follows this structure:

```tsx
import React from 'react';
import styles from './component-name.module.css';

type Props = {};

const ComponentName = ({}: Props) => {
  return <div className={styles.root}>…</div>;
};

export default ComponentName;
```

- Keep `type Props` even when empty. Pages and layouts use Next's global helpers: `type Props = PageProps<'/route'>`, `type Props = LayoutProps<'/route'>`.
- Import a CSS module only when the component has custom CSS.
- Non-component exports (constants, types) are named exports beside the default export. A props type other files import is exported under its own name, and the file adds `type Props = <ThatType>`.
- Union or generic props keep a single `props` parameter instead of destructuring.
- ESLint allows the empty `Props` type and the unused `React` import on purpose. Don't "fix" either.

### One component per file

- A component used only by its parent moves to a subfolder named after the parent in kebab-case: `orders/OrderTable.tsx` stays, its parts go to `orders/order-table/Row.tsx`.
- A component other files also use stays top-level in its folder.
- Parts share class constants through a sibling `styles.ts`, and other shared values through `shared.ts`, never by importing back from the parent.
- Exempt: `src/components/ui/` (kit files with several parts). Each part still uses an arrow const and its own `<Name>Props`, with named exports.

## Next.js

- Server Components by default. `'use client'` only for interactivity, hooks, browser APIs or client-only libraries, and only on the file that needs it.
- Dynamic routes for resource pages (`[id]`); route groups `(group)` for layout sections.
- `loading.tsx`, `error.tsx` and `not-found.tsx` where a route can be slow, fail or miss.
- Metadata through the `metadata` export or `generateMetadata`.
- `next/image` for images and `next/font` for fonts.
- Cache Components is on (`cacheComponents: true` in `next.config.ts`, the `create-next-app` default). Request-time data (cookies, headers, `searchParams`, uncached fetches) goes inside a `<Suspense>` boundary, or is cached with `'use cache'`. Follow the Cache Components guide in the bundled docs before the first data phase.
- Read the version-matched guide in `node_modules/next/dist/docs/` before using an API you haven't used in this project.

## Data Layer

<!-- Phase 01 keeps ONE profile and deletes the other, then records the choice in ## Stack. -->

### Profile: Full-stack (the app owns its data)

- Mutations go through Server Actions in `src/actions/<feature>.ts`. Each validates its input with Zod and returns `{ success, data, error }`.
- Route Handlers (`app/**/route.ts`) only when an explicit HTTP endpoint is needed: webhooks, file upload/download, specific status codes or headers, or another client.
- Server Components read data directly through `src/lib/<service>/`; never fetch your own API over HTTP.
- Modules that touch secrets, the database, the filesystem or other server-only resources start with `import 'server-only'`. Nothing in `src/components/` imports them. Once such modules exist, add a test that walks the import graph and fails if a client file reaches one.
- Services are small and single-purpose; UI, domain logic and persistence stay separate.

### Profile: External API (a separate backend owns the data)

- Everything the app knows about the backend lives in `src/lib/api/`: a typed client interface, its Zod schemas, and the implementations. **No component calls `fetch` directly.**
- The client is an interface with two implementations: a mock (the UI is built against it first) and the real one, selected by an env flag. Going live swaps the implementation and nothing else.
- Responses are parsed with this repo's Zod schemas, which transcribe `context/api-contract.md`. When the contract changes, the schemas change in the same phase.
- The base URL comes from an env var; never hardcoded.
- Server state through a query library (for example TanStack Query); no hand-rolled caches.
- Route Handlers are not a proxy to the backend.
- The backend is authoritative: the client never decides anything the server must enforce.

## Styling

- Tailwind CSS v4 is the primary styling solution. Configure it in CSS with `@theme` in `src/app/globals.css`. Never create `tailwind.config.*`.
- Use the UI kit in `src/components/ui/` where it fits; merge classes with `cn()`.
- No inline styles, except values known only at run time or animation values.
- CSS Modules only when Tailwind and the kit aren't enough, colocated, named `<component-name>.module.css` in kebab-case.
- Never hardcode a colour in a component: use theme tokens.

## Comments

- Comment only when it's genuinely necessary: a non-obvious rule, workaround or edge case.
- One single-line `//` comment (or `{/* … */}` in JSX), at most 75 characters. No block comments that narrate the code.

## Naming

- Components: PascalCase files (`OrderTable.tsx`). CSS modules: kebab-case.
- Other files: kebab-case (`format-date.ts`, `use-orders.ts`).
- Functions and variables: camelCase. Constants: SCREAMING_SNAKE_CASE. Types: PascalCase, no prefix.
- Booleans read as assertions: `isLoading`, `hasError`, `canSubmit`.

## Error Handling

- Handle expected errors explicitly; `try/catch` around network, filesystem, database and provider calls.
- Fallible services and Server Actions return `{ success, data, error }`.
- Show user-friendly errors in the UI. Never fail silently on a user action.
- Never expose stack traces, SQL, provider responses or internal details to users.

## Validation

- Validate every input crossing a boundary with Zod: forms, Server Action and Route Handler inputs, API responses, env vars, external data.
- Client-side validation is a convenience, never a control; the server validates again.

## Testing

- Vitest, Node environment, tests colocated as `*.test.ts` next to the code.
- Unit tests cover `src/lib/`, hooks and Server Actions: happy path, error cases and boundaries. Components and pages are not unit tested; they are verified in the browser.
- Unit tests touch no network and no real database.
- Don't write tests just to have them: test logic, not wiring.

## Code Quality

- No commented-out code, unused imports, variables or dead code.
- Functions focused and preferably under 50 lines.
- No unnecessary abstractions; prefer composition over duplication.
- No magic numbers: named constants or configuration.
- Never hand-format: run `npm run format`.

## Security

- Secrets live in environment variables, never in the repo or a client bundle.
- Anything with the `NEXT_PUBLIC_` prefix is public.
- Never trust a client-supplied value the server can compute or look up (user id, role, price, totals, timestamps).
- Authorize on the server for every protected read and mutation, not only in the UI.

## Project Rules

<!-- Project-specific conventions, filled in at initialization and when a phase settles one. A rule that must hold on every single turn also goes in CLAUDE.md's IMPORTANT list. -->
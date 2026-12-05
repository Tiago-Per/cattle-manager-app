# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

`cattle-manager-app` — React front end for a cattle herd management app aimed
at small-scale producers. It consumes `cattle-manager-api` (Rails, separate
repo) and is the only client.

The user is a Rails/Vue developer learning React here. Prefer plain, idiomatic
React over clever patterns, and explain non-obvious choices in a short comment
rather than leaving them implicit.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS (no component library installed yet)
- React Router v7
- `fetch` for HTTP — **do not add axios**, and do not add a data-fetching
  library (TanStack Query, SWR) without asking first

## Modern-API rules

These are current as of React 19 and router v7. Most training data predates
them, so check each one before writing:

- Import from `react-router`, **never** `react-router-dom` (v7 unified the
  packages; `-dom` is a legacy alias)
- Form submit handlers are typed `SubmitEvent<HTMLFormElement>` —
  `FormEvent`/`FormEventHandler` are deprecated as of `@types/react` 19.2.10
- Context providers are `<MyContext value={…}>` — **not**
  `<MyContext.Provider>`, which is on its way out
- No `React.FC`, no `useEffect` where an event handler or derived value will do

Flag anything else that looks legacy instead of copying it forward.

## Structure

```
src/
  api/          HTTP client and typed API functions
  components/   reusable pieces that aren't screens
  contexts/     React context providers
  pages/        one file per route
```

Use **named exports** (`export function X`), not default exports.

## Conventions

- All code in English: variables, functions, components, types, comments
- UI copy is in **Portuguese (pt-BR)**, in the producer's language — "Brinco",
  "Cobertura", "O que aconteceu?" — never system vocabulary
- Every `fetch` goes through the client in `src/api/`. No component builds a
  URL or an `Authorization` header by hand.
- The API base URL comes from `import.meta.env.VITE_API_URL`. Never hardcode
  `localhost:3000`.

## Auth

Token-based. `POST /api/v1/login` returns the JWT in the **`Authorization`
response header**, not in the body. It is stored in `localStorage` and held in
`AuthContext`; components read it with `useAuth()`.

Every authenticated request sends `Authorization: Bearer <token>`.

A `401` means the token is gone or expired: clear it and send the user to
`/login`. Handle this once, in the API client — not per screen.

## Mobile first

The producer uses this on a phone, outdoors, often one-handed. Design to
390px width first and let it widen.

- Touch targets ≥ 44px; primary actions sit in the lower half of the screen
- Prefer buttons over `<select>` and dropdowns — one tap, not two
- Prefill what can be prefilled (dates default to today)
- High contrast: this is read in sunlight

## Domain rules

The app records what the producer enters. **Never invent agronomy or veterinary
data** — no vaccination protocols, breed figures, dosages, or target weights.
If a task seems to need one, stop and say it needs a real source.

Estimates must be visually distinct from recorded facts, everywhere they
appear:

- Recorded (a confirmed pregnancy check, a weight) → green badge
- Estimated (calving, estrus) → amber badge, with a `~` before the date

The API already labels estimates and ships a `disclaimer` string with them.
Show it; don't drop it to save space.

`category` is a free, user-editable field. Never derive it from age or sex.

## Design tokens

Currently written as literal hex values in `className`. Keep them consistent:

| Role | Value |
|---|---|
| Page background | `#F7F5F0` |
| Card / input background | `#FFFFFF` |
| Primary text | `#1C1B18` |
| Secondary text | `#5C5A52` |
| Input border | `#D9D5CA` |
| Card border | `#E2DED3` |
| Primary action | `#2D5A3D` |
| Recorded badge | bg `#E8F0E8`, text `#234A30` |
| Estimate badge | bg `#F5E9D5`, text `#7A4E10` |
| Error text | `#A3302C` |

Fonts: Archivo (body, `font-sans`), Fraunces (`font-display`) for headings and
animal identifications.

## Every screen handles four states

Loading, error, empty, and populated. A screen that only renders the happy
path is not done.

Empty states say what to do next, not just that there's nothing there.

## Testing

No test setup yet. Do not add one without asking — and if asked, Vitest +
Testing Library.

## Working style

- One screen or one change per step, with a commit between. Don't build four
  screens in one pass.
- Prefer the simplest solution that satisfies the requirement. Don't add
  abstractions, dependencies, or configuration until there's a concrete need.
- When a requirement is ambiguous, ask instead of guessing.
- Commit messages follow Conventional Commits (`feat`, `fix`, `refactor`,
  `chore`, `docs`), same as the API repo.

## Design reference

`design/` holds static HTML mockups of every screen, with a README mapping
them to routes. **Read the mockup for a screen before implementing it** —
spacing, type scale, colors, copy and hierarchy all come from there. They are
reference only; never import from them.
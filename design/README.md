# Design reference

Static mockups of the app's screens, exported from the design canvas they were
drawn on. They are plain HTML with inline styles — open any of them in a
browser, or read the markup to get the exact values.

**These are reference, not source.** Nothing here is imported or built. The
real screens live in `src/pages/`. When a mockup and the implementation
disagree, the mockup is the intent unless the code comment says otherwise.

| File | Screen | Route |
|---|---|---|
| `01-login.html` | Entrar | `/login` |
| `02-animal-list.html` | Rebanho | `/` |
| `03-animal-detail.html` | Detalhe do animal | `/animals/:id` |
| `04-new-event.html` | Registrar evento | `/animals/:id/events/new` |
| `05-new-animal.html` | Novo animal | `/animals/new` |

The links between them work, so the flow can be clicked through from
`01-login.html`.

## Reading them

Each page is a fixed 390 × 844 frame — a phone. The implementation is
mobile-first but fluid: take the spacing, type scale, colors and hierarchy
from the mockup, not the fixed width.

The mockups show one state per screen (populated, with plausible data). The
implementation still has to cover loading, error and empty — see `CLAUDE.md`.

## What the mockups encode on purpose

**Two badge colors.** Green (`#E8F0E8` / `#234A30`) is something the producer
recorded — a confirmed pregnancy check. Amber (`#F5E9D5` / `#7A4E10`) is
something the app calculated, and the date carries a `~`. Recorded facts and
estimates must never look alike.

**Buttons instead of dropdowns.** Event type, sex and category are all button
groups. The producer is on a phone, outdoors, one-handed; a `<select>` is two
taps and a small list.

**Search at the top of the list.** Finding an animal by its ear tag is the most
frequent action in the app.

**Copy in the producer's language.** "Brinco", "Cobertura", "O que aconteceu?",
"se souber" — not system vocabulary.

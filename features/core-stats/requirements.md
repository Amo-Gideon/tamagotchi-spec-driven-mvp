# Requirements: Core Stats

## Overview
This document defines testable requirements for the core stat system of the Tiny Tamagotchi web app.

## Definitions
- **Stat**: One of `hunger`, `happiness`, `energy`.
- **Tick**: One automatic decay cycle every 5 seconds while game is running.
- **Clamp**: Constrain number to inclusive range `0..100`.

## Functional Requirements

### CS-001 Stat Model
- The application MUST store `hunger`, `happiness`, and `energy` as integers.
- Each stat MUST always be clamped to `0..100`.
- Each stat MUST be available to both game logic and UI rendering code.

### CS-002 Initial Values
- On a new game session start, all three stats MUST initialize to `80`.
- Initial stat values MUST render in the UI before the first decay tick occurs.

### CS-003 Automatic Decay
- The app MUST run automatic stat decay every `5000 ms` while the pet is alive.
- On each decay tick, the app MUST apply:
  - `hunger -= 5`
  - `happiness -= 4`
  - `energy -= 3`
- Decay results MUST be clamped to `0..100`.

### CS-004 Deterministic Updates
- A single state update pipeline MUST process both timed decay updates and user action updates.
- Concurrent updates (same event loop turn) MUST result in deterministic final stat values.

### CS-005 Rendering
- Each stat MUST render as:
  - A textual value in format `<value>/100`
  - A visual progress bar with width proportional to value (`value%`)
- On any stat change, text and progress bar MUST both update within one render cycle.

### CS-006 Accessibility
- Each stat progress bar MUST expose:
  - `role="progressbar"`
  - `aria-valuemin="0"`
  - `aria-valuemax="100"`
  - `aria-valuenow` matching current stat value
- Each bar MUST have an accessible label matching stat name.

### CS-007 Timer Safety
- Only one decay interval MUST run at any time during a game session.
- Starting a new game MUST clear any prior interval before starting a new one.
- Stopping gameplay (game over) MUST stop further decay ticks.

## Non-Functional Requirements

### CS-NF-001 Runtime Stability
- Core stats logic MUST run 5 minutes continuously without thrown runtime errors.

### CS-NF-002 Performance
- Handling one decay tick plus render update SHOULD complete within 100 ms on a typical desktop browser.

### CS-NF-003 Testability
- Core stat calculations MUST be implemented as pure functions that can be tested without DOM access.

## Acceptance Criteria
- Given a fresh session, when UI loads, then all stats display `80/100`.
- Given one decay tick, when values update, then displayed values become `75`, `76`, `77` respectively.
- Given a stat at `2` and a decay of `-5`, when tick occurs, then stat becomes `0` (not negative).
- Given repeated game restarts, when inspected, then only one active decay interval exists per active session.

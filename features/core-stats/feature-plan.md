# Feature Plan: Core Stats

## Goal
Implement the pet's core stat model so the app can consistently track and render `hunger`, `happiness`, and `energy` in a browser-only Tiny Tamagotchi MVP.

## Scope
- In scope:
  - Define stat data model and initialization values.
  - Implement stat bounds, normalization, and update rules.
  - Implement periodic stat decay on a fixed timer.
  - Render stats in UI as numeric values and progress bars.
  - Expose stat update hooks for `feed`, `play`, and `rest` actions.
- Out of scope:
  - Pet lifecycle transitions (`normal`, `sick`, `dead`).
  - Action button UX details beyond stat wiring.
  - Persistent storage across browser refreshes.

## Dependencies
- Upstream:
  - `specs/mission.md`
  - `specs/roadmap.md`
  - `specs/tech-stack.md`
- Downstream:
  - `features/user-actions/*`
  - `features/pet-lifecycle/*`

## Functional Approach
1. **State shape**
   - Represent each stat as integer in range `0..100`.
   - Use a single state object:
     - `petName: string`
     - `stats: { hunger: number, happiness: number, energy: number }`
     - `lastUpdatedAtMs: number`
2. **Initial values**
   - On game start: `hunger=80`, `happiness=80`, `energy=80`.
   - Chosen so player has time to learn controls without immediate failure.
3. **Decay engine**
   - Tick interval: every `5000 ms`.
   - Per tick change:
     - `hunger - 5`
     - `happiness - 4`
     - `energy - 3`
   - Clamp all results to `0..100`.
4. **Update API**
   - Provide pure helper functions:
     - `clampStat(value)`
     - `applyDecay(stats)`
     - `applyStatDelta(stats, delta)`
   - UI/event layer calls these helpers; helpers remain DOM-independent for testability.
5. **UI synchronization**
   - On every state update:
     - Update progress bar width (`0%..100%`).
     - Update text label (`value/100`).
     - Update ARIA attributes (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`).

## Non-Functional Requirements
- Timer drift tolerance: average decay interval remains within `+/- 250 ms` over 1 minute.
- No uncaught errors during 5 minutes of idle decay.
- Render updates complete quickly enough to feel immediate (<100 ms perceived delay after action click).

## Milestones
1. Build pure stat helpers and deterministic decay rules.
2. Wire interval timer lifecycle (start/stop/reset).
3. Connect state to progress bars and labels.
4. Verify with automated stat helper tests.
5. Verify with manual browser checks.

## Risks and Mitigations
- Risk: conflicting stat updates from timer tick and button click.
  - Mitigation: process all updates through one centralized `setState` flow.
- Risk: stats going below `0` or above `100`.
  - Mitigation: mandatory clamp in every helper that mutates stats.
- Risk: accidental multiple intervals running.
  - Mitigation: store interval id and clear before creating a new one.

# Feature Plan: User Actions

## Goal
Implement the three player actions (`feed`, `play`, `rest`) so users can actively manage pet stats and influence survival within the Tiny Tamagotchi MVP loop.

## Scope
- In scope:
  - Button-triggered actions with deterministic stat deltas.
  - Action availability rules based on pet state.
  - Action cooldown to prevent button spamming.
  - Immediate visual feedback after action execution.
- Out of scope:
  - Additional advanced actions (medicine, clean, train).
  - Audio effects.
  - Long animation sequences.

## Dependencies
- Requires core stat update pipeline from `features/core-stats/*`.
- Supplies behavior inputs for lifecycle rules in `features/pet-lifecycle/*`.

## Functional Approach
1. **Action definitions**
   - `feed`: increases hunger strongly, minor energy cost.
   - `play`: increases happiness strongly, moderate hunger/energy cost.
   - `rest`: increases energy strongly, minor happiness cost.
2. **Deltas**
   - `feed` -> `hunger +20`, `happiness +2`, `energy -4`
   - `play` -> `hunger -8`, `happiness +18`, `energy -10`
   - `rest` -> `hunger -5`, `happiness -3`, `energy +20`
   - All outcomes clamped to `0..100`.
3. **Cooldown rule**
   - Global action cooldown of `1000 ms` after any action.
   - During cooldown, all action buttons disabled.
4. **State gating**
   - If pet state is `dead`, all actions disabled.
   - If pet state is `sick`, actions remain available but continue to use normal deltas (MVP simplicity).
5. **Feedback**
   - Show short status text for last action (e.g., "Fed Mochi!").
   - Update within same render cycle as stat change.

## Non-Functional Requirements
- Action click response should feel immediate (<100 ms).
- Repeated clicks during cooldown must not apply hidden extra deltas.
- UI remains keyboard-accessible using standard button semantics.

## Milestones
1. Define action delta map.
2. Implement action dispatcher through core stat update API.
3. Implement cooldown/disable behavior.
4. Implement action feedback text.
5. Validate with automated and manual tests.

## Risks and Mitigations
- Risk: users bypass cooldown with keyboard/rapid events.
  - Mitigation: enforce cooldown in logic layer, not just disabled styling.
- Risk: action rules conflict with lifecycle lock states.
  - Mitigation: central `canPerformAction(gameState)` check before applying deltas.
- Risk: hard-to-reason stat outcomes.
  - Mitigation: keep deltas explicit in a single constant map and test each action.

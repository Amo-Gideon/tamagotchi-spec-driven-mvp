# Validation: Pet Lifecycle

## Validation Strategy
Confirm lifecycle transitions and game-over locking work correctly with time-based thresholds and stat conditions.

## Automated Test Plan

### Test Environment
- JavaScript tests for lifecycle evaluator with controllable elapsed time input.
- Optional integration tests that combine decay/action updates with lifecycle checks.

### Automated Test Cases
- **PL-AUTO-001 initial state**
  - Start new game.
  - Expected lifecycle: `normal`.
- **PL-AUTO-002 sick transition on sustained low stat**
  - Keep one stat at `20` for 29 seconds.
  - Expected: still `normal`.
  - Advance to 30 seconds continuous.
  - Expected: transitions to `sick`.
- **PL-AUTO-003 sick timer reset on condition break**
  - Keep stat `<=20` for 20 seconds, then raise to `21`.
  - Expected: sick timer resets.
  - Keep `<=20` for 30 new seconds.
  - Expected: transitions to `sick`.
- **PL-AUTO-004 recovery transition**
  - In `sick`, keep all stats `>30` for 10 seconds.
  - Expected: transitions to `normal`.
- **PL-AUTO-005 recovery reset**
  - In `sick`, keep all stats `>30` for 8 seconds, then drop one to `30`.
  - Expected: recovery timer resets; no transition.
- **PL-AUTO-006 death transition**
  - Keep any stat at `0` for 15 continuous seconds.
  - Expected: transitions to `dead`.
- **PL-AUTO-007 death precedence**
  - In `sick` with recovery countdown active, force one stat to `0` for 15 seconds.
  - Expected: final state `dead`, not `normal`.
- **PL-AUTO-008 dead-state lock**
  - After dead transition, attempt action and decay cycles.
  - Expected: lifecycle remains `dead`; actions blocked; stats unchanged by decay.

## Manual Test Plan

### Setup
1. Open app in browser and start new named pet.
2. Keep devtools open to inspect state/log output if available.

### Manual Cases
- **PL-MAN-001 observe normal to sick**
  - Let one stat decay to low threshold and keep neglected.
  - Verify state label changes to `Sick` around required duration.
- **PL-MAN-002 recover from sick**
  - While sick, use actions to raise all stats above 30 and maintain.
  - Verify state returns to `Normal` after recovery duration.
- **PL-MAN-003 observe dead transition**
  - Let one stat hit and stay at 0.
  - Verify state changes to `Dead` and game-over text appears.
- **PL-MAN-004 dead gameplay lock**
  - In dead state, click action buttons/keyboard activate.
  - Verify no stat changes and buttons remain disabled.
- **PL-MAN-005 restart behavior**
  - Start a new game after death.
  - Verify state resets to `Normal`, actions re-enabled, and decay restarts normally.

## Exit Criteria
- All lifecycle automated tests pass.
- Manual tests confirm state label accuracy and game-over lock behavior.
- No unresolved edge case for threshold timing resets or conflicting transitions.

# Validation: User Actions

## Validation Strategy
Verify that each user action produces correct stat changes, honors cooldown and lifecycle constraints, and provides clear UI feedback.

## Automated Test Plan

### Test Environment
- JavaScript unit tests for pure action logic (`applyAction`, cooldown guard, action availability check).
- Optional lightweight DOM integration tests for button enabled/disabled states.

### Automated Test Cases
- **UA-AUTO-001 feed delta correctness**
  - Start stats: `{hunger:80, happiness:80, energy:80}`
  - Action: `feed`
  - Expected: `{hunger:100, happiness:82, energy:76}`
- **UA-AUTO-002 play delta correctness**
  - Start stats: `{hunger:80, happiness:80, energy:80}`
  - Action: `play`
  - Expected: `{hunger:72, happiness:98, energy:70}`
- **UA-AUTO-003 rest delta correctness**
  - Start stats: `{hunger:80, happiness:80, energy:80}`
  - Action: `rest`
  - Expected: `{hunger:75, happiness:77, energy:100}`
- **UA-AUTO-004 clamp protection**
  - Start stats near bounds and apply each action.
  - Expected: no stat below `0` or above `100`.
- **UA-AUTO-005 cooldown blocks repeated action**
  - Trigger one action, then trigger second action at `+300 ms`.
  - Expected: second action rejected; stats unchanged.
- **UA-AUTO-006 cooldown expiry allows action**
  - Trigger one action, then trigger second action at `+1100 ms`.
  - Expected: second action accepted.
- **UA-AUTO-007 dead state action block**
  - Set lifecycle state to `dead`.
  - Expected: all actions rejected.
- **UA-AUTO-008 feedback string update**
  - Apply two different actions.
  - Expected: feedback text equals last successful action message.

## Manual Test Plan

### Setup
1. Open the app in browser.
2. Start a new pet with a visible name.
3. Ensure action buttons and stat bars are visible.

### Manual Cases
- **UA-MAN-001 basic action behavior**
  - Click each action once from known baseline.
  - Verify stats change according to defined deltas.
- **UA-MAN-002 cooldown UX**
  - Click any action rapidly multiple times.
  - Verify only first click changes stats; buttons appear disabled briefly.
- **UA-MAN-003 keyboard accessibility**
  - Tab to action buttons and press Enter/Space.
  - Verify actions trigger the same as mouse click.
- **UA-MAN-004 message updates**
  - Perform different actions.
  - Verify status message updates to latest action phrasing.
- **UA-MAN-005 dead-state lock**
  - Reach dead state via lifecycle flow.
  - Verify all action buttons remain disabled and no stat changes occur.

## Exit Criteria
- All automated cases pass in local test run.
- All manual cases pass in browser verification.
- No reproducible bug where cooldown is bypassed or action applies incorrect delta.

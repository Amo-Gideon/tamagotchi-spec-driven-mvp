# Feature Plan: Pet Lifecycle

## Goal
Implement lifecycle progression (`normal -> sick -> dead`) so neglect has clear consequences and the game loop includes failure/game-over feedback.

## Scope
- In scope:
  - Lifecycle state machine and transition rules.
  - Neglect detection based on core stat thresholds.
  - Sick-state timer handling and recovery.
  - Dead-state game-over behavior and action lock.
  - Visual status feedback in UI.
- Out of scope:
  - Multiple illness types.
  - Revival mechanics.
  - Persistent history/leaderboards.

## Dependencies
- Requires live stat values from `features/core-stats/*`.
- Consumes user actions from `features/user-actions/*`.

## Functional Approach
1. **State machine**
   - States: `normal`, `sick`, `dead`.
   - Start state: `normal`.
2. **Sick transition**
   - If any stat remains `<= 20` continuously for `30 seconds`, transition to `sick`.
3. **Recovery from sick**
   - If all stats rise above `30` and stay above `30` for `10 seconds`, transition `sick -> normal`.
4. **Dead transition**
   - If any stat reaches `0` and remains at `0` continuously for `15 seconds`, transition to `dead`.
   - Death can occur from either `normal` or `sick`.
5. **Dead-state behavior**
   - Stop decay timer.
   - Disable all action buttons.
   - Display game-over message including pet name.
6. **UI indicators**
   - Display current lifecycle label near pet name.
   - For `sick`, visually highlight status (text and CSS class).

## Non-Functional Requirements
- Transitions must be deterministic and based on elapsed real time, not frame rate.
- Lifecycle checks should run within the same decay/update loop to avoid divergent logic.
- No flickering between `normal` and `sick` when values hover near threshold (handled by hold durations).

## Milestones
1. Add lifecycle state field and state machine transitions.
2. Implement threshold timers for sickness/death/recovery.
3. Integrate dead-state locks and game-over messaging.
4. Add lifecycle visual indicators.
5. Validate with threshold edge-case tests.

## Risks and Mitigations
- Risk: threshold bouncing causes unstable state changes.
  - Mitigation: use continuous-duration counters and reset when condition breaks.
- Risk: conflict between death and recovery timers.
  - Mitigation: prioritize death transition check before recovery each cycle.
- Risk: confusion about why pet became sick/dead.
  - Mitigation: show clear status text when entering `sick` and `dead`.

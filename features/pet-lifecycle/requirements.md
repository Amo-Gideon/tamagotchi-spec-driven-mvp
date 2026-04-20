# Requirements: Pet Lifecycle

## Overview
This document defines the lifecycle rules that determine pet health progression and game-over behavior.

## Definitions
- **Lifecycle state**: `normal`, `sick`, or `dead`.
- **Continuous duration**: condition remains true without interruption.

## Functional Requirements

### PL-001 Initial Lifecycle
- On new game session, lifecycle state MUST initialize to `normal`.

### PL-002 Sick Condition
- The pet MUST transition from `normal` to `sick` when any one stat is `<= 20` for a continuous `30 seconds`.
- If condition breaks before `30 seconds`, sick countdown MUST reset.

### PL-003 Sick Recovery
- The pet MUST transition from `sick` to `normal` when all three stats are `> 30` for a continuous `10 seconds`.
- If any stat falls to `<= 30` during recovery countdown, recovery countdown MUST reset.

### PL-004 Death Condition
- The pet MUST transition to `dead` when any stat is exactly `0` for a continuous `15 seconds`.
- Death transition MUST take precedence over any pending sick recovery.

### PL-005 Dead-State Lock
- Once `dead`, lifecycle state MUST remain `dead` until player starts a new game.
- In `dead` state, all user actions MUST be disabled and non-functional.
- In `dead` state, automatic stat decay MUST stop.

### PL-006 UI Lifecycle Feedback
- UI MUST show lifecycle state text at all times (`Normal`, `Sick`, `Dead`).
- On entering `sick`, UI MUST show a warning indicator (text and/or style class).
- On entering `dead`, UI MUST show a game-over message including pet name.

### PL-007 Deterministic Timing
- Lifecycle timers MUST be based on elapsed milliseconds and not tied to visual animation frame count.

## Non-Functional Requirements

### PL-NF-001 Stability
- Lifecycle logic MUST run without uncaught errors during 10-minute idle test.

### PL-NF-002 Clarity
- State transitions SHOULD be observable in UI within one update cycle after threshold duration is met.

### PL-NF-003 Testability
- Transition evaluation SHOULD be encapsulated in pure or near-pure logic functions that accept current stats and elapsed time.

## Acceptance Criteria
- Given one stat held at `20` for 30 continuous seconds, lifecycle becomes `sick`.
- Given sick state and all stats held above `30` for 10 continuous seconds, lifecycle returns to `normal`.
- Given any stat held at `0` for 15 continuous seconds, lifecycle becomes `dead`.
- Given dead state, action buttons remain disabled and stat decay no longer changes values.

# Requirements: User Actions

## Overview
This document defines testable behavior for player-triggered actions in the Tiny Tamagotchi web app.

## Functional Requirements

### UA-001 Supported Actions
- The app MUST provide three action controls:
  - `Feed`
  - `Play`
  - `Rest`
- Each action MUST be triggerable by mouse click and keyboard activation.

### UA-002 Action Effects
- Executing `Feed` MUST apply stat delta:
  - `hunger +20`, `happiness +2`, `energy -4`
- Executing `Play` MUST apply stat delta:
  - `hunger -8`, `happiness +18`, `energy -10`
- Executing `Rest` MUST apply stat delta:
  - `hunger -5`, `happiness -3`, `energy +20`
- All resulting stat values MUST be clamped to `0..100`.

### UA-003 Cooldown
- After a successful action, the app MUST enforce a global cooldown of `1000 ms`.
- During cooldown, all action controls MUST be disabled and non-functional.
- Action attempts during cooldown MUST NOT modify stats.

### UA-004 Lifecycle-Aware Availability
- If pet lifecycle state is `dead`, all actions MUST remain disabled.
- If pet lifecycle state is `normal` or `sick`, actions MUST remain available (subject to cooldown).

### UA-005 Feedback Message
- After each successful action, app MUST display a short status message identifying the action.
- The message MUST update immediately when a new action succeeds.
- Example messages:
  - `"You fed <petName>."`
  - `"You played with <petName>."`
  - `"You let <petName> rest."`

### UA-006 Integration Consistency
- User action updates MUST pass through the same central stat mutation pathway as decay updates.
- Direct DOM manipulation that bypasses source-of-truth state MUST NOT be used for stat values.

## Non-Functional Requirements

### UA-NF-001 Input Responsiveness
- Successful actions SHOULD update visible stats and message within 100 ms.

### UA-NF-002 Predictability
- Each action MUST produce deterministic stat outcomes for identical pre-action state.

### UA-NF-003 Maintainability
- Action definitions SHOULD be centralized in one map/object to simplify balancing changes.

## Acceptance Criteria
- Given stats `80/80/80`, when user clicks `Feed`, then stats become `100/82/76` (hunger capped at 100).
- Given an action just triggered, when user clicks any action again within 1 second, then no additional stat change occurs.
- Given pet state `dead`, when user attempts any action, then stats and message do not change.
- Given two successful actions in sequence, when second action completes, then message reflects the second action only.

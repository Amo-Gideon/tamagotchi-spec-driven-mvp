# Validation: Core Stats

## Validation Strategy
Validate core stat correctness with:
- Automated tests for pure stat functions and timer behavior.
- Manual browser tests for UI rendering, accessibility, and interaction feel.

## Automated Test Plan

### Test Environment
- Browser-based JavaScript test harness (or equivalent JS unit setup) running against pure stat modules.
- Tests execute on each code change before demo recording.

### Automated Test Cases
- **CS-AUTO-001 clamp lower bound**
  - Input: `clampStat(-10)`
  - Expected: `0`
- **CS-AUTO-002 clamp upper bound**
  - Input: `clampStat(150)`
  - Expected: `100`
- **CS-AUTO-003 clamp pass-through**
  - Input: `clampStat(42)`
  - Expected: `42`
- **CS-AUTO-004 applyDecay from baseline**
  - Input stats: `{hunger:80, happiness:80, energy:80}`
  - Expected output: `{hunger:75, happiness:76, energy:77}`
- **CS-AUTO-005 applyDecay with lower-bound clamping**
  - Input stats: `{hunger:2, happiness:1, energy:0}`
  - Expected output: `{hunger:0, happiness:0, energy:0}`
- **CS-AUTO-006 applyStatDelta with mixed +/- values**
  - Input stats: `{hunger:50, happiness:50, energy:50}`, delta: `{hunger:+20, happiness:-70, energy:+100}`
  - Expected output: `{hunger:70, happiness:0, energy:100}`
- **CS-AUTO-007 single interval safety**
  - Start game twice.
  - Expected: previous interval cleared; only one active decay timer.
- **CS-AUTO-008 game-over timer stop**
  - Trigger game-over state.
  - Expected: no further decay updates after stop call.

## Manual Test Plan

### Setup
1. Open app in desktop browser.
2. Start a new pet.
3. Open browser devtools for optional inspection.

### Manual Cases
- **CS-MAN-001 initial render**
  - Verify all stat bars and values show `80/100` before first 5-second decay.
- **CS-MAN-002 first decay tick visibility**
  - Wait 5 seconds.
  - Verify displayed values become hunger `75`, happiness `76`, energy `77`.
- **CS-MAN-003 bar-value synchronization**
  - Trigger any stat-changing event.
  - Verify text values and progress bar lengths change together.
- **CS-MAN-004 bounds validation**
  - Repeat actions and wait for decay to attempt underflow/overflow.
  - Verify all stats remain between `0` and `100`.
- **CS-MAN-005 accessibility attributes**
  - Inspect one progress bar element.
  - Verify `role="progressbar"` and correct `aria-value*` fields.
- **CS-MAN-006 restart safety**
  - Start/restart game 3 times.
  - Verify decay speed remains normal (not multiplied), indicating no stacked intervals.

## Exit Criteria
- All automated test cases pass.
- All manual test cases pass.
- No critical bugs in stat updates, timer control, or stat rendering.

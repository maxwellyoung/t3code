/**
 * Left-edge hover peek: while the sidebar is collapsed, resting the pointer on
 * the window's left edge floats it back over the content without reopening it.
 * The layout gap stays zero throughout, so the main pane never reflows.
 */

/** Pointer dwell required on the edge before peeking, so passing sweeps miss. */
export const SIDEBAR_HOVER_PEEK_OPEN_DELAY_MS = 110;

/** Grace after leaving the panel, so clipping its corner does not dismiss it. */
export const SIDEBAR_HOVER_PEEK_CLOSE_DELAY_MS = 180;

/**
 * The peek slides on its own short timing (200ms in, 150ms out) rather than the
 * panel animation setting, which defaults to off: snapping a whole panel over
 * the content reads as a glitch. Exit is quicker because by then the user has
 * moved on. Keep in step with the `duration-*` classes in `sidebar.tsx`.
 */
export const SIDEBAR_HOVER_PEEK_EXIT_MS = 150;

/** Slack to the right of the panel that still counts as "on" it. */
export const SIDEBAR_HOVER_PEEK_REGION_SLACK_PX = 12;

/**
 * Matches an open menu or popover owned by the peeked panel (`aria-haspopup`
 * excludes disclosures like the settled shelf; `aria-expanded` avoids tooltips).
 */
export const SIDEBAR_HOVER_PEEK_HOLD_OPEN_SELECTOR = '[aria-haspopup][aria-expanded="true"]';

/**
 * Peek is a mouse affordance. Touch reports a tap as a hover and would open the
 * panel on every tap near the edge; pen behaves the same way.
 */
export function isHoverPeekPointerType(pointerType: string): boolean {
  return pointerType === "mouse" || pointerType === "";
}

export function shouldClosePeekForPointer(input: {
  pointerX: number;
  panelWidth: number;
  holdOpen: boolean;
}): boolean {
  if (input.holdOpen) return false;
  return input.pointerX > input.panelWidth + SIDEBAR_HOVER_PEEK_REGION_SLACK_PX;
}

/**
 * Shared scene geometry, in stage px (the 1920×1080 set).
 *
 * The door → bar transition keeps the glowing eyes on screen the whole way through, so the eyes
 * in the doorway and the bartender's eye dots in the mosaic are derived from the same numbers
 * here: same horizontal positions, same spacing, same size.
 */

/** Bartender artwork box inside the bar (his hands rest on the counter top). */
export const BARTENDER = { x: 788, y: 256, width: 336, height: 456 };

/** Counter top edge in the bar. */
export const COUNTER_TOP = 700;

/** Mosaic censor box: fixed offset/size relative to the bartender artwork (from Figma). */
export const CENSOR = {
  x: BARTENDER.x + 48.4,
  y: BARTENDER.y - 33.6,
  width: 240,
  height: 244.8,
};

/** Mosaic grid (cells per side). Odd, so the grid has a centre column on the face's axis. */
export const MOSAIC_CELLS = 11;

/**
 * Centres of the bartender's two eye dots. With this artwork and an 11-cell grid the eye
 * detection in MosaicCensor lands on columns 4 and 6, row 5 (measured; re-check if the art,
 * the censor box or the grid change).
 */
const cellW = CENSOR.width / MOSAIC_CELLS;
const cellH = CENSOR.height / MOSAIC_CELLS;

/** Size of one mosaic cell — the size the travelling eyes grow to so they land on the cells. */
export const MOSAIC_CELL = { width: cellW, height: cellH };

export const BAR_EYES = {
  leftX: CENSOR.x + 4.5 * cellW,
  rightX: CENSOR.x + 6.5 * cellW,
  y: CENSOR.y + 5.5 * cellH,
};

/** Glowing eye square size (from Figma). */
export const EYE_SIZE = 14.4;

/** Doorway on the front door scene (top-left corner). */
export const DOORWAY = { x: 816, y: 360 };

/** The eyes in the doorway: same x and spacing as the bartender's eye dots. */
export const DOOR_EYES = {
  leftX: BAR_EYES.leftX,
  rightX: BAR_EYES.rightX,
  y: 514.8, // centre height of the eyes in the dark doorway (from Figma)
};

/** Midpoint between the eyes — the camera's focus point for the zoom. */
export const DOOR_FOCUS = { x: (DOOR_EYES.leftX + DOOR_EYES.rightX) / 2, y: DOOR_EYES.y };
export const BAR_FOCUS = { x: (BAR_EYES.leftX + BAR_EYES.rightX) / 2, y: BAR_EYES.y };

/**
 * The entrance: the camera pushes straight in on the door page (zoom: --enter-zoom in
 * global.css) while the scene fades to black. The eyes are lifted out of the zoom into an
 * unscaled overlay, so they keep their size; once it is dark they travel up by EYE_TRAVEL.rise
 * and grow by EYE_TRAVEL.scaleX/Y until they sit exactly on the bartender's mosaic eye cells.
 * The bar page starts on that same frame and simply lifts the dark — no zoom, no blink.
 */
export const EYE_TRAVEL = {
  rise: BAR_EYES.y - DOOR_EYES.y, // stage px, negative = up (x is already shared)
  scaleX: MOSAIC_CELL.width / EYE_SIZE,
  scaleY: MOSAIC_CELL.height / EYE_SIZE,
};

/** The door page navigates once its push-in (and the eyes closing) has finished. */
export const ENTER_NAVIGATE_MS = 1250;

/** sessionStorage key telling the bar page to play its arrival. */
export const ENTER_FLAG = 'taverne:enter';

/**
 * Stepping back outside is the entrance in reverse: the bar fades to black leaving the glowing
 * eyes on the mosaic cells, then the door page pulls the camera back out (ease-out) while the
 * eyes glide down into the doorway and the doors swing shut.
 * The value stored under EXIT_FLAG is the bartender's breathing offset at the moment of the
 * click (stage px), so the door page starts its eyes exactly where they were.
 */
export const EXIT_FLAG = 'taverne:exit';
export const LEAVE_NAVIGATE_MS = 600;

/**
 * Bar ⇄ counter-top pages (the menu book, the order waiver, the keeper's file). A bar choice unfolds the bar's
 * thin counter-top strip into a flat field of its own colour (var(--counter-top)) that fills
 * the window while the rest of the bar fades out; the counter page starts on that same field
 * (CounterCamera's .handoff), which dims to the room's dark (#080706); the table top grows up from the
 * bottom edge, unlit, the lamp flickers on, and the keeper's hands slide the things onto it.
 * The page swap therefore happens on a still frame that is identical on both sides. "Back to
 * the bar" plays it in reverse: the things are taken away, the lamp goes out, the table sinks,
 * the field returns, and the bar folds the field back into the strip.
 *
 * Each counter page has its own arrival flag (MENU_FLAG, ORDER_FLAG, RUMOUR_FLAG); the way back always
 * sets BAR_FROM_COUNTER_FLAG.
 */
/**
 * Phones: a narrow portrait screen gets its own layout. The scene is shown through a closer
 * camera (Stage's `phone` prop) and the page's content is set in a separate, unscaled layer
 * (Stage's `phone` slot). The same query is written out in the CSS (search "899px").
 */
export const PHONE_QUERY = '(max-width: 899px) and (orientation: portrait)';
/**
 * The bar's phone camera (Stage's `phone`): the keeper, from just above the censor box to the
 * counter, fitted between the keeper's bubble (top) and the three choices (bottom) of the phone
 * layer, so they never cover him. The door's camera works it out too, to send its eyes there.
 */
export const BAR_PHONE_CAMERA = {
  // top: the bubble with its intro line; bottom: the choices at their tallest (one sub
  // wrapping on a 360px phone, 235px), the layer's 32px padding and a gap
  fit: { x: 956.4 - 240, y: 210, width: 480, height: 502, top: 236, bottom: 284 },
};

export const MENU_FLAG = 'taverne:menu';
export const ORDER_FLAG = 'taverne:order';
export const RUMOUR_FLAG = 'taverne:rumour';
export const BAR_FROM_COUNTER_FLAG = 'taverne:from-counter';
/**
 * Tempo of the whole bar ⇄ counter transition: every duration and delay below, and in the
 * CSS (as calc(… * var(--tempo)), --tempo set on <html> by layouts/Base.astro), is multiplied
 * by it. 1 = the quickest version tried; raise it to slow everything down evenly.
 */
export const TEMPO = 1.25;
/** Bar → counter: 60 ms still pre-roll, the strip unfolds (100–600 ms), then navigate (× TEMPO). */
export const TO_COUNTER_NAVIGATE_MS = 640;
/**
 * Where the table top starts in each counter art (stage y of its bright front edge): above it
 * is the back wall, part of the room's background; from it down is the table that rises.
 */
export const MENU_TABLE_EDGE = 137;
export const ORDER_TABLE_EDGE = 177;
/** Counter page → bar, after the page's leave delay: lamp off, table down, field back, navigate. */
export const LEAVE_TAIL_MS = 800;
/**
 * The bar's unfolding strip (.unfold): it covers the counter-top strip below its 1px highlight,
 * i.e. COUNTER_TOP + 1 … + 16.8 — centre line and half height in stage px.
 */
export const STRIP_HALF = (16.8 - 1) / 2;
export const STRIP_LINE = COUNTER_TOP + 1 + STRIP_HALF;

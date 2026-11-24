/**
 * Window geometry for the bar ⇄ counter transition (see lib/scene.ts).
 *
 * applyUnfoldVars: how far the bar's counter-top strip has to grow to cover the window. The stage is contain-scaled and centred, so the visible stage
 * rows are 540 ± innerHeight / (2 * scale); the strip line sits below the centre, so covering
 * the top is the larger reach. bar.astro's pre-paint script repeats this inline.
 */
import { STRIP_LINE, STRIP_HALF } from './scene';

export function applyUnfoldVars() {
  const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  const halfVisible = window.innerHeight / (2 * scale);
  const s = ((STRIP_LINE - (540 - halfVisible)) / STRIP_HALF) * 1.04;
  document.documentElement.style.setProperty('--unfold-s', String(s));
}

/**
 * applyRevealVars: the visible stage rows, for the counter pages' table wipe
 * (CounterCamera). CounterArrival's pre-paint script repeats this inline.
 */
export function applyRevealVars() {
  const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  const halfVisible = window.innerHeight / (2 * scale) + 2;
  const style = document.documentElement.style;
  style.setProperty('--vis-top', `${540 - halfVisible}px`);
  style.setProperty('--vis-h', `${2 * halfVisible}px`);
}

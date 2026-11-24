/**
 * The order waiver (/commission) is a prop: nothing is filled in or sent. These helpers only
 * print the visit's order number and today's date on the waiver and the receipt.
 */
const NUMBER_KEY = 'taverne:order-no';
const FIRST_NUMBER = 7; // the frame's "NO. 0007"

/** The current order number for this visit (kept in sessionStorage), zero-padded to 4 digits. */
export function currentOrderNumber(): string {
  let n = FIRST_NUMBER;
  try {
    n = Number(sessionStorage.getItem(NUMBER_KEY)) || FIRST_NUMBER;
  } catch {
    /* storage unavailable: always 0007 */
  }
  return String(n).padStart(4, '0');
}

/** Move on to the next order number (after a waiver has been handed in). */
export function advanceOrderNumber(): string {
  const next = Number(currentOrderNumber()) + 1;
  try {
    sessionStorage.setItem(NUMBER_KEY, String(next));
  } catch {
    /* storage unavailable */
  }
  return String(next).padStart(4, '0');
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/** "22 NOV 2026" — the form's date style (local date). */
export function formatOrderDate(d = new Date()): string {
  return `${String(d.getDate()).padStart(2, '0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * lib/i18n-format.ts: Nepali (Devanagari) digits and Gregorian dates, so numbers and dates read correctly when the
 * site is in Nepali. It does not use Intl, because browsers differ in whether they ship Nepali date data.
 */

const DIGITS = "०१२३४५६७८९";
const MONTHS_NE = ["जनवरी", "फेब्रुअरी", "मार्च", "अप्रिल", "मे", "जुन", "जुलाई", "अगस्ट", "सेप्टेम्बर", "अक्टोबर", "नोभेम्बर", "डिसेम्बर"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Replaces 0-9 with ०-९ (when `ne`), in any string or number. */
export const digits = (v: string | number, ne: boolean) => (ne ? String(v).replace(/\d/g, (d) => DIGITS[Number(d)]) : String(v));

/** "12 Mar 2024" / "१२ मार्च २०२४" from an ISO date or a Date; "" if it can't be read. */
export function formatDate(input: string | Date, ne: boolean): string {
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return "";
  const day = d.getDate(), year = d.getFullYear(), m = d.getMonth();
  return ne ? `${digits(day, true)} ${MONTHS_NE[m]} ${digits(year, true)}` : `${day} ${MONTHS_EN[m].slice(0, 3)} ${year}`;
}

/**
 * Translates an English date text such as "April 13, 2025", "April 10-14, 2025" or "August - September" into
 * Nepali month names and digits. Text that isn't a date is only given Nepali digits.
 */
export function neDateText(text: string, ne: boolean): string {
  if (!ne) return text;
  let out = text;
  MONTHS_EN.forEach((m, i) => { out = out.replace(new RegExp(m, "g"), MONTHS_NE[i]); });
  return digits(out, true);
}

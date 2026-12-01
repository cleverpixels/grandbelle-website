/**
 * contact.js — THE single source of truth for the telephone numbers shown
 * anywhere on this website.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * On 2026-11-03 the owner reported that the US telephone lines are not
 * operational. The support number (+1 516 256-5666) was typed literally into
 * seven places — the header, the header drawer, the footer, the home
 * answer band, the About contact card, the quote page and the track page —
 * so taking it down meant seven edits, and missing one would leave a dead
 * number on the page a customer calls. The numbers now live in exactly one
 * place.
 *
 * THE FLAG
 * --------
 * PHONE_LINES_LIVE is false while the phone lines are down. Set it to true
 * when they work again: the Support line returns exactly as it was (same
 * label, same `tel:` href) on every page, and the WhatsApp line stays,
 * because a customer can still reach the office on WhatsApp. Nothing else
 * needs editing — every page reads this file.
 *
 * The WhatsApp number is the owner's, given 2026-11-03, and is written here
 * verbatim. Do not reformat or "correct" it. It is the only WhatsApp line: the
 * second number carried during the 2026-11 telephone outage was retired by the
 * owner on 2026-11-10 and must never reach a customer.
 *
 * THE LAGOS LINE
 * --------------
 * The Ikeja office line moved into this file on 2026-12-01 (card t_6f0abc39).
 * It had been typed literally into the footer and the About page and was
 * missing everywhere else. Both of those pages now render LAGOS_PHONE, so the
 * text they show is unchanged, and every other contact block can use the same
 * constant instead of copying the digits.
 */

/** True now that the US telephone lines work again (owner, 2026-11-10). */
export const PHONE_LINES_LIVE = true;

/** The US support line, shown again the moment PHONE_LINES_LIVE is true. */
export const SUPPORT_PHONE = {
  role: null,
  display: '+1 (516) 256-5666',
  label: 'Support +1 (516) 256-5666',
  href: 'tel:+15162565666',
};

/**
 * The Lagos office line (Ikeja). The number is unchanged; only its home in the
 * source has moved here. `label` carries the "Lagos" word the footer shows, and
 * `lineParts()` keeps the number itself in one unbreakable span.
 */
export const LAGOS_PHONE = {
  role: null,
  display: '+234 803 513 7916',
  label: 'Lagos +234 803 513 7916',
  href: 'tel:+2348035137916',
};

/**
 * The WhatsApp line.
 * `display` is the number as a person reads it; `label` prefixes it with
 * "WhatsApp" for links that need to say how you reach it.
 */
export const WHATSAPP_LINES = [
  {
    role: null,
    display: '+1 (347) 712-8862',
    label: 'WhatsApp +1 (347) 712-8862',
    href: 'https://wa.me/13477128862',
  },
];

export const WHATSAPP_PRIMARY = WHATSAPP_LINES[0];

/**
 * The ordered list every contact block (header drawer, footer, About card,
 * answer band) renders: the WhatsApp line while the phones are down, and
 * the Support line ahead of it once they are back. Nothing is ever
 * removed from this list by the flag.
 */
export const CONTACT_LINES = PHONE_LINES_LIVE
  ? [SUPPORT_PHONE, ...WHATSAPP_LINES]
  : WHATSAPP_LINES;

/**
 * The same list with the Lagos office line last: the US numbers first, then the
 * Nigerian office. Every block that names both offices renders this one — the
 * header bar and drawer, the home answer band, /track and the two shop pages —
 * so "Lagos" is never typed twice with two different hrefs.
 */
export const OFFICE_LINES = [...CONTACT_LINES, LAGOS_PHONE];

/** Label for a line, with the role in brackets where one is set. */
export function lineLabel(line) {
  return line.role ? `${line.label} (${line.role})` : line.label;
}

/**
 * The same label split into the parts a narrow column must break BETWEEN.
 *
 * A number must never break mid-number: a browser treats the hyphen in
 * "256-5666" as a line-break opportunity, leaving the tail on the next line.
 * `number` is therefore rendered inside <span class="phone-num">
 * (white-space: nowrap, see global.css) and only `lead` and `role` are allowed
 * to wrap onto their own lines. `role` is null on every surviving line, so
 * today only `lead` wraps; the field stays because it is what a labelled
 * second line would use. Derive the lead from `label` rather than hard-coding
 * it so the Support line, which comes back when PHONE_LINES_LIVE is true,
 * carries "Support" with no edit.
 */
export function lineParts(line) {
  const lead = line.label.endsWith(line.display)
    ? line.label.slice(0, line.label.length - line.display.length).trim()
    : line.label;
  return { lead, number: line.display, role: line.role };
}

/** The single line the desktop header bar has room for. */
export const HEADER_LINE = PHONE_LINES_LIVE ? SUPPORT_PHONE : WHATSAPP_PRIMARY;

export const EMAIL = {
  display: 'info@grandbelleinternational.com',
  href: 'mailto:info@grandbelleinternational.com',
};

/**
 * A field people never see and form-filling bots do: 23 of the first 28 website enquiries were bots.
 * The name is meaningless on purpose, so browser autofill leaves it alone. A filled trap shows an
 * error with the WhatsApp route rather than a fake "sent": if it ever catches a real person, they
 * still know the message did not go through.
 * Put it last in a `relative` form: first, `space-y` would push the real fields down. Not moved
 * off-screen, because on the Arabic (rtl) site that makes the whole page scroll sideways.
 */
const FIELD = "az_ref_2";

export const TRAPPED_MESSAGE = "Could not send this form. Please message us on WhatsApp instead: +971 55 977 9635.";

export const isTrapped = (form: HTMLFormElement | null | undefined) =>
  !!form && String(new FormData(form).get(FIELD) ?? "").trim() !== "";

const SpamTrap = () => (
  <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 !m-0 h-px w-px overflow-hidden opacity-0">
    <input type="text" name={FIELD} tabIndex={-1} autoComplete="off" defaultValue="" data-1p-ignore data-lpignore="true" />
  </div>
);

export default SpamTrap;

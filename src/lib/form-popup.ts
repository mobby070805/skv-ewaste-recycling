/** Which buttons open the lead form as a pop-up (components/layout/EnquiryPopup.tsx). */

export const formPopupId = "form-popup";

/** The sections that hold a page's lead form; a button that points at one opens the pop-up instead. */
const formSections = ["enquiry", "quote", "contact"];

export const isFormSection = (id: string) => formSections.includes(id);

/** Those buttons, plus booking buttons that link to the Contact page (JumpLink marks them). */
export const formTriggers = [...formSections.map((id) => `[data-jump="${id}"]`), "a[data-form-popup]"].join(", ");

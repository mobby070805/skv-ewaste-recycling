import { QuoteDialog } from "@/components/landing/QuoteDialog";
import { PageService } from "@/components/layout/PageService";
import { LeadForm } from "@/components/ui/LeadForm";
import { formPopupId, formTriggers } from "@/lib/form-popup";
import { getSection } from "@/lib/page-content";

/**
 * The lead form as a pop-up, on every page with the site footer. The
 * booking buttons (lib/form-popup.ts) open it where the visitor is, instead
 * of scrolling to the form above the footer or leaving for the Contact page.
 * Title and intro are the homepage form's, from the CMS.
 */
export async function EnquiryPopup() {
  const form = await getSection("home", "home.booking-form");
  return (
    <QuoteDialog id={formPopupId} title={form.heading} triggers={formTriggers}>
      <p className="mt-1.5 text-[0.95rem] leading-[1.5] text-[#474747]">{form.intro}</p>
      {/* Tighter than the forms in the page, so the whole form fits a phone screen. */}
      <div className="mt-4 [&_form]:gap-y-3 [&_input]:mt-1 [&_input]:py-2.5 [&_select]:mt-1 [&_select]:py-2.5">
        <LeadForm />
        <PageService />
      </div>
    </QuoteDialog>
  );
}

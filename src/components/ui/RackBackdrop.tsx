import Image from "next/image";
import rack from "@/assets/images/cta-rack.webp";

/** The server rack behind the closing form sections, under dark green. The section needs `relative isolate overflow-hidden`. */
export const RackBackdrop = () => (
  <>
    <Image src={rack} alt="" fill sizes="100vw" className="-z-10 object-cover" />
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#01341c]/90" />
  </>
);

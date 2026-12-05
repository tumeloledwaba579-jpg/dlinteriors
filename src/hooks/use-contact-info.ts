import { useContext } from "react";
import { SiteDataContext, type ContactInfoRow } from "@/lib/site-content";

export type ContactInfo = ContactInfoRow;

// Shown only until the studio saves its details in Admin → Contact.
const DEFAULTS: ContactInfo = {
  email: "hello@dlinteriors.co.za",
  phone: "+27 11 000 0000",
  address: "Johannesburg · Pretoria",
  instagram: "",
  pinterest: "",
};

// Read from the data the root route already loaded, so there is no flash of
// the placeholder details on reload.
export function useContactInfo(): ContactInfo {
  const { contact } = useContext(SiteDataContext);
  return contact ?? DEFAULTS;
}

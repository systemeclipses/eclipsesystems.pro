import { isPermanentlyExcludedContact } from "./contact-exclusions";
import { inquirySourceLabel } from "./inquiry-source";

/** Only unconfirmed delivery failures get a copy-and-contact fallback.
 * Validation and contact exclusions must never become an alternate delivery path.
 */
export function canRecoverInquiry(status: number | null, email: string, company: string): boolean {
  if (isPermanentlyExcludedContact(email, company)) return false;
  return status === null || (status >= 500 && status < 600) || (status >= 200 && status < 300);
}

export function inquiryCopy(fields: { name: string; email: string; business: string; employees: string; needs: string; demo?: string; discoverySource?: string }): string {
  const source = inquirySourceLabel(fields.discoverySource);
  return [
    "Eclipse Systems inquiry", "",
    `Name: ${fields.name}`, `Email: ${fields.email}`, `Business: ${fields.business}`,
    ...(fields.employees.trim() ? [`Employee count: ${fields.employees}`] : []),
    ...(fields.demo ? [`Demo interest: ${fields.demo}`] : []),
    ...(source ? [`How I found Eclipse: ${source}`] : []),
    "", "What we would like to discuss:", fields.needs,
  ].join("\n");
}

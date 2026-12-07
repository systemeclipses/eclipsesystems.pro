/** Permanent owner instruction, November 30, 2026. No UI or campaign exception. */
export function isPermanentlyExcludedContact(email: string, company = '') {
 const domains=[...email.trim().toLowerCase().matchAll(/@([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)/g)].map(match=>match[1]);
 const name=company.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 return domains.some(domain=>domain==='galactic-inc.com'||domain.endsWith('.galactic-inc.com'))||/^(?:the )?galactic(?: inc(?:orporated)?| corporation| corp)?(?: (?:(?:of|in) )?(?:vestavia(?: hills)?|birmingham)(?: al(?:abama)?)?(?: office)?)?$/.test(name);
}
export function assertContactPermitted(recipients: readonly string[], company = '') {
 if(recipients.some(email=>isPermanentlyExcludedContact(email,company)))throw new Error('This recipient is permanently excluded from contact.');
}

/** Buyer-selected source only. Never infer a person or read a private referrer. */
export const inquirySources = ["search", "instagram", "linkedin", "facebook", "introduction", "email", "other"] as const;
export type InquirySource = typeof inquirySources[number];
export const inquirySourceLabels: Record<InquirySource, string> = {
  search: "Search engine",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  introduction: "Personal introduction",
  email: "Email",
  other: "Other",
};
export function inquirySourceLabel(value: unknown): string | null {
  return typeof value === "string" && inquirySources.includes(value as InquirySource)
    ? inquirySourceLabels[value as InquirySource] : null;
}

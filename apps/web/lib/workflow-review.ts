/** Local brief generation. No answer payload, estimates, analytics, persistence or submission.
 * Links select only the relevant service; storefront uses the existing demo context. */
export const workflowChoices = {
  hours: { label: "Employee hours", detail: "From time records to pay-period review.", title: "From employee hours to pay-period review", next: "Choose one pay period. Identify the records, corrections and reviewer needed before hours move to payroll. Walk through ClockEclipse using example data, then confirm the fit with your payroll process.", question: "What has to be checked before this pay period is ready for payroll?", href: "https://clockeclipse.com/contact?utm_source=eclipsesystems&utm_medium=referral&utm_campaign=clear_handoff&utm_content=workflow_review", action: "Request a timekeeping walkthrough" },
  jobs: { label: "Completed jobs", detail: "From field work to office review.", title: "From completed work to office review", next: "Choose one job type. List the completion information, assign one office reviewer, and make missing items visible before the job moves forward. Check what your existing tools already support before scoping anything new.", question: "What information does the office need before a completed job is ready for the next step?", href: "/contact", action: "Discuss this workflow" },
  requests: { label: "Customer requests", detail: "From an incoming question to an accountable owner.", title: "From a customer request to an accountable owner", next: "Choose one request type. Decide where it arrives, who owns the reply, and what marks it complete. Show the current status in one agreed place before adding another tool.", question: "How does your team know who owns a request and whether the customer has received an answer?", href: "/contact", action: "Discuss this workflow" },
  orders: { label: "Product orders", detail: "From a customer order to fulfillment.", title: "From a product order to fulfillment", next: "Choose one kind of order. Check product options, stock, customer details and the fulfillment owner. Use a storefront example to agree the flow; payment, shipping and integrations need separate scope review.", question: "What must be confirmed before an order is ready for fulfillment?", href: "/contact?demo=storefront", action: "Discuss a storefront" },
} as const;
export const handoffMethods = { email: "Email", text: "Text or chat", spreadsheet: "A spreadsheet", system: "A shared system", conversation: "A conversation", mixed: "A mix of places" } as const;
export const handoffGaps = { missing: "Missing information", owner: "An unclear owner", approval: "Waiting for review", copying: "Entering the same information again", visibility: "Finding the current status", unsure: "We want to check the fit" } as const;
export type ReviewAnswers = { workflow: string; method: string; gap: string; repeats: string; minutes: string };
export const emptyReview: ReviewAnswers = { workflow: "", method: "", gap: "", repeats: "", minutes: "" };
export type ReviewError = { field: keyof ReviewAnswers; message: string };
const owns = <T extends object>(object: T, key: string): key is keyof T & string => Object.prototype.hasOwnProperty.call(object, key);
export function reviewError(answers: ReviewAnswers, step: 0 | 1): ReviewError | null {
  if (!owns(workflowChoices, answers.workflow)) return { field: "workflow", message: "Choose a handoff to review." };
  if (step === 0) return null;
  if (!owns(handoffMethods, answers.method)) return { field: "method", message: "Choose how the next person hears about the work." };
  if (!owns(handoffGaps, answers.gap)) return { field: "gap", message: "Choose the issue you want to review." };
  if ((answers.repeats !== "") !== (answers.minutes !== "")) return { field: answers.repeats === "" ? "repeats" : "minutes", message: "Complete both time estimates, or leave both blank." };
  if (answers.repeats !== "" && (!/^\d+$/.test(answers.repeats) || Number(answers.repeats) > 10000)) return { field: "repeats", message: "Use a whole number between 0 and 10,000 for times each week." };
  if (answers.minutes !== "" && (!/^(?:\d+\.?\d*|\.\d+)$/.test(answers.minutes) || !Number.isFinite(Number(answers.minutes)) || Number(answers.minutes) > 480 || Number(answers.minutes) * 2 % 1 !== 0)) return { field: "minutes", message: "Use a number from 0 to 480 in half-minute increments." };
  return null;
}
export function buildWorkflowBrief(answers: ReviewAnswers) {
  const error = reviewError(answers, 1);
  if (error) return { ok: false as const, error };
  const choice = workflowChoices[answers.workflow as keyof typeof workflowChoices];
  const method = handoffMethods[answers.method as keyof typeof handoffMethods];
  const gap = handoffGaps[answers.gap as keyof typeof handoffGaps];
  const totalMinutes = Number(answers.repeats) * Number(answers.minutes);
  const displayValue = totalMinutes < 60 ? totalMinutes : totalMinutes / 60;
  const amount = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(displayValue);
  const singular = new Intl.PluralRules("en-US", { maximumFractionDigits: 1 }).select(displayValue) === "one";
  const unit = (totalMinutes < 60 ? "minute" : "hour") + (singular ? "" : "s");
  const repeatsUnit = Number(answers.repeats) === 1 ? "time" : "times";
  const minutesUnit = Number(answers.minutes) === 1 ? "minute" : "minutes";
  const estimate = answers.repeats === "" ? null : `Your planning estimate: ${amount} ${unit} each week currently spent on this task (${answers.repeats} ${repeatsUnit} × ${answers.minutes} ${minutesUnit}). This is time to investigate, not verified or guaranteed savings.`;
  const limit = "A starting point for a conversation. Fit, scope, pricing and any integrations still need review.";
  return { ok: true as const, ...choice, method, gap, estimate, limit, text: ["Eclipse workflow brief", choice.title, `Current handoff: ${method}`, `Focus for review: ${gap}`, "", "Start here", choice.next, ...(estimate ? ["", estimate] : []), "", "A useful question for the team", choice.question, "", limit].join("\n") };
}

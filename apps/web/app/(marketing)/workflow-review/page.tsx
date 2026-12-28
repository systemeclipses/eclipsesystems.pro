import type { Metadata } from "next";
import { WorkflowReview } from "@/components/marketing/workflow-review";
export const metadata: Metadata = {
  title: "Find your workflow starting point",
  description: "Find the task your team keeps chasing. Build a short, ungated workflow brief for employee hours, completed jobs, customer requests or product orders.",
  alternates: { canonical: "/workflow-review" },
  openGraph: { title: "The work is done. What happens next?", description: "Find one handoff to make clearer. No sign-up. Build a brief you can keep.", url: "/workflow-review", images: [{ url: "/api/og/default", width: 1200, height: 630, alt: "Eclipse Systems" }] },
};
export default function WorkflowReviewPage() { return <WorkflowReview />; }

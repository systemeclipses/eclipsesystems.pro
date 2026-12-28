import {assertContactPermitted,isPermanentlyExcludedContact} from '@/lib/contact-exclusions';
import { NextResponse } from "next/server";
import { z } from "zod";
import { inquirySources, inquirySourceLabel } from "@/lib/inquiry-source";

export const runtime = "nodejs";

const demoRequestSchema = z.object({
  name: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(254),
  businessName: z.string().trim().min(1).max(200),
  employeeCount: z.preprocess(
    value => value == null || (typeof value === "string" && !value.trim()) ? undefined : value,
    z.coerce.number().int().min(1).max(100000).optional()
  ),
  needs: z.string().trim().min(1).max(5000),
  discoverySource: z.preprocess(
    value => value == null || value === "" ? undefined : value,
    z.enum(inquirySources).optional()
  )
});

const defaultNotificationRecipients = [
  "garrett@eclipsesystems.pro",
  "john@eclipsesystems.pro"
];

function notificationRecipients() {
  const configured = process.env.DEMO_NOTIFICATION_EMAILS
    ?.split(",")
    .map((email) => email.trim())
    .filter(Boolean);

  return configured?.length ? configured : defaultNotificationRecipients;
}

async function sendBookingNotification(data: z.infer<typeof demoRequestSchema>, timekeeping: boolean) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  assertContactPermitted(notificationRecipients());
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
      "idempotency-key": crypto.randomUUID()
    },
    body: JSON.stringify({
      from: process.env.DEMO_NOTIFICATION_FROM ?? "Eclipse Systems <info@eclipsesystems.pro>",
      to: notificationRecipients(),
      ...(isPermanentlyExcludedContact(data.email,data.businessName)?{}:{reply_to:data.email}),
      subject: `${timekeeping ? "Eclipse Timekeeping walkthrough" : "Eclipse Systems demo"} request from ${data.name}`,
      text: [
        timekeeping ? "A new Eclipse Timekeeping inquiry was submitted on clockeclipse.com." : "A new demo request was submitted on eclipsesystems.pro.",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Business: ${data.businessName}`,
        `Employee count: ${data.employeeCount ?? "Not provided"}`,
        ...(data.discoverySource ? [`How they found Eclipse (self-reported): ${inquirySourceLabel(data.discoverySource)}`] : []),
        "",
        "Request details:",
        data.needs
      ].join("\n")
    })
  });

  if (!response.ok) {
    console.error("Demo notification email failed", {
      status: response.status,
      body: await response.text()
    });
    throw new Error("Demo notification email failed");
  }

  return true;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = demoRequestSchema.safeParse(body);
  const timekeeping = body?.source === "eclipse-timekeeping/contact";

  if (!parsed.success || (timekeeping && parsed.data.employeeCount === undefined)) {
    return NextResponse.json({ error: "Please complete every field before scheduling a demo." }, { status: 400 });
  }

  // A known excluded business must not enter any delivery or follow-up pipeline,
  // including when its representative supplies a personal email address.
  if (isPermanentlyExcludedContact(parsed.data.email, parsed.data.businessName)) {
    return NextResponse.json({ error: "This request cannot be submitted through this form." }, { status: 409 });
  }

  const webhookUrl = process.env.DEMO_REQUEST_WEBHOOK_URL;

  try {
    const emailSent = await sendBookingNotification(parsed.data, timekeeping);

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source: timekeeping ? "eclipse-timekeeping/contact" : "eclipsesystems.pro/contact",
          submittedAt: new Date().toISOString(),
          ...parsed.data
        })
      });

      if (!response.ok) throw new Error("Demo request webhook failed");
    }

    if (!emailSent && !webhookUrl) {
      return NextResponse.json({ error: "Delivery is unavailable. Please call or email Eclipse directly." }, { status: 503 });
    }
  } catch (error) {
    console.error("Schedule demo delivery failed", error);
    return NextResponse.json({ error: "We could not send the request. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

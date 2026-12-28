"use client";

import { FormEvent, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { canRecoverInquiry, inquiryCopy } from "@/lib/inquiry-recovery";
import { inquirySources, inquirySourceLabels } from "@/lib/inquiry-source";

type Status = "idle" | "submitting" | "success" | "error";

const demoLabels: Record<string, string> = {
  "operations-hub": "Operations Hub",
  "client-portal": "Client Portal",
  "crm-sales-pipeline": "CRM & Sales Pipeline",
  storefront: "Storefront",
};

export function ScheduleDemoForm({
  selectedDemo = "",
  className,
  submitLabel = "Schedule a demo",
  helperText = "We will use this to prepare the right demo, not to drop you into a generic sales sequence.",
}: {
  selectedDemo?: string;
  className?: string;
  submitLabel?: string;
  helperText?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [recovery, setRecovery] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const selectedDemoLabel = demoLabels[selectedDemo] ?? "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setMessage("");
    setRecovery(null);
    setCopyStatus("");
    const copy = inquiryCopy({
      name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""),
      business: String(data.get("businessName") ?? ""), employees: String(data.get("employeeCount") ?? ""),
      needs: String(data.get("needs") ?? ""), demo: selectedDemoLabel,
      discoverySource: String(data.get("discoverySource") ?? ""),
    });

    const controller = new AbortController(),
      timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch("/api/schedule-demo", {
        method: "POST",
        signal: controller.signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          businessName: data.get("businessName"),
          employeeCount: data.get("employeeCount"),
          discoverySource: data.get("discoverySource"),
          needs: selectedDemoLabel
            ? `Demo interest: ${selectedDemoLabel}\n\n${data.get("needs")}`
            : data.get("needs"),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || payload?.ok !== true) {
        setStatus("error");
        if (canRecoverInquiry(response.status, String(data.get("email") ?? ""), String(data.get("businessName") ?? ""))) setRecovery(copy);
        setMessage(
          payload?.error ?? "We could not send the request. Please try again.",
        );
        return;
      }

      form.reset();
      setStatus("success");
      document.dispatchEvent(new Event("eclipse-systems:lead-confirmed"));
      setMessage(
        "Demo request received. We will follow up with the next step.",
      );
    } catch {
      setStatus("error");
      if (canRecoverInquiry(null, String(data.get("email") ?? ""), String(data.get("businessName") ?? ""))) setRecovery(copy);
      setMessage(
        "We could not confirm your request. Check your connection and try again.",
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onInput={() => { if (recovery) { setRecovery(null); setCopyStatus(""); } }}
      className={cn(
        "grid gap-5 rounded-[2rem] border border-[#d8d0c1] bg-[#fbfaf6] p-6 shadow-2xl shadow-[#172219]/10 md:p-8",
        className,
      )}
    >
      {selectedDemoLabel ? (
        <div className="rounded-md border border-border bg-cream px-3 py-2 text-sm font-semibold text-primary">
          Demo selected: {selectedDemoLabel}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Your name
          <input
            name="name"
            maxLength={160}
            required
            autoComplete="name"
            className="h-11 rounded-md border border-border bg-white px-3 font-normal outline-none focus:border-primary"
            placeholder="Jordan Carter"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Email address
          <input
            name="email"
            maxLength={254}
            type="email"
            required
            autoComplete="email"
            className="h-11 rounded-md border border-border bg-white px-3 font-normal outline-none focus:border-primary"
            placeholder="jordan@company.com"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_0.6fr]">
        <label className="grid gap-2 text-sm font-semibold">
          Business name
          <input
            name="businessName"
            maxLength={200}
            required
            autoComplete="organization"
            className="h-11 rounded-md border border-border bg-white px-3 font-normal outline-none focus:border-primary"
            placeholder="Carter Operations Group"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          <span>Employee count <span className="ml-1 text-xs font-normal text-muted-foreground">Optional</span></span>
          <input
            name="employeeCount"
            max={100000}
            type="number"
            min="1"
            className="h-11 rounded-md border border-border bg-white px-3 font-normal outline-none focus:border-primary"
            placeholder="25"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-semibold">
        What are you looking for?
        <textarea
          name="needs"
          maxLength={5000}
          required
          className="min-h-48 rounded-md border border-border bg-white px-3 py-3 font-normal outline-none focus:border-primary"
          placeholder="Tell us what you want the software to handle, what tools you use now, and where the current process breaks."
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold">
        <span>How did you find Eclipse? <span className="ml-1 text-xs font-normal text-muted-foreground">Optional</span></span>
        <select name="discoverySource" defaultValue="" className="h-11 rounded-md border border-border bg-white px-3 font-normal outline-none focus:border-primary">
          <option value="">Choose if you’d like</option>
          {inquirySources.map(source => <option key={source} value={source}>{inquirySourceLabels[source]}</option>)}
        </select>
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-muted-foreground">{helperText}</p>
        <Button
          type="submit"
          className="h-11 bg-primary px-5 text-primary-foreground hover:bg-[#314839]"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending..." : submitLabel}
          {status === "success" ? (
            <Check className="h-4 w-4" />
          ) : null}
        </Button>
      </div>

      {message ? (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`rounded-md px-3 py-2 text-sm ${status === "error" ? "bg-red-50 text-red-700" : "bg-cream text-muted-foreground"}`}
        >
          {message}
        </p>
      ) : null}
      {recovery ? (
        <aside className="grid gap-3 rounded-xl border border-[#cbd8c3] bg-[#eef3e8] p-4" aria-label="Keep your inquiry">
          <h3 className="font-semibold text-[#233d31]">Keep your inquiry.</h3>
          <p className="text-sm leading-6 text-[#52665a]">Delivery hasn’t been confirmed. Copy your details, then send them to the Eclipse team from your email app.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-lg bg-[#233d31] px-4 py-3 text-sm font-semibold text-white" onClick={async () => {
              try { await navigator.clipboard.writeText(recovery); setCopyStatus("Inquiry copied. Paste it into your email."); }
              catch { setCopyStatus("Open your inquiry below, then select and copy the text."); }
            }}>Copy inquiry</button>
            <a href="mailto:info@eclipsesystems.pro" className="rounded-lg border border-[#b4c292] bg-white px-4 py-3 text-sm font-semibold text-[#233d31]">Email Eclipse</a>
          </div>
          <p role="status" className="text-sm text-[#52665a]">{copyStatus}</p>
          <details><summary className="cursor-pointer text-sm font-semibold">View your inquiry</summary><textarea readOnly aria-label="Inquiry to copy" rows={8} value={recovery} className="mt-3 w-full rounded-lg border border-[#cbd8c3] bg-white p-3 text-sm" /></details>
        </aside>
      ) : null}
    </form>
  );
}

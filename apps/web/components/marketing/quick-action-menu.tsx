"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  Mail,
  MessageSquareText,
  Sparkles,
  X
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { canRecoverInquiry, inquiryCopy } from "@/lib/inquiry-recovery";
import { InstagramMark, LinkedInMark } from "@/components/marketing/social-icons";

type View = "menu" | "schedule" | "faqs" | "contact";
type Status = "idle" | "submitting" | "success" | "error";

const faqs = [
  {
    question: "What does Eclipse build?",
    answer: "Custom portals, operations hubs, CRM workflows, storefronts, dashboards, automations, integrations, and the systems between them."
  },
  {
    question: "How does a project begin?",
    answer: "We start with discovery alongside you and your key people, then define fit, priorities, scope, and a practical build path."
  },
  {
    question: "Do you support the software after launch?",
    answer: "Yes. Training, rollout support, workflow help, maintenance, and updates can all continue after implementation."
  },
  {
    question: "Can you improve a system we already use?",
    answer: "Often, yes. We can review your current stack and recommend whether to integrate, customize, replace, or build around it."
  }
] as const;

const viewCopy: Record<View, { title: string; subtitle: string }> = {
  menu: { title: "How can we help?", subtitle: "Choose a next step." },
  schedule: { title: "Request a demo", subtitle: "Suggest a time. We’ll confirm availability." },
  faqs: { title: "Quick answers", subtitle: "The things people ask first." },
  contact: { title: "Contact Eclipse", subtitle: "Reach the right place." }
};

const timeOptions = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

function dateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function getCalendarDays(month: Date) {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();

  return Array.from({ length: 42 }, (_, index) => {
    const day = index - firstDay + 1;
    return day > 0 && day <= daysInMonth ? new Date(month.getFullYear(), month.getMonth(), day) : null;
  });
}

export function QuickActionMenu() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("menu");
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [timeZone, setTimeZone] = useState("");
  const [recovery, setRecovery] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => { setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone); }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const calendarDays = getCalendarDays(visibleMonth);
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoBack = visibleMonth > currentMonth;

  function closeMenu() {
    setOpen(false);
    setView("menu");
    setStatus("idle");
    setMessage("");
    setRecovery(null);
    setCopyStatus("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    if (!selectedDate) {
      setStatus("error");
      setMessage("Choose a date for your demo.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    setRecovery(null);
    setCopyStatus("");
    const company = String(data.get("company") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const needs = `Preferred demo time: ${selectedDate} at ${String(data.get("time"))} (${zone}). Availability not confirmed.`;
    const copy = inquiryCopy({ name: String(data.get("name") ?? ""), email,
      business: company || "Not provided", employees: "", needs });
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch("/api/schedule-demo", {
        method: "POST", signal: controller.signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email,
          businessName: company || "Not provided", needs })
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || payload?.ok !== true) {
        setStatus("error");
        if (canRecoverInquiry(response.status, email, company)) setRecovery(copy);
        setMessage(payload?.error ?? "We could not confirm your request. Please try again.");
        return;
      }
      setStatus("success");
      document.dispatchEvent(new Event("eclipse-systems:lead-confirmed"));
      setMessage("Request received. We will follow up to confirm availability.");
    } catch {
      setStatus("error");
      if (canRecoverInquiry(null, email, company)) setRecovery(copy);
      setMessage("We could not confirm your request. Check your connection and try again.");
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3">
      {open ? (
        <div className="w-[min(calc(100vw-2.5rem),24rem)] rounded-[1.25rem] border border-[#d8d0c1] bg-[#fbfaf6] p-3 text-[#172219] max-h-[calc(100dvh-7rem)] overflow-y-auto shadow-2xl shadow-black/20">
          <div className="flex items-center justify-between gap-3 border-b border-[#d8d0c1] px-2 pb-3">
            <div className="flex items-center gap-3">
              {view !== "menu" ? (
                <button
                  type="button"
                  aria-label="Back to quick actions"
                  onClick={() => {
                    setView("menu");
                    setStatus("idle");
                    setMessage("");
                    setRecovery(null); setCopyStatus("");
                  }}
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#314839] text-[#f9e8d2] transition hover:bg-[#172219]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#314839]">
                  <Image src="/brand/logomark-white.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                </span>
              )}
              <div>
                <p className="text-sm font-bold">{viewCopy[view].title}</p>
                <p className="text-xs font-semibold text-[#314839]/62">{viewCopy[view].subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close quick actions"
              onClick={closeMenu}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#d8d0c1] text-[#314839] transition hover:bg-[#eef1e5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {view === "menu" ? (
            <div className="mt-3 grid gap-2">
              <button
                type="button"
                onClick={() => setView("schedule")}
                className="group grid grid-cols-[2.5rem_1fr] gap-3 rounded-[1rem] p-3 text-left transition hover:bg-[#eef1e5]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#b4c292] text-[#172219] transition group-hover:bg-[#314839] group-hover:text-[#f9e8d2]">
                  <MessageSquareText className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">Request a demo</span>
                  <span className="mt-1 block text-xs font-semibold leading-5 text-[#314839]/64">Suggest a time; we’ll confirm availability.</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setView("faqs")}
                className="group grid grid-cols-[2.5rem_1fr] gap-3 rounded-[1rem] p-3 text-left transition hover:bg-[#eef1e5]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#b4c292] text-[#172219] transition group-hover:bg-[#314839] group-hover:text-[#f9e8d2]">
                  <HelpCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">FAQs</span>
                  <span className="mt-1 block text-xs font-semibold leading-5 text-[#314839]/64">Get quick answers right here.</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setView("contact")}
                className="group grid grid-cols-[2.5rem_1fr] gap-3 rounded-[1rem] p-3 text-left transition hover:bg-[#eef1e5]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#b4c292] text-[#172219] transition group-hover:bg-[#314839] group-hover:text-[#f9e8d2]">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">Contact info</span>
                  <span className="mt-1 block text-xs font-semibold leading-5 text-[#314839]/64">Email and social links in one place.</span>
                </span>
              </button>

              <Link
                href="/demos"
                onClick={closeMenu}
                className="mt-1 flex items-center justify-between gap-4 rounded-[1rem] bg-[#314839] p-4 text-[#f9e8d2] transition hover:bg-[#172219]"
              >
                <span>
                  <span className="flex items-center gap-2 text-xs font-bold uppercase text-[#b4c292]">
                    <Sparkles className="h-3.5 w-3.5" /> Featured
                  </span>
                  <span className="mt-2 block text-sm font-bold">See our systems in motion.</span>
                  <span className="mt-1 block text-xs leading-5 text-white/65">Explore the live demo experience.</span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          ) : view === "faqs" ? (
            <div className="grid max-h-[min(31rem,65vh)] gap-2 overflow-y-auto py-3 pr-1">
              {faqs.map((faq) => (
                <details key={faq.question} className="group rounded-[1rem] border border-[#d8d0c1] bg-white px-4 py-3 open:bg-[#eef1e5]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold">
                    {faq.question}
                    <ChevronRight className="h-4 w-4 shrink-0 transition group-open:rotate-90" />
                  </summary>
                  <p className="pt-3 text-xs font-semibold leading-5 text-[#314839]/70">{faq.answer}</p>
                </details>
              ))}
              <Link href="/help-center" onClick={closeMenu} className="mt-1 flex items-center justify-center gap-2 rounded-full border border-[#314839]/20 px-4 py-2.5 text-xs font-bold text-[#314839] hover:bg-[#eef1e5]">
                Visit the full help center <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : view === "contact" ? (
            <div className="grid gap-3 py-3">
              <a href="mailto:info@eclipsesystems.pro" className="rounded-[1rem] bg-[#314839] p-4 text-[#f9e8d2] transition hover:bg-[#172219]">
                <span className="flex items-center gap-2 text-xs font-bold uppercase text-[#b4c292]"><Mail className="h-4 w-4" /> Email us</span>
                <span className="mt-3 block text-sm font-bold">info@eclipsesystems.pro</span>
                <span className="mt-1 block text-xs leading-5 text-white/65">Questions, project ideas, and support requests are all welcome.</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a href="https://www.linkedin.com/in/eclipse-systems-2842a3410/" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-[1rem] border border-[#d8d0c1] bg-white p-4 text-sm font-bold transition hover:bg-[#eef1e5]">
                  <span className="flex items-center gap-2"><LinkedInMark className="h-4 w-4" /> LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#314839]/50" />
                </a>
                <a href="https://www.instagram.com/get.eclipse/" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-[1rem] border border-[#d8d0c1] bg-white p-4 text-sm font-bold transition hover:bg-[#eef1e5]">
                  <span className="flex items-center gap-2"><InstagramMark className="h-4 w-4" /> Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#314839]/50" />
                </a>
              </div>
              <button type="button" onClick={() => setView("schedule")} className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#b4c292] text-sm font-bold text-[#172219] transition hover:bg-[#c5d2a4]">
                <CalendarDays className="h-4 w-4" /> Request a demo
              </button>
            </div>
          ) : status === "success" ? (
            <div className="grid min-h-80 place-items-center px-5 py-10 text-center">
              <div>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#b4c292] text-[#172219]">
                  <Check className="h-7 w-7" />
                </span>
                <p className="mt-5 text-lg font-bold">Demo requested.</p>
                <p className="mt-2 text-sm leading-6 text-[#314839]/70">{message}</p>
                <button type="button" onClick={closeMenu} className="mt-5 rounded-full bg-[#314839] px-5 py-2.5 text-sm font-bold text-[#f9e8d2]">
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} onInput={() => { setRecovery(null); setCopyStatus(""); }} className="pt-3">
              <div className="rounded-[1rem] bg-[#eef1e5] p-3">
                <div className="flex items-center justify-between px-1">
                  <button
                    type="button"
                    aria-label="Previous month"
                    disabled={!canGoBack}
                    onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1))}
                    className="grid h-8 w-8 place-items-center rounded-full transition hover:bg-white disabled:opacity-25"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <p className="text-sm font-bold">
                    {visibleMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </p>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1))}
                    className="grid h-8 w-8 place-items-center rounded-full transition hover:bg-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-7 text-center text-[10px] font-bold uppercase text-[#314839]/48">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => <span key={day + index}>{day}</span>)}
                </div>
                <div className="mt-1 grid grid-cols-7 gap-0.5">
                  {calendarDays.map((day, index) => {
                    if (!day) return <span key={"empty-" + index} className="h-8" />;
                    const key = dateKey(day);
                    const disabled = day < today;
                    const selected = selectedDate === key;

                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={disabled}
                        aria-pressed={selected}
                        aria-label={day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                        onClick={() => { setSelectedDate(key); setRecovery(null); setCopyStatus(""); }}
                        className={selected
                          ? "grid h-8 place-items-center rounded-full bg-[#314839] text-xs font-bold text-[#f9e8d2]"
                          : "grid h-8 place-items-center rounded-full text-xs font-bold transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-25"}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-[#314839]">{timeZone ? `Times are in ${timeZone}. ` : ""}These are suggested times, not live calendar availability.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <input name="name" aria-label="Your name" maxLength={160} required autoComplete="name" placeholder="Your name" className="h-10 rounded-lg border border-[#d8d0c1] bg-white px-3 text-sm outline-none focus:border-[#314839]" />
                <input name="email" aria-label="Email" maxLength={254} type="email" required autoComplete="email" placeholder="Email" className="h-10 rounded-lg border border-[#d8d0c1] bg-white px-3 text-sm outline-none focus:border-[#314839]" />
                <input name="company" aria-label="Company (optional)" maxLength={200} autoComplete="organization" placeholder="Company (optional)" className="h-10 rounded-lg border border-[#d8d0c1] bg-white px-3 text-sm outline-none focus:border-[#314839]" />
                <select name="time" aria-label="Preferred time" className="h-10 rounded-lg border border-[#d8d0c1] bg-white px-3 text-sm outline-none focus:border-[#314839]">
                  {timeOptions.map((time) => <option key={time}>{time}</option>)}
                </select>
              </div>

              {message ? <p role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{message}</p> : null}

              {recovery ? <aside aria-label="Keep your demo request" className="mt-3 grid gap-2 rounded-lg border border-[#b4c292] bg-[#eef1e5] p-3 text-xs leading-5">
                <p>Delivery hasn’t been confirmed. Keep a copy of your request.</p>
                <button type="button" className="rounded-lg bg-[#314839] px-3 py-2 font-bold text-white" onClick={async () => {
                  try { await navigator.clipboard.writeText(recovery); setCopyStatus("Request copied. Paste it into your email."); }
                  catch { setCopyStatus("Open your request below to select and copy it."); }
                }}>Copy request</button>
                <a href="mailto:info@eclipsesystems.pro" className="rounded-lg border border-[#b4c292] bg-white px-3 py-2 text-center font-bold">Email Eclipse</a>
                <p role="status">{copyStatus}</p>
                <details><summary className="cursor-pointer font-bold">View your request</summary><textarea readOnly aria-label="Demo request to copy" rows={6} value={recovery} className="mt-2 w-full rounded-lg border bg-white p-2" /></details>
              </aside> : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#314839] text-sm font-bold text-[#f9e8d2] transition hover:bg-[#172219] disabled:opacity-60"
              >
                <CalendarDays className="h-4 w-4" />
                {status === "submitting" ? "Sending..." : "Request this time"}
              </button>
            </form>
          )}
        </div>
      ) : null}

      <button
        type="button"
        aria-label={open ? "Close quick actions" : "Open quick actions"}
        aria-expanded={open}
        onClick={() => (open ? closeMenu() : setOpen(true))}
        className="grid h-14 w-14 place-items-center rounded-full border-2 border-white/80 bg-[#f9e8d2] shadow-[0_10px_32px_rgba(180,194,146,.48),0_3px_10px_rgba(0,0,0,.28)] transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:shadow-[0_14px_38px_rgba(180,194,146,.62),0_4px_12px_rgba(0,0,0,.3)]"
      >
        <Image src="/brand/logomark-olive.png" alt="" width={34} height={34} className="h-8 w-8 object-contain" />
      </button>
    </div>
  );
}

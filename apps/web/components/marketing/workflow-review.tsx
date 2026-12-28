"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { buildWorkflowBrief, emptyReview, handoffGaps, handoffMethods, reviewError, workflowChoices, type ReviewAnswers, type ReviewError } from "@/lib/workflow-review";
import s from "./workflow-review.module.css";

export function WorkflowReview() {
  const [answers, setAnswers] = useState<ReviewAnswers>({ ...emptyReview });
  const [step, setStep] = useState<0 | 1 | 2>(0), [furthest, setFurthest] = useState(0);
  const [error, setError] = useState<ReviewError | null>(null), [copyStatus, setCopyStatus] = useState("");
  const form = useRef<HTMLFormElement>(null), heading = useRef<HTMLHeadingElement>(null), estimate = useRef<HTMLDetailsElement>(null), moved = useRef(false);
  const brief = step === 2 ? buildWorkflowBrief(answers) : null;
  useEffect(() => { if (moved.current) heading.current?.focus({ preventScroll: true }); }, [step]);
  function update(field: keyof ReviewAnswers, value: string) {
    setAnswers(previous => ({ ...previous, [field]: value })); setError(null); setCopyStatus("");
    if (furthest === 2) setFurthest(1);
  }
  function go(next: 0 | 1 | 2) {
    setError(null); moved.current = true; setStep(next);
    document.getElementById("workflow-review")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }
  function advance() {
    const problem = reviewError(answers, step === 0 ? 0 : 1);
    if (problem) {
      setError(problem);
      if ((problem.field === "repeats" || problem.field === "minutes") && estimate.current) estimate.current.open = true;
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${problem.field}"]`)?.focus());
      return;
    }
    const next = step === 0 ? 1 : 2;
    setFurthest(next); go(next);
  }
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (step < 2) advance(); }
  async function copy() {
    if (!brief?.ok) return;
    try { await navigator.clipboard.writeText(brief.text); setCopyStatus("Brief copied. Paste it into your notes or an inquiry if you choose."); }
    catch { setCopyStatus("Copy is unavailable here. Select the brief text, or use Print brief to save it."); }
  }
  function invalid(field: keyof ReviewAnswers) { return error?.field === field ? { "aria-invalid": true as const, "aria-describedby": "workflow-error" } : {}; }
  return <main className={s.page}>
    <section className={s.intro}>
      <div><p className={s.eyebrow}>A clearer handoff</p><h1>The work is done.<br />What happens next?</h1><p className={s.lede}>Find the task your team keeps chasing. Leave with a short brief for making that handoff clearer.</p><a className={s.primary} href="#workflow-review">Find your starting point</a><p className={s.quiet}>No sign-up. No answers are submitted here.</p></div>
      <div className={s.preview} aria-label="Illustrative completed-job review">
        <div className={s.previewTop}><span className={s.symbol} aria-hidden="true">e</span><span>Completed jobs</span><span className={s.sample}>Example data</span></div>
        <div className={s.previewTitle}><div><p>Office review</p><h2>Ready for the next step.</h2></div><span>3</span></div>
        {[["Service visit", "Notes and parts recorded", "Ready"], ["Maintenance visit", "Completion note needed", "Review"], ["Equipment install", "Office approval needed", "Review"]].map(([title, detail, state]) => <div className={s.job} key={title}><span className={s.dot} aria-hidden="true">{state === "Ready" ? "✓" : "·"}</span><div><strong>{title}</strong><small>{detail}</small></div><span className={s.status}>{state}</span></div>)}
        <p className={s.caption}>One owner. A visible next step. Fewer loose ends.</p>
      </div>
    </section>
    <section id="workflow-review" className={s.review} aria-labelledby="review-title">
      <div className={s.reviewHeading}><div><p className={s.eyebrow}>Start with one task</p><h2 id="review-title">Where does work get held up?</h2></div><p>Choose the handoff. Describe the current process. Review your brief.</p></div>
      <div className={s.shell}>
        <nav className={s.steps} aria-label="Review progress"><ol>{["The handoff", "The work", "Your brief"].map((label, index) => <li key={label}><button type="button" disabled={index > furthest} aria-current={step === index ? "step" : undefined} onClick={() => go(index as 0 | 1 | 2)}><span>{index + 1}</span>{label}</button></li>)}</ol><p>No personal or employee information needed.</p></nav>
        <form ref={form} className={s.form} onSubmit={submit} noValidate>
          <p className={s.stepLabel}>Step {step + 1} of 3</p><h3 ref={heading} tabIndex={-1}>{["Pick a place to start.", "How does it work today?", "Your next conversation, made clearer."][step]}</h3>
          {step === 0 && <><fieldset className={s.choices}><legend>Which task do you want to review?</legend>{Object.entries(workflowChoices).map(([value, choice]) => <label key={value}><input type="radio" name="workflow" value={value} checked={answers.workflow === value} onChange={event => update("workflow", event.target.value)} required {...invalid("workflow")} /><span><strong>{choice.label}</strong><small>{choice.detail}</small></span></label>)}</fieldset><div className={s.actions}><button className={s.primary} type="submit">Describe the work</button><span>About two minutes</span></div></>}
          {step === 1 && <><div className={s.field}><label htmlFor="handoff-method">How does the next person hear about it?</label><select id="handoff-method" name="method" value={answers.method} onChange={e => update("method", e.target.value)} required {...invalid("method")}><option value="">Choose the current handoff</option>{Object.entries(handoffMethods).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div><div className={s.field}><label htmlFor="handoff-gap">What needs the most attention?</label><select id="handoff-gap" name="gap" value={answers.gap} onChange={e => update("gap", e.target.value)} required {...invalid("gap")}><option value="">Choose the main issue</option>{Object.entries(handoffGaps).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
          <details ref={estimate} className={s.estimate}><summary>Add a time estimate <span>Optional</span></summary><p>Estimate the time currently spent chasing or re-entering information. This is a planning estimate, not promised savings.</p><div className={s.paired}><div className={s.field}><label htmlFor="handoff-repeats">Times each week</label><input id="handoff-repeats" name="repeats" type="number" min="0" max="10000" step="1" inputMode="numeric" placeholder="For example, 10" value={answers.repeats} onChange={e => update("repeats", e.target.value)} {...invalid("repeats")} /></div><div className={s.field}><label htmlFor="handoff-minutes">Minutes each time</label><input id="handoff-minutes" name="minutes" type="number" min="0" max="480" step="0.5" inputMode="decimal" placeholder="For example, 5" value={answers.minutes} onChange={e => update("minutes", e.target.value)} {...invalid("minutes")} /></div></div></details><div className={s.actions}><button className={s.primary} type="submit">Build my brief</button><button className={s.secondary} type="button" onClick={() => go(0)}>Back</button></div></>}
          {brief?.ok && <><article className={s.brief} aria-label="Your workflow brief"><div className={s.briefHead}><span>eclipse</span><span>Workflow brief</span></div><h4>{brief.title}</h4><dl><div><dt>Current handoff</dt><dd>{brief.method}</dd></div><div><dt>Focus for review</dt><dd>{brief.gap}</dd></div></dl><div className={s.recommendation}><h5>Start here</h5><p>{brief.next}</p></div>{brief.estimate && <p className={s.briefEstimate}>{brief.estimate}</p>}<div className={s.discussion}><h5>A useful question for the team</h5><p>{brief.question}</p></div><p className={s.limit}>{brief.limit}</p></article><div className={s.actions}><a className={s.primary} href={brief.href}>{brief.action}</a><button className={s.secondary} type="button" onClick={copy}>Copy brief</button><button className={s.secondary} type="button" onClick={() => window.print()}>Print brief</button></div><p className={s.actionNote}>The contact link opens Eclipse’s existing form for the selected service. Your brief and time estimate are not submitted. Paste the brief yourself if you choose.</p><p role="status" className={s.copyStatus}>{copyStatus}</p><button className={s.edit} type="button" onClick={() => go(1)}>Edit my answers</button></>}
          {error && <p id="workflow-error" role="alert" className={s.error}>{error.message}</p>}
        </form>
      </div>
    </section>
    <section className={s.fit}><h2>Use what already works.</h2><p>Sometimes a clearer checklist is enough. Sometimes the next step is ClockEclipse, an existing Eclipse package, or a focused custom workflow. Start with the problem and make the fit clear.</p></section>
    <noscript><p>This review needs JavaScript to build your brief. You can also <a href="/contact">tell the Eclipse team about your workflow</a>.</p></noscript>
  </main>;
}

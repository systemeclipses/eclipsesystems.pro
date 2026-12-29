import Image from "next/image";
import styles from "./timekeeping-promotion.module.css";

const sampleDays = ["Mon, Dec 21", "Tue, Dec 22", "Wed, Dec 23", "Thu, Dec 24"];

/** Product discovery stays on ClockEclipse; the preview is explicitly fictional. */
export function TimekeepingPromotion({ local = false }: { local?: boolean }) {
  const destination = local
    ? "https://clockeclipse.com/alabama/birmingham-timekeeping-software?utm_source=eclipsesystems&utm_medium=referral&utm_campaign=birmingham-timekeeping"
    : "https://clockeclipse.com/?utm_source=eclipsesystems&utm_medium=referral&utm_campaign=systems-product";

  return (
    <section id="timekeeping" className={styles.section} aria-labelledby="timekeeping-promotion-title">
      <div className={styles.copy}>
        <div className={styles.brand}>
          <span className={styles.mark}>
            <Image src="/brand/logomark-olive.png" alt="" width={30} height={30} />
          </span>
          <div><strong>ClockEclipse</strong><span>Timekeeping by Eclipse Systems</span></div>
        </div>
        <h2 id="timekeeping-promotion-title">From clock-in<br />to payroll review.</h2>
        <p className={styles.description}>
          {local
            ? "Online timekeeping for Birmingham and Central Alabama. Hours, schedules and time off, together before payroll."
            : "Keep hours, schedules and time off together, so your team can review the work before it reaches payroll."}
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href={destination}>Explore ClockEclipse</a>
          <a className={styles.secondary} href="https://clockeclipse.com/pay-period-walkthrough?utm_source=eclipsesystems&utm_medium=referral&utm_campaign=systems-product&utm_content=timekeeping-preview">Try the example</a>
        </div>
        <p className={styles.terms}>From $4 per employee / month. 30-day trial; payment method required at activation.</p>
      </div>

      <figure className={styles.preview} aria-label="Illustrative timecard preview with fictional data">
        <div className={styles.previewHeader}><h3>Pay period review</h3><span>Sample data</span></div>
        <p className={styles.person}>Morgan Sample<span>December 16–31, 2026</span></p>
        <dl className={styles.totals}>
          <div><dt>Worked hours</dt><dd>30.00<span>hours</span></dd></div>
          <div><dt>Estimated gross</dt><dd>$600.00</dd></div>
        </dl>
        <div className={styles.days} aria-label="Four sample workdays">
          {sampleDays.map(day => <div key={day}><span>{day}</span><strong>7h 30m</strong></div>)}
        </div>
        <figcaption>Fictional example at $20/hour, before deductions. Unpaid breaks are excluded.</figcaption>
      </figure>
    </section>
  );
}

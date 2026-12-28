export const additionalBlogPosts = [
{
  "slug": "storefront-outfit-to-bag",
  "title": "From the look to the bag.",
  "category": "Build notes",
  "description": "Inside Eclipse’s own storefront demo: a moving outfit carousel, clear size choices and a bag that keeps the selected pieces together.",
  "image": "/media/build-notes/outfit-carousel-dec28.png",
  "imageAlt": "Actual Eclipse storefront demo screenshot showing men’s, women’s and children’s looks in one carousel, a search field and an empty bag.",
  "date": "Dec 28, 2026",
  "publishedAt": "2026-12-28",
  "readTime": "3 min read",
  "sections": [
    {
      "heading": "Our demonstration, not a client result",
      "paragraphs": [
        "We built this storefront to make a shopping flow tangible: browse a complete look, choose sizes, add its pieces and review the bag. The home carousel combines men’s, women’s and children’s outfits. Collection pages keep the same motion while changing the outfits and colors.",
        "This is Eclipse’s own demonstration with an illustrative catalog and demo checkout. It is not a commissioned client project. Retail brands in the sample catalog do not represent client or partner relationships, and the demo collects no real payment."
      ]
    },
    {
      "heading": "Make the piece match the look",
      "paragraphs": [
        "A moving carousel is only useful if the shopper understands what can be selected. Each featured garment needs a clear name, an appropriate image and a size choice that belong to the same piece. The collection link also needs to follow the kind of outfit currently in view.",
        "We checked the demo’s garment crops against the model photographs, including the shoes, then followed the selected pieces into the bag. A real catalog still needs the seller’s own product images, variant records and stock information."
      ]
    },
    {
      "heading": "Ask for the size before adding it",
      "paragraphs": [
        "For garments with size options, the flow asks for a selection before adding the piece. In one checked example, a sweater and jeans selected in M and sneakers selected in EU 43 reached the bag with those choices retained. The temporary sample items were removed afterward; no order or payment was created.",
        "The bag should make the next decision clear: which pieces are present, which sizes were selected and what the displayed total means. A one-size item does not need a redundant size label. These small choices belong to the same journey as the carousel, rather than being treated as an unrelated checkout screen."
      ]
    },
    {
      "heading": "Scope the real order process separately",
      "paragraphs": [
        "For a real shop, start with its actual catalog, variants, stock source and fulfillment owner. Decide how unavailable sizes, quantity changes and returns should work. Confirm payment, tax, shipping and any receiving-system requirements before committing to implementation. The demo does not establish those live connections.",
        "The smallest useful answer may be configuring an existing commerce platform. If a distinct workflow remains, use the example to agree the screens, records, exceptions and acceptance checks before reviewing scope and price. The point is to make a buyer’s choices clearer, then build only what the business needs."
      ]
    }
  ]
},
  {
  "slug": "scope-custom-software-project",
  "title": "How to scope a custom business software project",
  "category": "Custom software",
  "description": "Plan a complete workflow, its records, permissions, integrations, migration and acceptance checks before commissioning custom business software.",
  "image": "/media/generated/features-carousel/client-portal.jpg",
  "imageAlt": "Illustrative client portal interface used to discuss a business workflow",
  "date": "Nov 15, 2026",
  "publishedAt": "2026-11-15",
  "readTime": "3 min read",

  "sections": [
    {
      "heading": "Choose a complete task, not a list of screens",
      "paragraphs": [
        "A useful software brief begins with a task that moves through the business: a customer requests work, someone reviews it, an owner delivers it and the customer receives an update. Name the people involved and the record that carries the work between them. Then describe where the process currently slows down. A request for a dashboard is much easier to scope when the team can explain which decision that dashboard should support.",
        "For example, a service company might want a portal for recurring client requests. The first version could collect a request, route it to an assigned reviewer and show the client its approved status. Chat, a mobile app and additional reporting may be valuable later, but they should not obscure the first complete path through the work. This is an illustrative planning example, not a customer case study."
      ]
    },
    {
      "heading": "Agree on the records and who owns them",
      "paragraphs": [
        "List the records the task depends on: customers, projects, requests, documents, invoices or another business-specific item. Identify where each record lives today and who may create or change it. Shared identifiers matter when information crosses systems. A customer name by itself may not be enough to match an existing accounting record reliably.",
        "Separate visibility from authority. A client may be allowed to see a project status without seeing internal notes. A manager may review requests for one team without accessing every department. Write down an ordinary case and an access-denied case for each role so the prototype can be checked against the intended boundary."
      ]
    },
    {
      "heading": "Include the unsuccessful handoff",
      "paragraphs": [
        "An integration brief should explain more than what happens when a request succeeds. Describe a missing identifier, an unavailable service, a rejected update and a request that gets retried. Decide how the user sees the problem, who resolves it and how the team checks that the same work was not processed twice. Available interfaces and the receiving system’s requirements must be verified during discovery.",
        "Use the same discipline for internal approvals. If the reviewer is unavailable, a request is sent back or responsibility changes, the next owner and current status should remain clear. Those paths often determine whether the software reduces administrative work or simply moves the confusion to a new screen."
      ]
    },
    {
      "heading": "Plan the move from current records",
      "paragraphs": [
        "Bring a redacted or synthetic sample of the information the new workflow needs. Review required fields, duplicates, identifiers and the point at which an old record becomes part of the new system. Assign someone from the business to approve the import results. A successful file upload does not establish that the resulting records are complete or correctly matched.",
        "Agree on how historical information remains available and whether the first launch includes one team, one location or a wider rollout. Training, support, hosting responsibilities and record retention belong in the plan. They are practical delivery requirements, even when the first conversation concentrates on the interface."
      ]
    },
    {
      "heading": "Define what completion will look like",
      "paragraphs": [
        "Write a short acceptance scenario for the first task. Include the starting record, the permitted user, the action, the saved result and what the next person should see. Add the exception cases and identify who will sign off. This gives the prototype review a purpose beyond deciding whether a screen looks attractive.",
        "A scoped quote should distinguish reusable foundations, project-specific changes, integrations, migration and ongoing responsibilities. Keep a separate list of later ideas rather than treating every new suggestion as part of the original commitment. Eclipse Systems can use discovery to discuss that build path. For employee timekeeping as an existing product, explore ClockEclipse and its own published plans instead."
      ]
    }
  ]
},
  {
    slug: "client-portal-small-business",
    title: "What a client portal should do for a small business",
    category: "Client experience",
    description: "A practical client portal gives customers one dependable place for requests, files, invoices, and project updates.",
    image: "/media/generated/features-carousel/client-portal.jpg",
    imageAlt: "A polished client portal showing project information and customer actions",
    date: "Sep 23, 2026",
    publishedAt: "2026-09-23",
    readTime: "6 min read",

    sections: [
      { heading: "Start with the questions clients already ask", paragraphs: ["The best portal is not a collection of every feature a business could offer. It is a clear answer to the recurring questions customers send by email: What is happening, what do you need from me, and what do I owe?", "Put project status, open requests, shared files, and billing details in one predictable place. When the portal reflects the real workflow, customers can find an answer without waiting for a team member to reconstruct it."] },
      { heading: "Make the next action unmistakable", paragraphs: ["A customer should not have to study a dashboard to understand what comes next. Highlight the one or two actions that move the relationship forward, such as approving a proposal, uploading a document, or paying an invoice.", "Use plain labels, visible due dates, and a confirmation after each action. Small design choices reduce follow-up messages and give both sides confidence that the handoff is complete."] },
      { heading: "Connect the portal to the work behind it", paragraphs: ["A portal becomes another source of confusion when staff must copy every update into it manually. Client-facing status should come from the same records the team uses to manage delivery, billing, and support.", "That connection keeps information current and makes the portal useful after launch. The goal is not simply a nicer screen; it is a calmer relationship supported by a shared version of the truth."] }
    ]
  },
  {
    slug: "crm-pipeline-stages-small-team",
    title: "How to build CRM pipeline stages your team will actually use",
    category: "CRM",
    description: "Define sales stages around observable customer commitments so forecasts stay useful and follow-ups stay clear.",
    image: "/media/generated/features-carousel/crm-sales-pipeline.jpg",
    imageAlt: "A visual CRM sales pipeline organized into clear customer stages",
    date: "Sep 16, 2026",
    publishedAt: "2026-09-16",
    readTime: "7 min read",

    sections: [
      { heading: "A stage should describe evidence", paragraphs: ["Labels such as warm, promising, or almost ready feel intuitive but mean something different to every seller. A reliable pipeline stage is based on something that actually happened: a discovery call was completed, a decision maker was identified, or a proposal was sent.", "Observable milestones make the pipeline easier to update and much easier to review. The team can discuss what is missing instead of debating how optimistic a deal feels."] },
      { heading: "Keep the path shorter than the sales process", paragraphs: ["A pipeline does not need a separate stage for every email, meeting, and internal task. Too many stages create maintenance work without improving the forecast.", "Choose the few transitions that materially change the likelihood, value, or ownership of an opportunity. Tasks and notes can capture the smaller steps while the pipeline remains readable at a glance."] },
      { heading: "Give stalled deals a deliberate outcome", paragraphs: ["Opportunities should not remain open forever because closing them feels too final. Set a reasonable inactivity rule and create clear outcomes for lost, paused, and disqualified work.", "A clean pipeline protects follow-up time and makes reporting more honest. It also creates a useful record of why customers did not move forward, which can guide future offers and messaging."] }
    ]
  },
  {
    slug: "reduce-no-shows-service-business",
    title: "A simple scheduling workflow that reduces no-shows",
    category: "Scheduling",
    description: "Clear confirmations, useful reminders, and an easy rescheduling path help service businesses protect booked time.",
    image: "/media/stock/cafe-workers-tablet.jpg",
    imageAlt: "A service team reviewing the day’s schedule together on a tablet",
    date: "Sep 09, 2026",
    publishedAt: "2026-09-09",
    readTime: "5 min read",

    sections: [
      { heading: "Confirm the details while attention is high", paragraphs: ["The moment a customer books is the best time to confirm the date, time, location, expected duration, and any preparation required. A vague confirmation forces the customer to search for details later and creates avoidable uncertainty.", "Send the confirmation through the channel the customer selected and keep the important information in the message itself. A link can provide more detail, but it should not hide the basics."] },
      { heading: "Use reminders to remove friction", paragraphs: ["A useful reminder does more than announce that an appointment exists. It tells the customer what to expect and gives them a direct way to confirm, ask a question, or choose another time.", "Time the reminder around the business’s ability to refill the opening. For many teams, an earlier reminder creates more value than several last-minute nudges."] },
      { heading: "Make rescheduling easier than disappearing", paragraphs: ["Customers sometimes avoid calling because changing an appointment feels inconvenient. A clear self-service option can turn a no-show into a rescheduled visit before the slot is lost.", "Track confirmations, changes, and cancellations in the same schedule the team sees. That shared record helps staff respond consistently and reveals patterns that may require a different booking policy."] }
    ]
  },
  {
    slug: "job-costing-labor-hours",
    title: "Job costing starts with better labor-hour data",
    category: "Construction",
    description: "Accurate labor allocation helps contractors understand project margins before the final invoice reveals a problem.",
    image: "/media/generated/heroes/industries.jpg",
    imageAlt: "A field operations team coordinating construction work and project records",
    date: "Sep 02, 2026",
    publishedAt: "2026-09-02",
    readTime: "6 min read",

    sections: [
      { heading: "Payroll hours and job hours answer different questions", paragraphs: ["Payroll needs to know how long a person worked. Job costing also needs to know where that time went. If the project, phase, or cost code is missing, total hours may be correct while the margin picture remains incomplete.", "Capture those details close to the work. A short, consistent list of codes is more likely to produce useful data than a complicated structure crews cannot confidently apply in the field."] },
      { heading: "Review changes before they become history", paragraphs: ["Unexpected labor is often a signal: site access was delayed, rework was required, or the scope changed without a formal update. A weekly review gives project leaders a chance to connect hours with what actually happened.", "The purpose is not to challenge every entry. Focus attention on unusual totals, unassigned hours, and phases that are moving faster than the estimate anticipated."] },
      { heading: "Turn labor data into an earlier decision", paragraphs: ["Good job costing should help a team act while the project is still underway. Compare estimated and actual labor by phase, document the reason for meaningful variance, and update the forecast when the plan has changed.", "Over time, the same records improve future estimates. The business learns which kinds of work consistently take longer and where better scoping, scheduling, or training can protect margin."] }
    ]
  },
  {
    slug: "invoice-approval-workflow",
    title: "Build an invoice approval workflow without the bottleneck",
    category: "Billing",
    description: "Route only meaningful billing exceptions to the right reviewer and keep routine invoices moving toward customers.",
    image: "/media/generated/heroes/billing-legal.jpg",
    imageAlt: "A billing specialist reviewing invoice details and approval status",
    date: "Aug 26, 2026",
    publishedAt: "2026-08-26",
    readTime: "6 min read",

    sections: [
      { heading: "Decide what approval is protecting", paragraphs: ["An approval step should reduce a specific risk, such as sending an incorrect rate, billing outside the agreed scope, or presenting unclear work to a customer. When every invoice receives the same review regardless of risk, the queue grows without necessarily improving quality.", "Write down the conditions that truly need attention. Value thresholds, discounts, new billing arrangements, and manual adjustments are stronger signals than a blanket requirement to inspect everything."] },
      { heading: "Send exceptions to an owner", paragraphs: ["A shared approval inbox hides responsibility. Route each exception to the person who can resolve it and show exactly why the invoice stopped.", "The reviewer should be able to approve, return, or correct the item without starting a separate email thread. Status, comments, and the final decision then remain attached to the billing record."] },
      { heading: "Measure the time between handoffs", paragraphs: ["Invoice delays often live between steps rather than inside them. Track how long drafts wait for review, how often they are returned, and which exceptions occur repeatedly.", "Those patterns point to the real fix. Better rate data, clearer time-entry standards, or earlier scope approval can remove work from the queue instead of merely pushing reviewers to move faster."] }
    ]
  },
  {
    slug: "operations-dashboard-metrics",
    title: "Five operations dashboard metrics a growing team can trust",
    category: "Operations",
    description: "Choose a small set of timely, actionable measures instead of filling a dashboard with numbers nobody owns.",
    image: "/media/generated/features-carousel/operations-hub.jpg",
    imageAlt: "An operations dashboard presenting focused metrics for a growing team",
    date: "Aug 19, 2026",
    publishedAt: "2026-08-19",
    readTime: "7 min read",

    sections: [
      { heading: "Measure flow before volume", paragraphs: ["Revenue and completed work matter, but they mostly describe what has already happened. A useful operations dashboard also shows the flow of work: open requests, aging items, upcoming capacity, approval time, and exceptions that need an owner.", "These measures help the team decide what to do next. They reveal where work is waiting and whether today’s queue can become tomorrow’s delivery problem."] },
      { heading: "Give every metric an operating question", paragraphs: ["A dashboard earns its place when each number answers a recurring question. How much committed work is due this week? Which customer requests have no owner? How long does approval normally take? Where is scheduled capacity already tight?", "If a metric does not support a decision, move it to a deeper report. Keeping the main view focused makes changes easier to notice and conversations easier to direct."] },
      { heading: "Define the source and the response", paragraphs: ["Teams stop trusting dashboards when totals do not match the systems they use. Document where each measure comes from, how often it refreshes, and which records are excluded.", "Then agree on the response to a warning signal. A metric without an owner is decoration; a metric tied to a review rhythm and a next action becomes part of the way the business runs."] }
    ]
  }
] as const;

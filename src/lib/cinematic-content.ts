/**
 * Copy for the cinematic homepage (src/components/cinematic).
 * All Aarvanta wording lives here so the page can be edited without touching layout code.
 */
import { aarvantaOs, pricingTiers } from "@/lib/content";

export const cine = {
  brand: { name: "AARVANTA", suffix: "OS" },

  cta: {
    primary: { label: "Start free", href: aarvantaOs.startUrl },
    secondary: { label: "Book a demo", href: "#start" },
  },

  loader: {
    words: ["Loading", "Connecting", "Automating", "Ready"],
  },

  /** Header pill: one entry per film chapter, in scroll order */
  chapterNav: [
    { id: "ch-site", label: "Site" },
    { id: "ch-leads", label: "Leads" },
    { id: "ch-team", label: "AI" },
    { id: "ch-inbox", label: "Inbox" },
  ],

  hero: {
    kicker: { tag: "New", text: "AI employees that work 24/7" },
    serif: "Run your entire business,",
    bold: "on one AI system.",
    body: "CRM, sales, marketing, websites, AI employees and automation. One login, one database, one platform that runs it for you.",
    note: "No credit card required · 15-day free trial · Cancel any time.",
  },

  /** Endless ticker under the hero; alternates serif and gold words */
  marquee: ["LeadOS", "CRMOS", "AI Workforce", "WebsiteOS", "MarketingOS", "Communication Hub", "FinanceOS", "HR OS"],

  /** Count-up stats. Figures come from the existing site copy (content.ts). */
  stats: [
    { value: 20, decimals: 0, suffix: "+", label: "hours saved every week" },
    { value: 12, decimals: 0, suffix: "", label: "tools replaced by one login" },
    { value: 24, decimals: 0, suffix: "/7", label: "AI employees on shift" },
    { value: 99.9, decimals: 1, suffix: "%", label: "platform uptime" },
  ],

  loop: {
    serif: "We built you",
    bold: "one system.",
    lines: [
      { serif: "Get", accent: "found." },
      { serif: "Catch every lead." },
      { serif: "Let AI do the work." },
      { bold: "Bring them back." },
    ],
    hint: "Scroll, and we'll walk you through it.",
  },

  chapters: [
    {
      id: "ch-site",
      scene: 1,
      serif: "Websites that turn",
      bold: "visitors into leads.",
      body: "WebsiteOS launches a fast, search-ready site in minutes. MarketingOS writes and publishes the posts that bring people to it.",
      chip: "Drag to spin · tap to open",
      link: { label: "How WebsiteOS works", href: "/platform" },
      visual: "devices" as const,
    },
    {
      id: "ch-leads",
      scene: 2,
      serif: "Every lead in one place,",
      bold: "followed up on its own.",
      body: "LeadOS catches every enquiry from your site, ads, WhatsApp and calls. CRMOS scores it, assigns it and chases it until it closes.",
      link: { label: "How CRMOS works", href: "/features/crm" },
      visual: "crm" as const,
    },
    {
      id: "ch-team",
      scene: 3,
      serif: "A digital team that",
      bold: "never clocks off.",
      body: "AI employees for sales, support, HR and finance. Each one has tasks, memory and reports, and works inside the same system as you.",
      link: { label: "Meet the AI Workforce", href: "/ai-workforce" },
      visual: "team" as const,
    },
    {
      id: "ch-inbox",
      scene: 4,
      serif: "One inbox for every channel,",
      bold: "every customer back.",
      body: "Email, WhatsApp, voice and SMS in one place. Reminders, review requests and win-backs send themselves.",
      chip: "Grab one · move it",
      link: { label: "See the Communication Hub", href: "/platform" },
      visual: "inbox" as const,
    },
  ],

  interlude: {
    chip: "A lead just came in.",
    serif: "Now your AI team",
    bold: "gets to work.",
  },

  pick: {
    eyebrow: "We built the whole system",
    serif: "Pick",
    bold: "where to start.",
    body: "Tap what isn't working. The chapters you just scrolled through become your plan.",
    all: "Fix everything at once",
    reset: "Start over",
    cards: [
      {
        id: "found",
        scene: 1,
        title: "People can't find you.",
        fix: "A site and content that bring buyers in.",
        products: "WebsiteOS · MarketingOS",
        short: "Get found",
      },
      {
        id: "leads",
        scene: 2,
        title: "Leads slip through the cracks.",
        fix: "Every enquiry caught, scored and chased.",
        products: "LeadOS · CRMOS",
        short: "Every lead",
      },
      {
        id: "hands",
        scene: 3,
        title: "Too much work, too few hands.",
        fix: "AI employees that take the repeat work.",
        products: "AI Workforce",
        short: "AI team",
      },
      {
        id: "return",
        scene: 4,
        title: "Customers don't come back.",
        fix: "Follow-ups, reviews and win-backs on autopilot.",
        products: "Communication Hub",
        short: "Come back",
      },
    ],
    summary: {
      title: "You",
      sub: "Your business",
      modules: ["CRMOS", "AI Workforce", "Comms Hub"],
      note: "You see the plan and the price before you commit to anything.",
      cta: "Build my plan",
    },
    keepScrolling: "Keep scrolling",
  },

  showcase: {
    crm: {
      name: "CRMOS",
      kicker: "The CRM that follows up for you",
      serif: "Stop chasing.",
      bold: "CRMOS does it.",
      body: "Every client, deal, quote, invoice and appointment in one place. CRMOS sends the follow-ups, drafts the replies and books the calls, so no lead goes cold while you work.",
      bullets: [
        "Contacts, pipeline, quotes and invoices in one place",
        "An AI assistant that drafts, chases and books for you",
        "Workflows for the repeat work",
        "Every change logged, nothing typed twice",
      ],
    },
    ai: {
      name: "AI Workforce",
      kicker: "Your digital team: sells, supports, follows up",
      serif: "Ask it",
      bold: "anything.",
      body: "Give your AI employees a task in plain words. They do it inside Aarvanta, day and night, and log every step in your CRM. Tap a request.",
      prompts: [
        {
          q: "Follow up with yesterday's leads",
          a: "Done. I sent 14 personalised follow-ups. 3 have replied, and I booked 2 calls for tomorrow.",
          done: "14 emails sent · logged in CRMOS",
        },
        {
          q: "Book a demo with Sarah for Friday",
          a: "Sarah is free Friday at 11:00 or 15:30. I've sent her the 11:00 invite and a reminder for Thursday.",
          done: "Invite sent · saved to calendar",
        },
        {
          q: "What did we invoice this month?",
          a: "£48,250 across 31 invoices. 26 are paid, 5 are due this week. Want me to chase the overdue two?",
          done: "Report saved to FinanceOS",
        },
      ],
    },
    hub: {
      name: "Communication Hub",
      kicker: "Email · WhatsApp · Voice · SMS",
      serif: "From first message",
      bold: "to loyal customer.",
      body: "One inbox for every channel. Your AI replies in seconds, in your tone, and every conversation lands in your CRM.",
      steps: [
        { title: "A message arrives", sub: "on WhatsApp, email, a call or SMS" },
        { title: "AI replies in seconds", sub: "in your tone, 24 hours a day" },
        { title: "It lands in your CRM", sub: "with the whole conversation attached" },
        { title: "They come back", sub: "reminders and offers send themselves" },
      ],
    },
  },

  pricing: {
    eyebrow: "Aarvanta OS plans",
    serif: "Start free.",
    bold: "Grow when you launch.",
    body: "Build and explore on the free plan. Upgrade when you go live. Prices in GBP, billed monthly.",
    tiers: pricingTiers,
    allPlans: { label: "Compare every plan", href: "/pricing" },
  },

  lead: {
    eyebrow: "Your next move",
    serif: "Tell us how you work.",
    bold: "We'll map it onto one system.",
    body: "Share your website and the tools you pay for today. Someone from our team looks at every one and tells you what we'd set up first, what it replaces and what it costs. You decide after.",
    emailLead: "Or write to us at",
    email: "admin@aarvanta.co",
    steps: [
      { title: "You share your setup", sub: "Website, socials and the tools you use" },
      { title: "We map your business", sub: "What to replace and what to automate first" },
      { title: "You decide", sub: "Plan and price in writing. Start free any time." },
    ],
    form: {
      title: "Share your setup",
      sub: "Takes a minute · a real person reads every one",
      q1: "Where can we find you?",
      website: "Your website",
      websitePh: "yourbusiness.com",
      tools: "Your socials and tools",
      toolsSub: "add as many as you have",
      toolsPh: "Paste a link, an @handle or a tool name",
      quick: ["Instagram", "LinkedIn", "WhatsApp", "HubSpot", "Shopify", "Google"],
      q2: "Anything we should know? (optional)",
      notesPh: "For example: we get enquiries but nobody follows up in time.",
      q3: "Where do we send the plan?",
      name: "Your name",
      contact: "Email or WhatsApp number",
      submit: "Send it",
      fine: "Free · no commitment · you only pay if you go ahead",
      success: "Thank you. Someone from our team will come back to you within one working day.",
    },
  },

  faq: {
    eyebrow: "Straight answers",
    serif: "What people ask us",
    bold: "first",
    more: "More questions",
    items: [
      {
        q: "What is Aarvanta OS?",
        a: "One AI operating system for your whole business. CRM, sales, marketing, websites, AI employees, automation and communication share one login and one database, so you stop paying for and stitching together ten separate tools.",
      },
      {
        q: "How do we start?",
        a: "Start free in a couple of minutes, no card needed, or share your setup in the form above and we'll tell you what to set up first. You see the plan and the price before you commit to anything.",
      },
      {
        q: "Is there really a free plan?",
        a: "Yes. The Free plan lets you build and explore: CRM, projects, the full site builder in draft and an AI employee to try. Upgrade to Launch when you want to go live on your own domain.",
      },
      {
        q: "Can it replace the tools we already use?",
        a: "In most cases, yes: CRM, email marketing, WhatsApp tools, forms, scheduling, website builder and automation. Where you want to keep a tool, we connect it through our API and integrations instead.",
      },
      {
        q: "What can the AI employees actually do?",
        a: "They follow up leads, answer customers, book meetings, draft proposals, chase invoices and prepare reports. Each one has tasks, memory and a log of everything it did, and works inside the same system as your team.",
      },
      {
        q: "Is our data secure?",
        a: "Aarvanta is GDPR-ready and built for enterprise: encrypted data, role-based access, audit logs and 99.9% uptime. Enterprise plans add SSO, private AI options and multi-region hosting.",
      },
      {
        q: "Do you work with agencies and resellers?",
        a: "Yes. Our partner programme offers recurring commissions, training, dedicated support and full white-label options for agencies, consultants and resellers.",
      },
      {
        q: "Which channels does the inbox cover?",
        a: "Email, WhatsApp, voice calls and SMS, all in one inbox, with AI replies and every conversation saved to the customer's record.",
      },
    ],
  },

  finale: {
    lead: "Your business is",
    accent: "next.",
    hint: "Throw the letters · tap the logo",
  },

  footer: {
    columns: [
      {
        title: "Products",
        links: [
          { label: "LeadOS & CRMOS", href: "/features/crm" },
          { label: "AI Workforce", href: "/ai-workforce" },
          { label: "WebsiteOS", href: "/platform" },
          { label: "MarketingOS", href: "/orbit" },
          { label: "Pricing", href: "/pricing" },
          { label: "All products", href: "/products" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "/about" },
          { label: "Partners", href: "/partners" },
          { label: "Case studies", href: "/case-studies" },
          { label: "Blog", href: "/blog" },
          { label: "Careers", href: "/careers" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy policy", href: "/privacy" },
          { label: "Terms", href: "/terms" },
          { label: "Cookies", href: "/cookies" },
          { label: "GDPR", href: "/gdpr" },
          { label: "Security", href: "/security" },
        ],
      },
    ],
    copyright: "Aarvanta Ltd",
  },
};

export type CineChapter = (typeof cine.chapters)[number];

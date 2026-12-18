import type { PortalCopy } from "./portal-copy";
import { portalEn, portalKo } from "./portal-copy";
import type { Locale } from "./types";

export type HelpBlock = {
  title: string;
  steps: string[];
  tips?: string[];
};

export type Dictionary = {
  brand: string;
  heroEyebrow: string;
  tagline: string;
  heroBody: string;
  ctaStart: string;
  ctaScope: string;
  heroSteps: string[];
  heroNote: string;
  home: {
    navWork: string;
    navRange: string;
    workTitle: string;
    workLead: string;
    rangeTitle: string;
    rangeLead: string;
    yesTitle: string;
    noTitle: string;
    privateTitle: string;
    navExamples: string;
    examplesTitle: string;
    examplesLead: string;
    upkeepTitle: string;
    upkeepLead: string;
  };
  examples: {
    eyebrow: string;
    title: string;
    lead: string;
    before: string;
    after: string;
    missing: string;
    limitLabel: string;
    upkeepTitle: string;
    upkeepLead: string;
    items: {
      id: string;
      title: string;
      why: string;
      before: string[];
      after: { label: string; value: string; missing?: boolean }[];
      limit: string;
    }[];
    upkeep: {
      id: string;
      title: string;
      why: string;
      before: string[];
      after: { label: string; value: string; missing?: boolean }[];
      limit: string;
    }[];
  };
  offer: {
    title: string;
    lead: string;
    groups: {
      title: string;
      items: { title: string; body: string }[];
    }[];
  };
  nav: {
    dashboard: string;
    clients: string;
    inbox: string;
    meetings: string;
    documents: string;
    quotes: string;
    trades: string;
    rates: string;
    integrations: string;
    settings: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    cards: {
      inbox: string;
      meetings: string;
      documents: string;
      quotes: string;
    };
  };
  inbox: {
    title: string;
    hint: string;
    placeholder: string;
    run: string;
    urgency: string;
    category: string;
    draftReply: string;
    actions: string;
  };
  meetings: {
    title: string;
    hint: string;
    placeholder: string;
    run: string;
    summary: string;
    decisions: string;
    actionItems: string;
  };
  documents: {
    title: string;
    hint: string;
    run: string;
    drop: string;
    vendor: string;
    total: string;
    gst: string;
    lines: string;
    tooLarge: string;
    badType: string;
  };
  quotes: {
    title: string;
    hint: string;
    placeholder: string;
    run: string;
    client: string;
    exportPdf: string;
    copyDraft: string;
    areaTitle: string;
    areaHint: string;
    lengthM: string;
    widthM: string;
    areaSqm: string;
    areaSqmPlaceholder: string;
    calculatedArea: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    tradeLabel: string;
    tradeHint: string;
    groupLabel: string;
    groupHint: string;
    selectAllRates: string;
    clearRates: string;
    ratesSelected: string;
    noRatesForTrade: string;
    needRates: string;
    subtotalExTax: string;
    taxLabel: string;
    totalIncTax: string;
    statuses: { draft: string; sent: string; accepted: string; declined: string };
    savedTitle: string;
    savedEmpty: string;
    filterAll: string;
    exportAccepted: string;
    pickClient: string;
    clientManual: string;
    multiTradeHint: string;
    tradesCount: string;
    status: string;
    saveQuote: string;
    assumptions: string;
  };
  trades: {
    title: string;
    hint: string;
    add: string;
    addTitle: string;
    nameEn: string;
    nameKo: string;
    group: string;
    preview: string;
    remove: string;
    deleteConfirm: string;
    resetDefaults: string;
    resetConfirm: string;
  };
  rates: {
    title: string;
    hint: string;
    add: string;
    importCsv: string;
    exportCsv: string;
    code: string;
    label: string;
    unit: string;
    unitPrice: string;
    trade: string;
    filterTrade: string;
    allTrades: string;
    remove: string;
    resetDefaults: string;
    resetConfirm: string;
    manageTradesHint: string;
  };
  integrations: {
    title: string;
    hint: string;
    zapierTitle: string;
    zapierBody: string;
    itBoxTitle: string;
    webhookUrl: string;
    webhookHeader: string;
    webhookTimestamp: string;
    deferredTitle: string;
    deferredBody: string;
  };
  settings: {
    title: string;
    hint: string;
    brainTitle: string;
    brainBody: string;
    apiKey: string;
    model: string;
    baseUrl: string;
    baseUrlPlaceholder: string;
    privacyNote: string;
    saveKey: string;
    clearKey: string;
    showKey: string;
    hideKey: string;
    bannerTitle: string;
    bannerBody: string;
    bannerCta: string;
  };
  help: {
    openLabel: string;
    howToUse: string;
    tipsTitle: string;
    close: string;
    gotIt: string;
    dashboard: HelpBlock;
    inbox: HelpBlock;
    meetings: HelpBlock;
    documents: HelpBlock;
    quotes: HelpBlock;
    clients: HelpBlock;
    trades: HelpBlock;
    rates: HelpBlock;
    integrations: HelpBlock;
    settings: HelpBlock;
  };
  scope: {
    title: string;
    eyebrow: string;
    subtitle: string;
    backHome: string;
    openApp: string;
    includedTitle: string;
    includedLead: string;
    notIncludedTitle: string;
    notIncludedLead: string;
    included: { title: string; body: string }[];
    notIncluded: { title: string; body: string }[];
    upkeepTitle: string;
    upkeepLead: string;
    upkeep: { title: string; body: string }[];
    promiseTitle: string;
    promiseBody: string;
    hireTitle: string;
    hireLead: string;
    hirePoints: string[];
  };
  contact: {
    title: string;
    desc: string;
    directMail: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    topicLabel: string;
    topicPlaceholder: string;
    topicOtherLabel: string;
    topicOtherPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    topics: {
      starter: string;
      standard: string;
      complex: string;
      hire: string;
      collab: string;
      other: string;
    };
  };
  auth: {
    title: string;
    hint: string;
    pin: string;
    signIn: string;
    signOut: string;
    badPin: string;
    demoUsers: string;
    signedInAs: string;
  };
  clients: {
    title: string;
    hint: string;
    add: string;
    edit: string;
    remove: string;
    name: string;
    email: string;
    phone: string;
    site: string;
    notes: string;
    empty: string;
    deleteConfirm: string;
  };
  company: {
    title: string;
    hint: string;
    businessName: string;
    abn: string;
    taxRate: string;
    taxRateHint: string;
    currency: string;
    currencyLocale: string;
    pdfBrandColor: string;
    save: string;
  };
  common: {
    language: string;
    theme: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    loading: string;
    copy: string;
    copied: string;
    save: string;
    saved: string;
    error: string;
    draftBadge: string;
    empty: string;
    emptyHint: string;
    stepInput: string;
    stepResult: string;
    mode: string;
    newItem: string;
    cancel: string;
  };
  portal: PortalCopy;
};

const enAU: Dictionary = {
  brand: "SpareHand",
  heroEyebrow: "SpareHand",
  tagline: "Tell us what you need. If it can be built, we build it.",
  heroBody:
    "SpareHand reviews what a customer wants, decides whether that service can actually be made, and then designs and develops it. The idea stays with your company.",
  ctaStart: "Describe what you need",
  ctaScope: "What we will build",
  heroSteps: [
    "Listen — the service your company wants",
    "Judge — feasible, feasible with limits, or not a fit",
    "Design — the service, its screens, and its data",
    "Build — we develop it when the request is a fit",
  ],
  heroNote: "Every brief is private to the company that sent it.",
  home: {
    navWork: "How we work",
    navRange: "What we build",
    workTitle: "From a request to a working service",
    workLead:
      "We do not sell a fixed product menu. You describe the service. We say whether it can be built, then we design it and develop it.",
    rangeTitle: "Implementable work, stated plainly",
    rangeLead:
      "If a request can become a real service, we take it. If it cannot, the verdict says so.",
    yesTitle: "We design and build",
    noTitle: "We will say it is not a fit",
    privateTitle: "Your request is not a public brief",
    navExamples: "Examples",
    examplesTitle: "Work with a low chance of going wrong",
    examplesLead:
      "These are fixed examples of the record a customer would see. The incoming note can be messy. The saved record is not, and a person checks it before it is sent.",
    upkeepTitle: "Possible, and it needs upkeep",
    upkeepLead:
      "We can build these too. When the other company’s screen or website changes, fixing the program is part of the work.",
  },
  examples: {
    eyebrow: "What a customer can see",
    title: "Examples we can build with little surprise",
    lead:
      "The customer’s form and each employee’s notes will not match. SpareHand does not force them to. It keeps one internal record, leaves out anything the source never said, and waits for a person to approve it.",
    before: "What arrived",
    after: "The record we keep",
    missing: "Not in the source",
    limitLabel: "Where this stops",
    upkeepTitle: "Possible, and it needs upkeep",
    upkeepLead:
      "The first version can be written. It keeps working only while the other side stays the same. When a window or a page changes, we update the program.",
    items: [
      {
        id: "enquiry",
        title: "Three different enquiries, one record",
        why: "The channels differ. The fields the office keeps do not.",
        before: [
          "Email: Hi, this is Park at Han River Fit-out. Can someone price the lobby lighting? Call me tomorrow.",
          "Message: lobby lights quote asap — Park",
          "Phone note: Park called. Lighting. No number written down.",
        ],
        after: [
          { label: "Who", value: "Park, Han River Fit-out" },
          { label: "Ask", value: "Price the lobby lighting" },
          { label: "Urgency", value: "High — they asked for tomorrow" },
          { label: "Phone", value: "Not in the source", missing: true },
          { label: "Reply", value: "Draft only. Nothing is sent." },
        ],
        limit: "We do not send the reply or file it in a customer list until someone confirms the missing phone number.",
      },
      {
        id: "meeting",
        title: "Three staff notes of one meeting",
        why: "People write differently. The decision list is still one list.",
        before: [
          "Mina: agreed to send the revised drawing Friday. Jun checks the site Monday.",
          "Jun: drawing this week. I’ll visit the site. Mina said Friday?",
          "Office: meeting done. someone does the drawing.",
        ],
        after: [
          { label: "Decision", value: "Send a revised drawing" },
          { label: "Owner", value: "Mina, named in her note" },
          { label: "Due", value: "Friday — Jun’s note only says this week. Needs a check." },
          { label: "Site visit", value: "Jun, Monday" },
          { label: "Unassigned work", value: "The office note names no one", missing: true },
        ],
        limit: "When two notes disagree, we show both. We do not pick a winner.",
      },
      {
        id: "receipt",
        title: "A receipt photo, checked by a person",
        why: "The photo can start the record. Unclear numbers stay marked.",
        before: [
          "A supplier invoice photo. The vendor and the total are clear.",
          "The tax line is faint.",
        ],
        after: [
          { label: "Supplier", value: "Northside Electrical" },
          { label: "Date", value: "12 March" },
          { label: "Total", value: "$860.00" },
          { label: "Tax", value: "Faint on the page. A person checks it.", missing: true },
          { label: "Status", value: "Draft. Not entered in the books." },
        ],
        limit: "We do not post the figures to accounting until someone confirms the faint tax line.",
      },
      {
        id: "approval",
        title: "An approval with a name attached",
        why: "The path is fixed: submitted, reviewed, approved. The person is stored.",
        before: [
          "Jobs are approved in chat. Later nobody can say who agreed.",
        ],
        after: [
          { label: "Request", value: "Replace the lobby lights" },
          { label: "Submitted", value: "Office, Monday" },
          { label: "Reviewed", value: "Sam, Tuesday" },
          { label: "Approved", value: "Alex, Tuesday" },
          { label: "Stored", value: "In that company’s own records" },
        ],
        limit: "Approval is a record of what a person did. The system does not approve work by itself.",
      },
      {
        id: "quote",
        title: "A quote from your own price list",
        why: "The money is calculated from your rates. The wording stays a draft.",
        before: [
          "Job: replace 12 lobby downlights, supply and fit.",
          "Your rate: downlight supply $48, fit-off $35 each. Tax 10%.",
        ],
        after: [
          { label: "Supply", value: "12 × $48.00 = $576.00" },
          { label: "Fit-off", value: "12 × $35.00 = $420.00" },
          { label: "Tax", value: "$99.60 at 10%" },
          { label: "Total", value: "$1,095.60" },
          { label: "Status", value: "Draft for review. Not sent." },
        ],
        limit: "We do not look up a supplier’s live price. If the rate is not on your list, the line stays blank.",
      },
      {
        id: "website",
        title: "A homepage and a shorter path",
        why: "We ship the pages. A visitor can see what the company does and how to ask.",
        before: [
          "The company explains its work in a long chat message.",
          "The site is one old page. On a phone the text runs off the side, and the way to ask is a phone number buried at the bottom.",
        ],
        after: [
          { label: "Home", value: "What they do, in one sentence" },
          { label: "Path", value: "Services, then examples, then a request" },
          { label: "On a phone", value: "The same pages, without sideways scrolling" },
          { label: "Languages", value: "Korean and English" },
        ],
        limit: "We change the screens. A logo or a printed brand book, with no pages to ship, is separate from this work.",
      },
      {
        id: "shop",
        title: "A shop on Cafe24",
        why: "The storefront is ours to design. Payment, hosting, and order records stay on Cafe24.",
        before: [
          "Today: a Cafe24 shop with the default skin. Products, checkout, and shipping already run there.",
          "Wanted: a clearer product page, a staff view of today’s orders, and a simple restock note.",
        ],
        after: [
          { label: "Product page", value: "Photos, options, and price from Cafe24" },
          { label: "Checkout", value: "Cafe24’s existing payment. We do not replace it." },
          { label: "Staff view", value: "Today’s paid orders and items to pack" },
          { label: "Restock", value: "A note when stock is low. A person confirms before ordering." },
        ],
        limit: "A new mall with its own payment company, tax receipts, and delivery tracking is a different project. We do not treat that as a small, low-risk build.",
      },
    ],
    upkeep: [
      {
        id: "screen",
        title: "A helper that clicks a Windows screen",
        why: "We can program the clicks. When that program moves a button, the clicks are updated.",
        before: [
          "The accounts program has no export.",
          "Staff open three screens each morning and copy yesterday’s invoices by hand.",
        ],
        after: [
          { label: "Where it runs", value: "On the office computer, with permission to use that program" },
          { label: "What it does", value: "Opens the daily report, copies the rows, and saves a file" },
          { label: "Check", value: "A person looks at the file before anyone uses it" },
          { label: "When it stops", value: "The other company’s screen moved a button", missing: true },
        ],
        limit: "Building it is possible. Each later screen change is follow-up work, not a one-time delivery.",
      },
      {
        id: "prices",
        title: "A price collector",
        why: "We can read a page and store the number. When that page changes, the collector is updated.",
        before: [
          "Every Monday someone copies five supplier prices into a sheet.",
          "The pages are public product pages the company is allowed to read.",
        ],
        after: [
          { label: "Source", value: "The supplier pages you name" },
          { label: "Record", value: "Product, price, and the time it was read" },
          { label: "If the page fails", value: "The price stays empty. An old number is not reused.", missing: true },
          { label: "Before it replaces your rates", value: "A person accepts the numbers" },
        ],
        limit: "We can build the collector. If a site forbids automatic reading, we do not collect it. A changed page is follow-up work.",
      },
    ],
  },
  offer: {
    title: "What we can build",
    lead: "Every item below is work we can actually design and develop. The record, the shop, or the program is specific. Anything that leaves the company waits for a person.",
    groups: [
      {
        title: "Enquiries and records",
        items: [
          { title: "One record from many channels", body: "Email, a short message, and a phone note become the same fields: who, what they asked, and how urgent it is." },
          { title: "Blank when the source is silent", body: "A phone number or address that nobody wrote stays empty. We do not invent it." },
          { title: "Reply drafts", body: "A draft can be prepared. It is sent only after a person confirms it." },
        ],
      },
      {
        title: "Quotes, rates, and paperwork",
        items: [
          { title: "Quotes from your price list", body: "Line totals and tax are calculated from the rates you keep. The PDF is a draft until you send it." },
          { title: "Spreadsheet files", body: "Rates and accepted quotes move in and out as CSV files. This is a file exchange, not a live link to Excel." },
          { title: "Receipt and invoice photos", body: "A photo can yield supplier, date, total, and tax for review. Unclear figures stay marked for a person to check." },
        ],
      },
      {
        title: "Meetings and approvals",
        items: [
          { title: "Several notes, one decision list", body: "People may write differently. Decisions and tasks are gathered once. If two notes disagree, both stay visible." },
          { title: "Owners only when named", body: "A task gets an owner or a date only when a note actually names them." },
          { title: "Approval with a name", body: "A request can move from submitted to reviewed to approved, with the person who approved it stored." },
        ],
      },
      {
        title: "Websites and screens",
        items: [
          { title: "A company homepage", body: "Pages that say what the company does, show the work, and give a way to ask. They can be read on a phone, in Korean and English when needed." },
          { title: "Clearer screens and shorter paths", body: "We reorder a page, remove extra steps, and make the type readable on a site or app we can edit. The result is the screens people use, not a logo file on its own." },
        ],
      },
      {
        title: "Shops",
        items: [
          { title: "Cafe24 product pages", body: "We can reshape how products, options, and prices from Cafe24 are shown." },
          { title: "A staff view of today’s orders", body: "Paid orders and items to pack can be listed for the people who fulfil them." },
          { title: "Checkout stays on Cafe24", body: "Payment, hosting, and the order record remain Cafe24’s. We do not replace them in this work." },
        ],
      },
      {
        title: "A private system for one company",
        items: [
          { title: "Staff sign-in and roles", body: "People in the company see the work that matches their role." },
          { title: "Customers and job sites", body: "A customer list can stay tied to quotes, sites, and notes." },
          { title: "That company’s database", body: "Tables, access rules, and storage are set up for one company, not as a public sample." },
          { title: "English and Korean", body: "The screens can be read in both languages." },
        ],
      },
      {
        title: "Programs that need upkeep",
        items: [
          { title: "Clicking through a Windows program", body: "We can write the clicks when a program has no export. When its window changes, those clicks are updated." },
          { title: "Reading prices from allowed pages", body: "We can store a product, a price, and the time it was read. A site that forbids automatic reading is left out. A changed page is follow-up work." },
        ],
      },
    ],
  },
  nav: {
    dashboard: "Dashboard",
    clients: "Clients",
    inbox: "Inbox triage",
    meetings: "Meeting notes",
    documents: "Docs & OCR",
    quotes: "Quotes",
    trades: "Trades",
    rates: "Rate card",
    integrations: "Email integration",
    settings: "AI key",
  },
  dashboard: {
    title: "Workspace",
    subtitle: "Pick a repetitive admin job. SpareHand drafts; you approve.",
    cards: {
      inbox: "Classify enquiries and draft replies",
      meetings: "Turn rough notes into actions",
      documents: "Extract receipts and paperwork",
      quotes: "Build quote drafts from your rates",
    },
  },
  inbox: {
    title: "Inbox triage",
    hint: "Paste a customer email or SMS. You get urgency, category, a draft reply, and next steps.",
    placeholder: "Paste the enquiry here…",
    run: "Triage with AI",
    urgency: "Urgency",
    category: "Category",
    draftReply: "Draft reply",
    actions: "Suggested next steps",
  },
  meetings: {
    title: "Meeting notes",
    hint: "Paste rough notes or a transcript. Get a summary, decisions, and owners.",
    placeholder: "Paste meeting notes…",
    run: "Summarise",
    summary: "Summary",
    decisions: "Decisions",
    actionItems: "Action items",
  },
  documents: {
    title: "Documents & OCR",
    hint: "Upload a receipt or paperwork image. AI extracts totals, tax and line items for review.",
    run: "Extract",
    drop: "Drop an image here or choose a file",
    vendor: "Supplier",
    total: "Total",
    gst: "Tax",
    lines: "Line items",
    tooLarge: "Image must be 4MB or smaller.",
    badType: "Please upload an image file.",
  },
  quotes: {
    title: "Quote drafts",
    hint: "Pick a category and specialty, tick the rate lines you need, set area if priced per m², then draft.",
    placeholder:
      "e.g. Repaint living room walls and ceiling for a 2-bedroom apartment…",
    run: "Draft quote",
    client: "Client name",
    exportPdf: "Download PDF draft",
    copyDraft: "Copy draft text",
    areaTitle: "Work area size",
    areaHint:
      "For interiors, enter length × width (metres) or total m². Items priced per m² use this area automatically.",
    lengthM: "Length (m)",
    widthM: "Width (m)",
    areaSqm: "Or total area (m²)",
    areaSqmPlaceholder: "Optional if length × width is filled",
    calculatedArea: "Area used",
    disclaimerTitle: "Draft only — final cost may change",
    disclaimerBody:
      "This estimate is a working draft for discussion. After site measure, material choices, access or variations, the real price can differ. Copy/PDF includes the same notice.",
    tradeLabel: "Trade / specialty",
    tradeHint: "Pick a category, then the specialty. Only that specialty’s rates are shown.",
    groupLabel: "Category",
    groupHint: "Related trades are grouped (e.g. Interior finishes).",
    selectAllRates: "Select all",
    clearRates: "Clear",
    ratesSelected: "selected",
    noRatesForTrade: "No rates for this trade yet — add some on the Rate card page.",
    needRates: "Select at least one rate line for this trade.",
    subtotalExTax: "Subtotal (ex tax)",
    taxLabel: "Tax ({pct}%)",
    totalIncTax: "Total (inc tax)",
    statuses: {
      draft: "Draft",
      sent: "Sent",
      accepted: "Accepted",
      declined: "Declined",
    },
    savedTitle: "Saved quotes",
    savedEmpty: "No saved quotes yet — draft one and tap Save.",
    filterAll: "All statuses",
    exportAccepted: "Export accepted CSV",
    pickClient: "Client from CRM",
    clientManual: "Type name manually…",
    multiTradeHint: "Tick rates across specialties — one job can mix trades.",
    tradesCount: "trades",
    status: "Status",
    saveQuote: "Save quote",
    assumptions: "Assumptions checklist",
  },
  trades: {
    title: "Trades",
    hint: "Trades sit under categories. Add specialties your company quotes for.",
    add: "Add trade",
    addTitle: "New trade",
    nameEn: "Name (English)",
    nameKo: "Name (Korean, optional)",
    group: "Category",
    preview: "Shows as",
    remove: "Remove",
    deleteConfirm: "Remove this trade? Its rates will move to another trade.",
    resetDefaults: "Restore starter trades",
    resetConfirm: "Replace your trade list with the starter set?",
  },
  rates: {
    title: "Rate card",
    hint: "Rates are grouped by category → specialty. Filter, edit, or add lines.",
    add: "Add line",
    importCsv: "Import CSV",
    exportCsv: "Export CSV",
    code: "Code",
    label: "Description",
    unit: "Unit",
    unitPrice: "Unit price (ex tax)",
    trade: "Trade",
    filterTrade: "Filter",
    allTrades: "All trades",
    remove: "Remove",
    resetDefaults: "Restore starter rates",
    resetConfirm: "Replace your rate card with the multi-trade starter set?",
    manageTradesHint: "Need a new trade?",
  },
  integrations: {
    title: "Email integration",
    hint: "A simple way to forward new customer emails into SpareHand — without a big IT project.",
    zapierTitle: "Connect email tools (Zapier / Make)",
    zapierBody:
      "If you already use Zapier or Make, you can send new emails into SpareHand automatically. Ask your IT person (or us) to point a webhook at this app with a shared secret.",
    itBoxTitle: "For your IT person",
    webhookUrl: "Webhook URL:",
    webhookHeader: "Header:",
    webhookTimestamp: "Optional (replay defence):",
    deferredTitle: "Not required to get value today",
    deferredBody:
      "Heavy desktop robots, live Excel syncing, and deep Monday/ClickUp rebuilds are not part of this simple starter. Most owners start with Inbox, Meetings, Docs and Quotes.",
  },
  settings: {
    title: "Your AI key",
    hint: "SpareHand is the shared workspace. Your company brings the AI brain — so you keep control of cost and provider.",
    brainTitle: "Bring your own AI (BYOK)",
    brainBody:
      "Paste the API key from the AI provider your business already uses (OpenAI or an OpenAI-compatible endpoint). We do not charge AI usage per company — usage is billed to your own key.",
    apiKey: "API key",
    model: "Model name",
    baseUrl: "API base URL (optional)",
    baseUrlPlaceholder: "Leave blank for OpenAI, or paste OpenRouter/Azure-compatible URL",
    privacyNote:
      "Your key is stored only in this browser and sent with each AI request to generate drafts. It is not saved in our database.",
    saveKey: "Save in this browser",
    clearKey: "Remove key",
    showKey: "Show",
    hideKey: "Hide",
    bannerTitle: "Add your AI key to unlock live drafts",
    bannerBody:
      "Without a key, SpareHand still shows the workflow using sample drafts. Add your company key under AI key to use your real model.",
    bannerCta: "Open AI key settings",
  },
  help: {
    openLabel: "How to use this page",
    howToUse: "How to use",
    tipsTitle: "Helpful tips",
    close: "Close",
    gotIt: "Got it",
    dashboard: {
      title: "Your workspace",
      steps: [
        "Choose the admin job you want help with today.",
        "Open that tool and follow the short steps on the page.",
        "Review every draft before you send it to a customer.",
      ],
      tips: [
        "Start with Inbox if enquiries pile up.",
        "Set your Rate card once so Quotes stay accurate.",
      ],
    },
    inbox: {
      title: "Inbox triage",
      steps: [
        "Copy a customer email or text message.",
        "Paste it into the box on the left.",
        "Press Triage with AI and wait a few seconds.",
        "Edit the draft reply, then send it from your normal email or SMS app.",
      ],
      tips: [
        "Include the suburb or job type if you have it — results are clearer.",
        "Urgent words like “leak” or “ASAP” help the priority ranking.",
      ],
    },
    meetings: {
      title: "Meeting notes",
      steps: [
        "Paste messy notes or a transcript after a meeting.",
        "Press Summarise.",
        "Check the summary, decisions and action list.",
        "Assign owners in your team chat or job board.",
      ],
      tips: ["Even short bullet points work — perfect notes are not required."],
    },
    documents: {
      title: "Receipts & paperwork",
      steps: [
        "Take a clear photo of a receipt or invoice.",
        "Upload the image on this page.",
        "Press Extract and review supplier, totals and tax.",
        "Fix any wrong numbers before bookkeeping.",
      ],
      tips: [
        "Good lighting and a flat page improve accuracy.",
        "This is a draft extract — always double-check tax figures.",
      ],
    },
    quotes: {
      title: "Quote drafts",
      steps: [
        "Choose a category (e.g. Interior finishes), then the specialty.",
        "Tick the rate lines you want on this quote.",
        "Set area if any lines are priced per m², then describe the job.",
        "Draft, review, then Copy or PDF (disclaimer included).",
      ],
      tips: [
        "Related trades are grouped — add more specialties under Trades.",
        "Only selected rates are sent to AI, so quotes stay focused.",
      ],
    },
    clients: {
      title: "Clients",
      steps: [
        "Add customers and site addresses you quote often.",
        "Open Quotes and pick a saved client.",
        "Update notes when the job site changes.",
      ],
      tips: ["Clients stay in this browser until you connect a company database."],
    },
    trades: {
      title: "Trades",
      steps: [
        "Review categories and specialties in the starter list.",
        "Add any specialty your company quotes for, under the right category.",
        "Save, then attach rate lines on Rate card.",
      ],
      tips: [
        "Korean name is optional — used when the app language is Korean.",
      ],
    },
    rates: {
      title: "Your price list",
      steps: [
        "Filter by trade to focus the list.",
        "Add labour and materials lines; set unit to m² for area work.",
        "Save locally so Quotes can use them.",
        "Optional: Import or Export CSV for spreadsheet backups.",
      ],
      tips: ["Keep codes short (e.g. PT-WALL) so quote drafts stay tidy."],
    },
    integrations: {
      title: "Email integration",
      steps: [
        "Use Inbox by pasting emails first — no email link required.",
        "When you want new mail delivered automatically, use Zapier/Make with the webhook details here.",
        "Keep the shared secret private — treat it like a password.",
      ],
      tips: [
        "Most small teams get value before connecting email on day one.",
      ],
    },
    settings: {
      title: "Your AI key",
      steps: [
        "Open your AI provider account (for example OpenAI) and create an API key.",
        "Paste the key here and choose the model your team uses.",
        "Optional: set a compatible base URL if you use OpenRouter or similar.",
        "Save, then try Inbox or Quotes — drafts will use your key.",
      ],
      tips: [
        "Each company pays its own AI bill — SpareHand is the shared workspace.",
        "Clear the key on shared computers when you finish.",
      ],
    },
  },
  scope: {
    title: "What SpareHand will build",
    eyebrow: "Review, then design, then develop",
    subtitle:
      "Describe the service your company wants. We decide whether it can be built. When it can, we design it and develop it. The idea stays with your company.",
    backHome: "Back to home",
    openApp: "Try the sample",
    includedTitle: "What we can design and build",
    includedLead: "Web products and internal systems we can judge, design, and develop directly.",
    notIncludedTitle: "What the verdict will call out",
    notIncludedLead:
      "If a request depends on these, we say so instead of forcing a poor fit.",
    included: [
      {
        title: "Internal web tools",
        body: "Workflows your team repeats: requests, reviews, records, and approvals in the browser.",
      },
      {
        title: "A Cafe24 shopfront",
        body: "Product pages and a staff order view on a Cafe24 shop. Checkout, hosting, and order records stay on Cafe24.",
      },
      {
        title: "A private database",
        body: "Tables, access rules, and storage designed for your company rather than a shared public demo.",
      },
      {
        title: "Service design before code",
        body: "Modules, screens, data, and phases delivered to you before development starts.",
      },
      {
        title: "Human review of AI drafts",
        body: "Where a feature uses AI, a person still approves the result before it reaches a customer.",
      },
    ],
    upkeepTitle: "We can build it, and upkeep follows",
    upkeepLead:
      "These programs work against someone else’s screen or website. When that side changes, we update them.",
    upkeep: [
      {
        title: "Clicking through a Windows program",
        body: "We can write the clicks for a program that has no export. When its window changes, those clicks need a fix.",
      },
      {
        title: "Reading prices from a website",
        body: "We can collect prices from pages you are allowed to read. When the page changes, the collector needs a fix. A site that forbids automatic reading stays out.",
      },
    ],
    notIncluded: [
      {
        title: "Deep rebuilds of Monday / ClickUp",
        body: "Cloning a whole work platform is a different product, and the verdict will say so.",
      },
      {
        title: "Showing one company’s idea to another",
        body: "Requests are not a public gallery and are not reused as examples for competitors.",
      },
      {
        title: "A mall with its own payment system",
        body: "Replacing Cafe24’s checkout, tax invoices, and delivery tracking is a larger build, and the verdict will say so.",
      },
    ],
    promiseTitle: "Our simple rule",
    promiseBody:
      "Every AI result is a draft. A person always reviews before anything is sent to a customer or used for tax paperwork.",
    hireTitle: "What you receive",
    hireLead:
      "After review we deliver a verdict to your private portal. When the request is a fit, we also deliver a service design and then build it.",
    hirePoints: [
      "A feasibility verdict: feasible, feasible with limits, or not a fit",
      "A design for the problem, users, modules, screens, data, and phases",
      "Development by SpareHand once the request is a fit",
      "Your idea is not listed and is not shown to another company",
    ],
  },
  contact: {
    title: "Get in touch",
    desc: "Send a short note and we will reply by email. For a confidential description of the service you want, use the request form so the idea stays in your private portal.",
    directMail: "Or email directly:",
    name: "Name or company",
    namePlaceholder: "Your name or company",
    email: "Email",
    emailPlaceholder: "you@company.com",
    topicLabel: "Enquiry type",
    topicPlaceholder: "Select a topic…",
    topicOtherLabel: "Describe your topic",
    topicOtherPlaceholder: "What is this about?",
    detailsLabel: "Project brief",
    detailsPlaceholder:
      "Company / trade, team size, must-have features, existing data, budget range, and preferred timing…",
    send: "Send message",
    sending: "Sending…",
    success: "Thanks — your message was sent. I’ll get back to you soon.",
    error: "Couldn’t send the form. Please email",
    topics: {
      starter: "A service we might build",
      standard: "A question about feasibility",
      complex: "Extend something we already built",
      hire: "Work with SpareHand",
      collab: "Partnership",
      other: "Other",
    },
  },
  auth: {
    title: "Staff sign-in",
    hint: "Demo workspace roles — use a PIN below. Not production security.",
    pin: "PIN",
    signIn: "Sign in",
    signOut: "Sign out",
    badPin: "That PIN is not recognised.",
    demoUsers: "Demo accounts",
    signedInAs: "Signed in as",
  },
  clients: {
    title: "Clients",
    hint: "Save customers and sites so quotes stay linked.",
    add: "Add client",
    edit: "Edit",
    remove: "Remove",
    name: "Name",
    email: "Email",
    phone: "Phone",
    site: "Site address",
    notes: "Notes",
    empty: "No clients yet.",
    deleteConfirm: "Remove this client?",
  },
  company: {
    title: "Company & tax",
    hint: "Used on quote totals, PDF branding and accounting CSV.",
    businessName: "Business name",
    abn: "ABN / business number",
    taxRate: "Tax rate (%)",
    taxRateHint: "Demo default is 10. Change for your market.",
    currency: "Currency code",
    currencyLocale: "Number locale",
    pdfBrandColor: "PDF brand colour",
    save: "Save company settings",
  },
  common: {
    language: "Language",
    theme: "Theme",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    loading: "Working…",
    copy: "Copy",
    copied: "Copied",
    save: "Save locally",
    saved: "Saved",
    error: "Something went wrong. Check your API key or try again.",
    draftBadge: "Draft — review before sending",
    empty: "No result yet",
    emptyHint: "Your draft will appear here after you run the tool.",
    stepInput: "1. Your input",
    stepResult: "2. Review the draft",
    mode: "Mode",
    newItem: "New item",
    cancel: "Cancel",
  },
  portal: portalEn,
};

const ko: Dictionary = {
  brand: "SpareHand",
  heroEyebrow: "SpareHand",
  tagline: "필요한 것을 알려 주세요. 만들 수 있으면, 우리가 만듭니다.",
  heroBody:
    "SpareHand는 고객이 원하는 서비스를 검토하고, 실제로 구현 가능한지 판단한 뒤 설계하고 개발하는 회사입니다. 아이디어는 그 회사에만 남습니다.",
  ctaStart: "필요한 것을 적기",
  ctaScope: "우리가 만드는 것",
  heroSteps: [
    "듣기 — 회사가 원하는 서비스",
    "판단 — 구현 가능, 조건이 있으면 가능, 또는 맞지 않음",
    "설계 — 서비스, 화면, 데이터",
    "개발 — 맞는 의뢰는 우리가 직접 만듭니다",
  ],
  heroNote: "의뢰는 보낸 회사에만 공개됩니다.",
  home: {
    navWork: "일하는 방식",
    navRange: "만드는 범위",
    workTitle: "요청에서 동작하는 서비스까지",
    workLead:
      "정해 둔 상품 목록을 팔지 않습니다. 원하는 서비스를 적어 주시면, 만들 수 있는지 말한 뒤 설계하고 개발합니다.",
    rangeTitle: "구현 가능한 일을 분명하게",
    rangeLead: "서비스로 만들 수 있는 의뢰는 맡습니다. 만들 수 없으면 판정에서 그렇게 말합니다.",
    yesTitle: "설계하고 개발합니다",
    noTitle: "맞지 않으면 그렇게 말합니다",
    privateTitle: "의뢰는 공개 제안서가 아닙니다",
    navExamples: "예시",
    examplesTitle: "문제가 덜 생기는 일",
    examplesLead:
      "고객이 보게 되는 기록의 예시입니다. 들어온 글은 제각각이어도 되고, 저장되는 항목은 정해져 있습니다. 밖으로 나가기 전에 사람이 확인합니다.",
    upkeepTitle: "가능하고, 고침이 따릅니다",
    upkeepLead:
      "이것도 만들 수 있습니다. 상대 회사의 화면이나 웹사이트가 바뀌면 프로그램을 고치는 일이 따릅니다.",
  },
  examples: {
    eyebrow: "고객이 보는 예시",
    title: "만들어서 문제가 덜 생기는 일",
    lead:
      "고객의 폼과 직원마다의 회의 메모는 같지 않습니다. SpareHand는 그것을 억지로 맞추지 않습니다. 회사 안에 남는 기록만 일정하게 만들고, 원문에 없는 내용은 비워 두며, 사람이 확인한 뒤에만 내보냅니다.",
    before: "들어온 글",
    after: "남기는 기록",
    missing: "원문에 없음",
    limitLabel: "여기서 멈춥니다",
    upkeepTitle: "가능하고, 고침이 따릅니다",
    upkeepLead:
      "첫 버전은 만들 수 있습니다. 상대가 그대로인 동안 동작합니다. 창이나 페이지가 바뀌면 프로그램을 고칩니다.",
    items: [
      {
        id: "enquiry",
        title: "형태가 다른 문의 세 건, 기록은 하나",
        why: "들어온 경로는 달라도, 사무실이 남기는 항목은 같습니다.",
        before: [
          "메일: 한강 인테리어 박입니다. 로비 조명 견적 가능한가요? 내일 전화 주세요.",
          "메시지: 로비 조명 견적 급함 — 박",
          "전화 메모: 박 씨 전화. 조명. 번호는 안 적힘.",
        ],
        after: [
          { label: "누구", value: "한강 인테리어 박" },
          { label: "요청", value: "로비 조명 견적" },
          { label: "긴급", value: "높음 — 내일을 말함" },
          { label: "전화", value: "원문에 없음", missing: true },
          { label: "답장", value: "초안만 있음. 보내지 않음." },
        ],
        limit: "빠진 전화번호를 사람이 확인하기 전에는 답장을 보내거나 고객 대장에 넣지 않습니다.",
      },
      {
        id: "meeting",
        title: "한 회의를 세 사람이 적은 메모",
        why: "글 습관은 달라도, 결정 목록은 하나입니다.",
        before: [
          "미나: 수정 도면은 금요일에 보내기로 함. 준이 월요일에 현장 확인.",
          "준: 도면은 이번 주. 현장은 내가 감. 미나는 금요일이라고 했나?",
          "사무실: 회의 끝. 도면은 누군가 함.",
        ],
        after: [
          { label: "결정", value: "수정 도면을 보낸다" },
          { label: "담당", value: "미나. 미나 메모에 이름이 있음" },
          { label: "기한", value: "금요일 — 준의 메모는 이번 주. 확인이 필요함." },
          { label: "현장", value: "준, 월요일" },
          { label: "담당 없는 일", value: "사무실 메모에는 이름이 없음", missing: true },
        ],
        limit: "두 메모가 다르면 둘 다 보여 줍니다. 어느 쪽이 맞는지 자동으로 정하지 않습니다.",
      },
      {
        id: "receipt",
        title: "사람이 확인하는 영수증 사진",
        why: "사진으로 기록을 시작할 수 있습니다. 불분명한 숫자는 표시만 합니다.",
        before: [
          "공급사 청구서 사진. 공급처와 합계는 선명합니다.",
          "세금 줄은 흐립니다.",
        ],
        after: [
          { label: "공급처", value: "노스사이드 전기" },
          { label: "날짜", value: "3월 12일" },
          { label: "합계", value: "$860.00" },
          { label: "세금", value: "사진에서 흐림. 사람이 확인.", missing: true },
          { label: "상태", value: "초안. 장부에 넣지 않음." },
        ],
        limit: "흐린 세금 줄을 사람이 확인하기 전에는 장부에 넣지 않습니다.",
      },
      {
        id: "approval",
        title: "이름이 남는 승인",
        why: "경로는 정해져 있습니다. 접수, 검토, 승인. 그 사람이 기록됩니다.",
        before: [
          "작업 승인이 대화창에서 끝납니다. 나중에 누가 동의했는지 남지 않습니다.",
        ],
        after: [
          { label: "요청", value: "로비 조명 교체" },
          { label: "접수", value: "사무실, 월요일" },
          { label: "검토", value: "샘, 화요일" },
          { label: "승인", value: "알렉스, 화요일" },
          { label: "저장", value: "그 회사의 기록 안" },
        ],
        limit: "승인은 사람이 한 일의 기록입니다. 시스템이 스스로 승인하지 않습니다.",
      },
      {
        id: "quote",
        title: "회사 단가표로 만드는 견적",
        why: "금액은 단가표로 계산합니다. 문장은 초안으로 남습니다.",
        before: [
          "작업: 로비 다운라이트 12개 교체. 자재와 설치.",
          "단가: 다운라이트 자재 48달러, 설치 35달러. 세금 10%.",
        ],
        after: [
          { label: "자재", value: "12 × $48.00 = $576.00" },
          { label: "설치", value: "12 × $35.00 = $420.00" },
          { label: "세금", value: "10%로 $99.60" },
          { label: "합계", value: "$1,095.60" },
          { label: "상태", value: "검토용 초안. 보내지 않음." },
        ],
        limit: "공급사 실시간 가격은 찾지 않습니다. 단가표에 없는 항목은 빈칸으로 둡니다.",
      },
      {
        id: "website",
        title: "홈페이지와 더 짧은 길",
        why: "페이지를 만들어서 올립니다. 방문자는 하는 일과 문의 방법을 바로 봅니다.",
        before: [
          "하는 일을 긴 대화 메시지로만 설명합니다.",
          "사이트는 예전 페이지 하나입니다. 휴대폰에서는 글이 옆으로 나가고, 문의는 맨 아래 전화번호뿐입니다.",
        ],
        after: [
          { label: "첫 화면", value: "하는 일을 한 문장으로" },
          { label: "길", value: "서비스, 그다음 예시, 그다음 의뢰" },
          { label: "휴대폰", value: "같은 페이지를 옆으로 밀지 않고 읽음" },
          { label: "언어", value: "한국어와 영어" },
        ],
        limit: "바꾸는 것은 화면입니다. 올릴 페이지가 없는 로고나 인쇄 브랜드는 이 일과 별개입니다.",
      },
      {
        id: "shop",
        title: "카페24 위의 쇼핑몰",
        why: "화면은 우리가 맞춥니다. 결제, 호스팅, 주문 기록은 카페24에 둡니다.",
        before: [
          "지금: 기본 스킨인 카페24 쇼핑몰. 상품, 결제, 배송은 이미 거기서 돌아갑니다.",
          "원함: 상품 페이지를 더 분명하게, 오늘 주문 목록을 직원이 보게, 재고가 줄면 메모.",
        ],
        after: [
          { label: "상품 페이지", value: "사진, 옵션, 가격은 카페24에 있는 것을 씀" },
          { label: "결제", value: "카페24에 연결된 기존 결제. 바꾸지 않음." },
          { label: "직원 화면", value: "오늘 결제된 주문과 포장할 상품" },
          { label: "재고", value: "줄어들면 메모. 발주는 사람이 확인한 뒤." },
        ],
        limit: "결제사, 세금계산서, 배송 조회까지 새로 만드는 쇼핑몰은 다른 일입니다. 그것을 작고 안정적인 구축으로 보지 않습니다.",
      },
    ],
    upkeep: [
      {
        id: "screen",
        title: "윈도우 화면을 누르는 도우미",
        why: "클릭은 프로그래밍할 수 있습니다. 그 프로그램이 버튼을 옮기면 클릭을 다시 맞춥니다.",
        before: [
          "회계 프로그램에 내보내기가 없습니다.",
          "직원은 매일 아침 화면 세 곳을 열어 어제 송장을 손으로 옮깁니다.",
        ],
        after: [
          { label: "실행 위치", value: "사무실 컴퓨터. 그 프로그램을 쓸 권한이 있는 곳" },
          { label: "하는 일", value: "일일 리포트를 열고, 행을 복사하고, 파일로 저장" },
          { label: "확인", value: "사람이 파일을 본 뒤에만 사용" },
          { label: "멈추는 때", value: "상대 회사 화면에서 버튼이 옮겨짐", missing: true },
        ],
        limit: "만드는 것은 가능합니다. 이후의 화면 변경은 한 번 납품으로 끝나지 않고, 이어서 고치는 일입니다.",
      },
      {
        id: "prices",
        title: "가격 수집",
        why: "페이지를 읽어 숫자를 저장할 수 있습니다. 그 페이지가 바뀌면 수집 프로그램을 고칩니다.",
        before: [
          "매주 월요일, 누군가 공급사 다섯 곳의 가격을 표에 옮깁니다.",
          "그 페이지는 회사가 읽어도 되는 공개 상품 페이지입니다.",
        ],
        after: [
          { label: "출처", value: "지정한 공급사 페이지" },
          { label: "기록", value: "상품, 가격, 읽은 시각" },
          { label: "페이지가 안 열리면", value: "가격은 빈칸. 예전 숫자를 다시 쓰지 않음.", missing: true },
          { label: "단가표를 바꾸기 전", value: "사람이 숫자를 수락" },
        ],
        limit: "수집 프로그램은 만들 수 있습니다. 자동 수집을 금하는 사이트는 읽지 않습니다. 페이지가 바뀌면 이어서 고칩니다.",
      },
    ],
  },
  offer: {
    title: "만들어 드릴 수 있는 일",
    lead: "아래는 실제로 설계하고 개발할 수 있는 일입니다. 기록, 쇼핑몰, 프로그램이 각각 분명합니다. 회사 밖으로 나가는 내용은 사람이 확인한 뒤에만 나갑니다.",
    groups: [
      {
        title: "문의와 기록",
        items: [
          { title: "여러 경로를 한 기록으로", body: "메일, 짧은 메시지, 전화 메모가 같은 항목이 됩니다. 누구인지, 무엇을 묻는지, 얼마나 급한지." },
          { title: "원문에 없으면 빈칸", body: "적히지 않은 전화번호나 주소는 비워 둡니다. 지어내지 않습니다." },
          { title: "답장 초안", body: "답장 초안은 만들 수 있습니다. 사람이 확인한 뒤에만 보냅니다." },
        ],
      },
      {
        title: "견적, 단가, 서류",
        items: [
          { title: "회사 단가표로 만드는 견적", body: "줄 합계와 세금은 그 회사가 가진 단가로 계산합니다. PDF는 보내기 전의 초안입니다." },
          { title: "스프레드시트 파일", body: "단가와 수락된 견적은 CSV 파일로 넣고 뺍니다. 엑셀과 실시간으로 붙어 있는 연결은 아닙니다." },
          { title: "영수증·서류 사진", body: "사진에서 공급처, 날짜, 합계, 세금을 뽑아 검토하게 합니다. 불분명한 숫자는 사람이 확인하도록 표시합니다." },
        ],
      },
      {
        title: "회의와 승인",
        items: [
          { title: "여러 메모, 하나의 결정", body: "글 습관이 달라도 결정과 할 일은 한 목록입니다. 두 메모가 다르면 둘 다 남깁니다." },
          { title: "이름이 있을 때만 담당", body: "할 일의 담당과 기한은 메모에 실제로 적힌 경우에만 채웁니다." },
          { title: "이름이 남는 승인", body: "요청이 접수, 검토, 승인으로 넘어가고, 승인한 사람이 기록됩니다." },
        ],
      },
      {
        title: "홈페이지와 화면",
        items: [
          { title: "회사 홈페이지", body: "회사가 하는 일, 작업 사례, 문의로 가는 길을 페이지로 만듭니다. 휴대폰에서 읽을 수 있고, 필요하면 한국어와 영어를 함께 둡니다." },
          { title: "화면과 동선의 개선", body: "고칠 수 있는 사이트나 앱에서 페이지 순서를 바꾸고, 단계를 줄이고, 글자가 읽히게 만듭니다. 결과는 사람이 쓰는 화면입니다. 화면 없는 로고 파일만은 이 일이 아닙니다." },
        ],
      },
      {
        title: "쇼핑몰",
        items: [
          { title: "카페24 상품 페이지", body: "카페24에 있는 상품, 옵션, 가격이 보이는 방식을 맞출 수 있습니다." },
          { title: "오늘 주문을 보는 직원 화면", body: "결제된 주문과 포장할 상품을 처리하는 사람에게 목록으로 보여줄 수 있습니다." },
          { title: "결제는 카페24", body: "결제, 호스팅, 주문 기록은 카페24에 둡니다. 이 작업에서 그것을 바꾸지 않습니다." },
        ],
      },
      {
        title: "한 회사의 전용 시스템",
        items: [
          { title: "직원 로그인과 역할", body: "회사 사람은 자기 역할에 맞는 일만 봅니다." },
          { title: "고객과 현장", body: "고객 목록을 견적, 현장, 메모와 붙여 둘 수 있습니다." },
          { title: "그 회사의 데이터베이스", body: "테이블, 접근 규칙, 저장은 공개 샘플이 아니라 그 회사용으로 둡니다." },
          { title: "영어와 한국어", body: "화면을 두 언어로 읽을 수 있게 만들 수 있습니다." },
        ],
      },
      {
        title: "고침이 따르는 프로그램",
        items: [
          { title: "윈도우 화면을 누르기", body: "내보내기가 없는 프로그램의 클릭을 작성할 수 있습니다. 그 창이 바뀌면 클릭을 다시 맞춥니다." },
          { title: "읽어도 되는 페이지의 가격", body: "상품, 가격, 읽은 시각을 저장할 수 있습니다. 자동 수집을 금하는 사이트는 뺍니다. 페이지가 바뀌면 이어서 고칩니다." },
        ],
      },
    ],
  },
  nav: {
    dashboard: "대시보드",
    clients: "고객",
    inbox: "문의 분류",
    meetings: "회의록",
    documents: "문서·OCR",
    quotes: "견적",
    trades: "직종",
    rates: "단가표",
    integrations: "이메일 연동",
    settings: "AI 키",
  },
  dashboard: {
    title: "워크스페이스",
    subtitle: "반복 사무를 고르세요. SpareHand가 초안을 만들고, 승인은 사람이 합니다.",
    cards: {
      inbox: "문의 분류와 답장 초안",
      meetings: "메모를 할 일로 정리",
      documents: "영수증·서류 추출",
      quotes: "단가표 기반 견적 초안",
    },
  },
  inbox: {
    title: "문의 분류",
    hint: "고객 이메일·문자를 붙여넣으면 긴급도, 유형, 답장 초안, 다음 단계를 만듭니다.",
    placeholder: "문의 내용을 붙여넣으세요…",
    run: "AI로 분류",
    urgency: "긴급도",
    category: "유형",
    draftReply: "답장 초안",
    actions: "추천 다음 단계",
  },
  meetings: {
    title: "회의록",
    hint: "거친 메모나 전사본을 넣으면 요약, 결정사항, 담당자가 정리됩니다.",
    placeholder: "회의 메모를 붙여넣으세요…",
    run: "요약하기",
    summary: "요약",
    decisions: "결정사항",
    actionItems: "할 일",
  },
  documents: {
    title: "문서·OCR",
    hint: "영수증·서류 이미지를 올리면 합계, 세금, 품목을 추출합니다. 반드시 검토하세요.",
    run: "추출",
    drop: "이미지를 놓거나 파일을 선택하세요",
    vendor: "공급처",
    total: "합계",
    gst: "세금",
    lines: "품목",
    tooLarge: "이미지는 4MB 이하여야 합니다.",
    badType: "이미지 파일만 올릴 수 있습니다.",
  },
  quotes: {
    title: "견적 초안",
    hint: "카테고리와 세부 직종을 고르고, 넣을 단가 항목을 선택한 뒤, 필요하면 면적을 넣고 초안을 만듭니다.",
    placeholder: "예: 투룸 아파트 거실 벽·천장 페인트…",
    run: "견적 초안",
    client: "고객명",
    exportPdf: "PDF 초안 다운로드",
    copyDraft: "초안 텍스트 복사",
    areaTitle: "작업 면적",
    areaHint:
      "인테리어는 가로×세로(미터) 또는 총 m²를 입력하세요. 단가가 m²인 항목은 이 면적으로 자동 계산됩니다.",
    lengthM: "가로 (m)",
    widthM: "세로 (m)",
    areaSqm: "또는 총 면적 (m²)",
    areaSqmPlaceholder: "가로×세로를 넣었다면 비워도 됩니다",
    calculatedArea: "적용 면적",
    disclaimerTitle: "초안입니다 — 실제 비용은 달라질 수 있음",
    disclaimerBody:
      "본 견적은 협의용 초안입니다. 현장 실측, 자재, 접근 조건, 변경에 따라 금액이 바뀔 수 있습니다. 복사/PDF에도 같은 고지가 포함됩니다.",
    tradeLabel: "세부 직종",
    tradeHint: "카테고리를 고른 뒤 세부 직종을 선택하세요. 해당 직종의 단가만 보입니다.",
    groupLabel: "카테고리",
    groupHint: "관련 직종을 묶어 둡니다 (예: 실내 마감).",
    selectAllRates: "전체 선택",
    clearRates: "선택 해제",
    ratesSelected: "개 선택",
    noRatesForTrade: "이 직종에 단가가 없습니다. 단가표에서 추가하세요.",
    needRates: "이 직종에서 단가 항목을 하나 이상 선택하세요.",
    subtotalExTax: "소계 (세금 별도)",
    taxLabel: "세금 ({pct}%)",
    totalIncTax: "합계 (세금 포함)",
    statuses: {
      draft: "초안",
      sent: "발송",
      accepted: "수락",
      declined: "거절",
    },
    savedTitle: "저장된 견적",
    savedEmpty: "아직 저장된 견적이 없습니다. 초안을 만든 뒤 저장하세요.",
    filterAll: "전체 상태",
    exportAccepted: "수락 견적 CSV",
    pickClient: "CRM 고객 선택",
    clientManual: "이름 직접 입력…",
    multiTradeHint: "여러 직종 단가를 함께 선택할 수 있습니다.",
    tradesCount: "직종",
    status: "상태",
    saveQuote: "견적 저장",
    assumptions: "가정 체크리스트",
  },
  trades: {
    title: "직종",
    hint: "직종은 카테고리 아래에 둡니다. 회사가 견적 내는 세부 직종을 추가하세요.",
    add: "직종 추가",
    addTitle: "새 직종",
    nameEn: "이름 (영어)",
    nameKo: "이름 (한국어, 선택)",
    group: "카테고리",
    preview: "표시 이름",
    remove: "삭제",
    deleteConfirm: "이 직종을 삭제할까요? 연결된 단가는 다른 직종으로 옮깁니다.",
    resetDefaults: "기본 직종 복원",
    resetConfirm: "직종 목록을 기본 세트로 바꿀까요?",
  },
  rates: {
    title: "단가표",
    hint: "단가는 카테고리 → 세부 직종 순으로 묶여 있습니다. 필터·수정·추가하세요.",
    add: "항목 추가",
    importCsv: "CSV 가져오기",
    exportCsv: "CSV 내보내기",
    code: "코드",
    label: "설명",
    unit: "단위",
    unitPrice: "단가 (세금 별도)",
    trade: "직종",
    filterTrade: "필터",
    allTrades: "전체 직종",
    remove: "삭제",
    resetDefaults: "기본 단가 복원",
    resetConfirm: "단가표를 여러 직종 기본 세트로 바꿀까요?",
    manageTradesHint: "새 직종이 필요하세요?",
  },
  integrations: {
    title: "이메일 연동",
    hint: "고객 새 메일을 SpareHand로 넘기는 간단한 방법입니다. 큰 IT 프로젝트는 필요 없습니다.",
    zapierTitle: "이메일 도구 연결 (Zapier / Make)",
    zapierBody:
      "이미 Zapier나 Make를 쓰신다면, 새 이메일을 SpareHand로 자동 전달할 수 있습니다. IT 담당자(또는 저희)에게 웹훅 주소와 비밀키 설정을 요청하세요.",
    itBoxTitle: "IT 담당자용",
    webhookUrl: "웹훅 URL:",
    webhookHeader: "헤더:",
    webhookTimestamp: "선택(재전송 방어):",
    deferredTitle: "지금은 없어도 됩니다",
    deferredBody:
      "데스크톱 자동화 로봇, 엑셀 실시간 동기화, Monday/ClickUp 대규모 개편은 이 시작용 툴 범위가 아닙니다. 대부분 사장님은 문의·회의·문서·견적부터 시작하시면 됩니다.",
  },
  settings: {
    title: "AI 키 설정",
    hint: "SpareHand는 공통 워크스페이스입니다. AI 두뇌는 각 회사가 쓰는 키로 연결해, 비용과 제공사를 직접 통제합니다.",
    brainTitle: "내 AI 키 연결 (BYOK)",
    brainBody:
      "회사에서 이미 쓰는 AI 제공사(OpenAI 또는 OpenAI 호환)의 API 키를 붙여넣으세요. 회사마다 AI 사용료를 저희가 대신 결제하지 않습니다 — 사용 요금은 각 회사 키로 청구됩니다.",
    apiKey: "API 키",
    model: "모델 이름",
    baseUrl: "API Base URL (선택)",
    baseUrlPlaceholder: "OpenAI면 비워두세요. OpenRouter/Azure 호환 URL도 가능",
    privacyNote:
      "키는 이 브라우저에만 저장되며, 초안 생성 요청 때만 서버로 전달됩니다. 저희 데이터베이스에는 저장하지 않습니다.",
    saveKey: "이 브라우저에 저장",
    clearKey: "키 삭제",
    showKey: "보기",
    hideKey: "숨기기",
    bannerTitle: "실제 AI 초안을 쓰려면 키를 추가하세요",
    bannerBody:
      "키가 없으면 샘플 초안으로 흐름만 보여 줍니다. AI 키 메뉴에서 회사 키를 넣으면 실제 모델이 사용됩니다.",
    bannerCta: "AI 키 설정 열기",
  },
  help: {
    openLabel: "이 페이지 사용법",
    howToUse: "사용 방법",
    tipsTitle: "참고 팁",
    close: "닫기",
    gotIt: "알겠어요",
    dashboard: {
      title: "워크스페이스",
      steps: [
        "오늘 도움이 필요한 사무 업무를 고릅니다.",
        "해당 도구를 열고 페이지의 짧은 안내를 따릅니다.",
        "고객에게 보내기 전에 초안을 꼭 검토합니다.",
      ],
      tips: [
        "문의가 밀렸다면 ‘문의 분류’부터 시작하세요.",
        "견적을 쓰려면 단가표를 먼저 한 번 저장해 두세요.",
      ],
    },
    inbox: {
      title: "문의 분류",
      steps: [
        "고객 이메일이나 문자를 복사합니다.",
        "왼쪽 입력칸에 붙여넣습니다.",
        "‘AI로 분류’를 누르고 잠시 기다립니다.",
        "답장 초안을 수정한 뒤, 평소 쓰던 메일/문자 앱으로 보냅니다.",
      ],
      tips: [
        "지역이나 작업 종류가 있으면 결과가 더 정확해집니다.",
        "“누수”, “긴급” 같은 표현이 있으면 우선순위 판단에 도움이 됩니다.",
      ],
    },
    meetings: {
      title: "회의록",
      steps: [
        "회의 후 거친 메모나 전사본을 붙여넣습니다.",
        "‘요약하기’를 누릅니다.",
        "요약·결정사항·할 일 목록을 확인합니다.",
        "팀 채팅이나 작업 보드에 담당자를 배정합니다.",
      ],
      tips: ["완벽한 문장일 필요 없습니다. 짧은 불릿도 충분합니다."],
    },
    documents: {
      title: "영수증·서류",
      steps: [
        "영수증/청구서를 선명하게 촬영합니다.",
        "이 페이지에 이미지를 올립니다.",
        "‘추출’을 누르고 공급처·합계·세금을 확인합니다.",
        "장부 반영 전에 틀린 숫자를 고칩니다.",
      ],
      tips: [
        "밝은 조명과 평평한 촬영이 정확도를 높입니다.",
        "추출 결과는 초안입니다. 세금 항목은 반드시 재확인하세요.",
      ],
    },
    quotes: {
      title: "견적 초안",
      steps: [
        "카테고리(예: 실내 마감)를 고른 뒤 세부 직종을 선택합니다.",
        "이번 견적에 넣을 단가 항목을 체크합니다.",
        "m² 단가가 있으면 면적을 넣고 작업을 설명합니다.",
        "초안 확인 후 복사 또는 PDF (고지 포함).",
      ],
      tips: [
        "관련 직종은 카테고리로 묶여 있습니다 — ‘직종’에서 세부 직종을 추가하세요.",
        "선택한 단가만 AI에 전달되어 견적이 깔끔해집니다.",
      ],
    },
    clients: {
      title: "고객",
      steps: [
        "자주 견적 내는 고객·현장 주소를 등록합니다.",
        "견적에서 저장한 고객을 고릅니다.",
        "현장이 바뀌면 메모를 갱신합니다.",
      ],
      tips: ["고객 데이터는 브라우저에 저장됩니다. 회사 DB 연동은 고용 빌드에서 가능합니다."],
    },
    trades: {
      title: "직종",
      steps: [
        "카테고리와 세부 직종 기본 목록을 확인합니다.",
        "견적 내는 세부 직종을 알맞은 카테고리 아래에 추가합니다.",
        "저장한 뒤 단가표에서 단가를 붙입니다.",
      ],
      tips: ["한국어 이름은 선택 사항이며, 앱 언어가 한국어일 때 사용됩니다."],
    },
    rates: {
      title: "단가표",
      steps: [
        "직종으로 필터해 목록을 좁힙니다.",
        "인건비·자재 항목을 추가하고, 면적 작업은 단위를 m²로 둡니다.",
        "저장해 견적에서 쓰이게 합니다.",
        "필요하면 CSV로 가져오기/내보내기 합니다.",
      ],
      tips: ["코드는 짧게 (예: PT-WALL) 두면 견적 초안이 깔끔합니다."],
    },
    integrations: {
      title: "이메일 연동",
      steps: [
        "먼저 문의 분류에 메일을 붙여 넣어 쓰세요 — 이메일 연결 없이도 됩니다.",
        "새 메일을 자동으로 받고 싶으면 이 페이지의 Zapier/Make 안내를 사용하세요.",
        "공유 비밀키는 비밀번호처럼 안전하게 보관하세요.",
      ],
      tips: ["대부분의 소규모 팀은 첫날 이메일 연동 없이도 충분합니다."],
    },
    settings: {
      title: "AI 키",
      steps: [
        "AI 제공사(예: OpenAI)에서 API 키를 발급받습니다.",
        "여기에 키를 붙여넣고 팀에서 쓰는 모델을 입력합니다.",
        "OpenRouter 등을 쓰면 선택적으로 Base URL을 넣습니다.",
        "저장한 뒤 문의/견적 도구를 실행하면 회사 키로 초안이 만들어집니다.",
      ],
      tips: [
        "AI 비용은 각 회사가 부담합니다 — SpareHand는 공통 워크스페이스입니다.",
        "공용 PC에서는 작업 후 키를 삭제하세요.",
      ],
    },
  },
  scope: {
    title: "SpareHand가 만드는 것",
    eyebrow: "검토, 설계, 그다음 개발",
    subtitle:
      "회사가 원하는 서비스를 적어 주세요. 만들 수 있는지 판단합니다. 만들 수 있으면 설계하고 개발합니다. 아이디어는 그 회사에만 남습니다.",
    backHome: "홈으로",
    openApp: "샘플 써보기",
    includedTitle: "설계하고 개발할 수 있는 것",
    includedLead: "웹 제품과 사내 시스템으로 판단하고, 설계하고, 직접 개발할 수 있는 범위입니다.",
    notIncludedTitle: "판정에서 한계로 밝힐 것",
    notIncludedLead: "의뢰가 아래에 기대면, 억지로 맞추지 않고 그렇게 말합니다.",
    included: [
      {
        title: "사내 웹 도구",
        body: "팀이 반복하는 요청, 검토, 기록, 승인 흐름을 브라우저에서 만듭니다.",
      },
      {
        title: "카페24 쇼핑몰 화면",
        body: "카페24 상점의 상품 페이지와 직원용 주문 화면. 결제, 호스팅, 주문 기록은 카페24에 둡니다.",
      },
      {
        title: "회사 전용 데이터베이스",
        body: "공개 데모가 아니라, 귀사용 테이블과 접근 규칙을 설계합니다.",
      },
      {
        title: "개발 전의 서비스 설계",
        body: "모듈, 화면, 데이터, 구축 단계를 개발 시작 전에 전달합니다.",
      },
      {
        title: "사람이 확인하는 AI 초안",
        body: "기능에 AI가 들어가면, 결과가 고객에게 가기 전에 사람이 승인합니다.",
      },
    ],
    upkeepTitle: "만들 수 있고, 고침이 따릅니다",
    upkeepLead: "다른 회사의 화면이나 웹사이트를 상대로 동작합니다. 그쪽이 바뀌면 프로그램을 고칩니다.",
    upkeep: [
      {
        title: "윈도우 프로그램을 대신 클릭",
        body: "내보내기가 없는 프로그램의 클릭을 작성할 수 있습니다. 그 창이 바뀌면 클릭을 다시 맞춥니다.",
      },
      {
        title: "웹사이트에서 가격 읽기",
        body: "읽어도 되는 페이지의 가격은 수집할 수 있습니다. 페이지가 바뀌면 수집 프로그램을 고칩니다. 자동 수집을 금하는 사이트는 제외합니다.",
      },
    ],
    notIncluded: [
      {
        title: "Monday·ClickUp 깊은 재구축",
        body: "업무 플랫폼 전체를 복제하는 일은 다른 제품이며, 판정에서 그렇게 말합니다.",
      },
      {
        title: "한 회사의 아이디어를 다른 회사에 보여 주기",
        body: "의뢰는 공개 목록이 아니며, 경쟁사 사례로 재사용하지 않습니다.",
      },
      {
        title: "결제까지 새로 만드는 쇼핑몰",
        body: "카페24의 결제, 세금계산서, 배송 조회를 대체하는 일은 더 큰 구축이며, 판정에서 그렇게 말합니다.",
      },
    ],
    promiseTitle: "우리의 간단한 원칙",
    promiseBody:
      "AI 결과는 모두 초안입니다. 고객에게 보내거나 세무 서류로 쓰기 전에 사람이 반드시 확인합니다.",
    hireTitle: "받게 되는 것",
    hireLead:
      "검토 뒤 비공개 포털로 판정을 전달합니다. 맞는 의뢰에는 서비스 설계안을 전달하고, 이어서 개발합니다.",
    hirePoints: [
      "구현 가능, 조건이 있으면 가능, 또는 맞지 않음",
      "해결할 일, 사용자, 모듈, 화면, 데이터, 구축 단계가 담긴 설계안",
      "맞는 의뢰로 정해지면 SpareHand가 직접 개발",
      "아이디어는 목록에 올리지 않고 다른 회사에 보여 주지 않음",
    ],
  },
  contact: {
    title: "문의하기",
    desc: "짧은 메모를 보내 주시면 이메일로 답합니다. 원하는 서비스를 기밀로 적으려면 의뢰 폼을 사용해 주세요. 아이디어는 비공개 포털에 남습니다.",
    directMail: "또는 직접 메일:",
    name: "이름 또는 회사명",
    namePlaceholder: "이름 / 회사명",
    email: "이메일",
    emailPlaceholder: "you@company.com",
    topicLabel: "문의 유형",
    topicPlaceholder: "주제를 선택하세요…",
    topicOtherLabel: "기타 주제 입력",
    topicOtherPlaceholder: "어떤 문의인지 적어 주세요",
    detailsLabel: "의뢰 내용",
    detailsPlaceholder:
      "업종, 사용 인원, 꼭 필요한 기능, 기존 데이터, 예산 범위, 희망 일정 등을 자유롭게 적어 주세요…",
    send: "메시지 보내기",
    sending: "전송 중…",
    success: "전송되었습니다. 확인 후 이메일로 연락드리겠습니다.",
    error: "전송에 실패했습니다. 아래 메일로 직접 보내 주세요:",
    topics: {
      starter: "만들어 주었으면 하는 서비스",
      standard: "구현 가능한지 묻는 질문",
      complex: "이미 만든 시스템을 확장",
      hire: "SpareHand와 일하기",
      collab: "파트너십",
      other: "기타",
    },
  },
  auth: {
    title: "직원 로그인",
    hint: "데모용 역할 PIN입니다. 실제 보안 로그인이 아닙니다.",
    pin: "PIN",
    signIn: "로그인",
    signOut: "로그아웃",
    badPin: "PIN이 올바르지 않습니다.",
    demoUsers: "데모 계정",
    signedInAs: "로그인",
  },
  clients: {
    title: "고객",
    hint: "고객·현장을 저장해 견적과 연결합니다.",
    add: "고객 추가",
    edit: "수정",
    remove: "삭제",
    name: "이름",
    email: "이메일",
    phone: "전화",
    site: "현장 주소",
    notes: "메모",
    empty: "등록된 고객이 없습니다.",
    deleteConfirm: "이 고객을 삭제할까요?",
  },
  company: {
    title: "회사 · 세금",
    hint: "견적 합계, PDF 브랜딩, 회계 CSV에 사용됩니다.",
    businessName: "상호",
    abn: "사업자번호 / ABN",
    taxRate: "세율 (%)",
    taxRateHint: "데모 기본은 10입니다. 시장에 맞게 바꾸세요.",
    currency: "통화 코드",
    currencyLocale: "숫자 로케일",
    pdfBrandColor: "PDF 브랜드 색",
    save: "회사 설정 저장",
  },
  common: {
    language: "언어",
    theme: "테마",
    themeLight: "라이트",
    themeDark: "다크",
    themeSystem: "시스템",
    loading: "처리 중…",
    copy: "복사",
    copied: "복사됨",
    save: "로컬 저장",
    saved: "저장됨",
    error: "오류가 발생했습니다. API 키를 확인하거나 다시 시도하세요.",
    draftBadge: "초안 — 발송 전 반드시 검토",
    empty: "아직 결과 없음",
    emptyHint: "도구를 실행하면 초안이 여기에 나타납니다.",
    stepInput: "1. 입력",
    stepResult: "2. 초안 검토",
    mode: "모드",
    newItem: "새 항목",
    cancel: "취소",
  },
  portal: portalKo,
};

export const dictionaries: Record<Locale, Dictionary> = {
  "en-AU": enAU,
  ko,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries["en-AU"];
}

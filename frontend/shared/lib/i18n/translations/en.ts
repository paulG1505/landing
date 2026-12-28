export const en = {
  header: {
    homeLabel: "AIworks, go to the home page",
    navLabel: "Main",
    signIn: "Sign in",
    whatsapp: "WhatsApp",
    whatsappMessage: "Hi, I would like to know more about the assistant.",
    nav: {
      demo: "Demo",
      pricing: "Pricing",
    },
  },
  hero: {
    label: "Home",
    lineA: "The work your team does by hand,",
    lineB: "done for you.",
    lineB1: "done",
    lineB2: "for you.",
    lede: "A WhatsApp assistant that answers your customers and logs every decision.",
    cta: "Try the assistant",
    replay: "Watch the sunrise again",
    sampleLabel: "Sample conversation",
    chat: {
      client: "Hi, do you deliver to Cumbayá today?",
      assistant: "Yes, until 6 pm. Shall I hold the order for you?",
      time: "21:47",
    },
  },
  painPoints: {
    heading: "I want to stop",
    todayLabel: "Today",
    withLabel: "With AIworks",
    pickLabel: "Choose what you want to stop doing",
    options: [
      { verb: "answering WhatsApp late", today: "Messages that arrive at night get answered the next day.", withAi: "They are answered on arrival and go to sales with priority." },
      { verb: "reconciling the bank by hand", today: "Someone checks the statement line by line.", withAi: "The system matches everything; you review only what does not add up." },
      { verb: "retyping PDF invoices", today: "Every invoice is typed again. Mistakes show up at month end.", withAi: "They are read on arrival; a person reviews only what is unclear." },
      { verb: "chasing overdue invoices", today: "Someone writes to each customer, one by one, when they can.", withAi: "The system sends the payment reminder; a person handles the replies." },
      { verb: "guessing the real inventory", today: "The spreadsheet and the system say different things.", withAi: "They are reconciled daily; you see only the differences." },
    ],
    serviceNames: ["Automation", "AI assistants", "Document reading", "Integration"],
    other: { label: "Another process? Tell us", message: "Hi, I would like to tell you about a process." },
  },
  homeDemo: {
    headingA: "AI with order,",
    headingB: "not AI in the dark.",
    pickLabel: "Pick a sample business",
    logTitle: "What gets recorded",
    askLabel: "Now you ask it",
    placeholder: "Write as if you were a customer of {name}",
    send: "Send question",
    exampleNote: "{name} · sample company",
    allDemos: "see all demos",
    trust: "A person reviews anything sensitive.",
    trackRecord: "The brand is new; the experience is not: over 7 years solving processes.",
    logTimes: ["10:02", "10:02", "10:02", "10:03"],
    sectors: {
      comercio: {
        label: "Retail",
        question: "Do you have 5 kg bags of rice, and can you deliver today?",
        answer: "Yes, we do. We deliver today from 4 p.m. What is the address?",
        log: [
          { label: "input", text: "Asks about stock and delivery.", kind: "entry" as const },
          { label: "ai", text: "Checks inventory: in stock.", kind: "ai" as const },
          { label: "decision", text: "Offers delivery today.", kind: "ai" as const },
          { label: "record", text: "Order open, address missing.", kind: "entry" as const },
        ],
      },
      salud: {
        label: "Health",
        question: "Is there a general medicine appointment tomorrow?",
        answer: "Yes: at 9:30 or at 11:00. Which do you prefer?",
        log: [
          { label: "input", text: "Asks for a general medicine appointment.", kind: "entry" as const },
          { label: "ai", text: "Checks tomorrow's schedule.", kind: "ai" as const },
          { label: "decision", text: "Offers two open times.", kind: "ai" as const },
          { label: "review", text: "Front desk confirms the appointment.", kind: "human" as const },
        ],
      },
      finanzas: {
        label: "Finance",
        question: "What do I need to open a savings account?",
        answer: "Your ID and a utility bill. Shall I book you at a branch?",
        log: [
          { label: "input", text: "Asks how to open an account.", kind: "entry" as const },
          { label: "ai", text: "Answers with the requirements.", kind: "ai" as const },
          { label: "decision", text: "Offers a branch appointment.", kind: "ai" as const },
          { label: "record", text: "Prospective member noted.", kind: "entry" as const },
        ],
      },
      logistica: {
        label: "Logistics",
        question: "How much does it cost to ship a box to Cuenca?",
        answer: "It depends on the weight. How many kilos does the box weigh?",
        log: [
          { label: "input", text: "Asks for a quote to Cuenca.", kind: "entry" as const },
          { label: "ai", text: "Needs the weight to quote.", kind: "ai" as const },
          { label: "decision", text: "Asks before giving a price.", kind: "ai" as const },
          { label: "record", text: "Quote in progress.", kind: "entry" as const },
        ],
      },
    },
  },
  howWeWork: {
    page: {
      title: "How we work",
      description:
        "Three phases, each ending with something concrete you receive: discovery, architecture and build, and going live.",
    },
    eyebrow: "How we work",
    title: { before: "Three phases.", highlight: "No surprises." },
    phaseLabel: "Phase",
    subtitle:
      "Three phases, each ending with something concrete you receive. If the first one finds nothing worth automating, we tell you and it stops there.",
    deliverableLabel: "You receive",
    phases: [
      {
        number: "01",
        title: "Discovery",
        description:
          "We look at the process where it lives, with the people who run it today. We measure how long it takes and where it breaks.",
        deliverable: "A document with the process as it actually is, which part can be automated and which is better left alone.",
      },
      {
        number: "02",
        title: "Architecture and build",
        description:
          "We design the solution and build it in short increments, so you see it working before it is finished.",
        deliverable: "The system running on your real data, with the human-review rules already defined.",
      },
      {
        number: "03",
        title: "Going live",
        description:
          "We connect it to what you already use, train whoever will operate it, and leave the audit log running.",
        deliverable: "The system in production, the documentation to operate it, and the record of every decision it makes.",
      },
    ],
    stackLabel: "Technologies we work with",
    pause: "Pause",
    resume: "Resume",
  },
  pricing: {
    heading: { before: "Fixed-price assistant.", highlight: "The rest, made to fit." },
    items: [
      {
        label: "Setup · one-time",
        figure: "169",
        amount: "USD 169 + VAT",
        line: "Founder price, first 10 companies. Then USD 600. Ready in 15 business days.",
      },
      {
        label: "Basic plan · monthly",
        figure: "49",
        amount: "USD 49 + VAT per month",
        line: "WhatsApp only. 250 conversations.",
      },
      {
        label: "Growth plan · monthly",
        figure: "89",
        amount: "USD 89 + VAT per month",
        line: "WhatsApp, 750 conversations, plus the chat on your website.",
      },
    ],
    terms: "+ VAT · Meta's messages included · 3-month minimum · Go over and you only pay what Meta charges",
    custom: {
      lead: "Something custom?",
      amount: "Quoted for your process",
      detail: "Prototype in 2 business days.",
      cta: "Let's talk about your process",
      message: "Hi, I'd like to see a prototype of a custom system for my process.",
    },
    note: "3-month minimum. If you go over your plan's conversations, the assistant keeps working: you only pay what Meta charges on top, at Meta's rate and with no surcharge from us.",
    cta: "Get my assistant",
    ctaMessage: "Hi, I'd like the WhatsApp assistant for my business.",
  },
  faq: {
    page: {
      title: "Frequently asked questions",
      description:
        "What it costs, how long it takes, what happens if the AI gets it wrong and what happens to your company's data.",
    },
    eyebrow: "Frequently asked questions",
    title: { before: "What people", highlight: "usually ask us." },
    items: [
      {
        question: "What does it cost?",
        answer:
          "The WhatsApp assistant has a fixed price: a founder setup of USD 169 + VAT and plans from USD 49 + VAT per month (see Pricing). A custom system depends on your process: in 2 business days we show you a working prototype and give you a fixed scope, price and timeline. The 15-minute call is free.",
      },
      {
        question: "How long does it take?",
        answer:
          "The WhatsApp assistant is up and running in 15 business days. For a custom system, in 2 business days we show you a working prototype of your own process and the full system usually takes about 45 days.",
      },
      {
        question: "What if the AI gets it wrong?",
        answer:
          "That is why it does not decide alone on what matters. Sensitive steps go through a person before they execute, and every decision is recorded with its timestamp, so you can see what the system did and correct it.",
      },
      {
        question: "What happens to my company's data?",
        answer:
          "It stays wherever you decide, and we agree on confidentiality when the project starts. We work under Ecuador's data protection law, and the assessment does not need real data for us to tell you whether the process can be automated.",
      },
    ],
  },
  cta: {
    titleA: "What is costing",
    titleB: "you the",
    highlight: "most?",
    description: "15 minutes, free of charge.",
    whatsapp: "Message us on WhatsApp",
    whatsappMessage: "Hi, I'd like to book the 15-minute call.",
  },
  footer: {
    navLabel: "Footer",
    howWeWork: "How we work",
    faq: "Questions",
    privacy: "Privacy",
    portal: "Client portal",
    copyright: "© 2026 AIworks",
  },
  notFound: {
    title: "This page does not exist",
    home: "Go to the home page",
  },
  legal: {
    back: "Back to home",
    privacy: {
      title: "Privacy policy",
      updated: "Last updated: December 23, 2026",
      intro:
        "This policy explains which personal data AIworks receives through this website, what it is used for, and how you can exercise your rights under Ecuador's Organic Law on Personal Data Protection (LOPDP).",
      sections: [
        {
          title: "Who is responsible",
          paragraphs: [
            "AIworks (Ecuadorian tax ID, RUC 1727406223001), a software consultancy based in Quito, Ecuador, is responsible for processing the data described here. You can write to us at {email}.",
          ],
        },
        {
          title: "What data we receive",
          paragraphs: [
            "This website has a chat assistant. If you use it, we keep the conversation and delete it 30 days after its last activity. During that time, authorised members of the AIworks team can read it to follow up on your enquiry and improve the answers. We do not store your IP address in plain form: only a fingerprint that changes every day and is used to limit abuse.",
            "If you ask for a call, the company and job title you give us go into our sales records. If you also leave your phone number in the chat, we keep it in those records to contact you and delete it 90 days after the record was created. We also receive your number if you message us on WhatsApp. Authorised members of the AIworks team can also read WhatsApp conversations with the assistant. By email we receive what you choose to send us: your address and the content of your message.",
            "The website uses no tracking cookies or analytics tools. Your browser stores the language you chose and, while the tab stays open, a chat session identifier, whether you already closed the assistant notice and whether you already saw the opening animation. None of it can identify you.",
          ],
        },
        {
          title: "Appointments in the demonstrations",
          paragraphs: [
            "Some demonstrations on this site let you book, change and cancel a test appointment. In them the assistant asks only for your name and a contact phone number; it does not ask for symptoms, ID numbers or medical data, and we suggest using made-up details.",
            "That data, together with the service, date and time, is kept in an AIworks calendar on Google (Google LLC, in the United States) and on our server, and is deleted every night. The conversation with the demonstration's assistant, where you wrote that data, is deleted 30 days after its last activity. A demonstration creates no real appointment and is not sent to any clinic.",
          ],
        },
        {
          title: "What we use it for",
          paragraphs: [
            "To answer your enquiry, prepare an assessment or a proposal, and follow up on the conversation you started. The legal basis is your consent when you contact us and, if we work together, the performance of the contract.",
            "We do not sell or share your data with third parties. We do not use it to send you advertising you did not ask for.",
          ],
        },
        {
          title: "Where it is kept and for how long",
          paragraphs: [
            "Messages stay in the services you chose to contact us through (Meta's WhatsApp or our email provider), which may process data outside Ecuador. Chat messages are processed by our artificial intelligence provider (Anthropic, in the United States), and our sales records live in Notion; neither uses your data for any other purpose. We keep the company and job title in our sales records for as long as the business relationship lasts or until you ask us to delete them. The conversation in this website's chat is deleted within the period stated above. We keep WhatsApp and email messages for as long as the business relationship lasts or until you ask us to delete them.",
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            "At any time you can ask to access your data, correct it, delete it, object to its processing, or receive it in a portable format. Write to us at {email} and we will reply within 15 days at most.",
            "If you believe we did not handle your request properly, you can contact Ecuador's Superintendency of Personal Data Protection.",
          ],
        },
        {
          title: "Changes to this policy",
          paragraphs: [
            "If this policy changes, we will publish the new version on this same page with its update date.",
          ],
        },
      ],
    },
  },
} as const;

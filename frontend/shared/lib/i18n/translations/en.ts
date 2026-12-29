export const en = {
  meta: {
    home: "AIworks | We build products with AI",
    howWeWork: "How we work | AIworks",
    faq: "Frequently asked questions | AIworks",
    privacy: "Privacy policy | AIworks",
    demo: "Demo | AIworks",
    notFound: "Page not found | AIworks",
  },
  header: {
    homeLabel: "AIworks, go to the home page",
    navLabel: "Main",
    languageLabel: "Language",
    skip: "Skip to content",
    signIn: "Sign in",
    nav: {
      products: "Products",
      howWeWork: "How we work",
      pricing: "Pricing",
    },
  },
  products: {
    label: "Products",
    hero: {
      title: "We build products with AI.",
      body: "The first is ready today. The next one can be yours, designed around the way your business works.",
      cta: "Tell us your idea",
      more: "See what we build",
    },
    assistant: {
      name: "WhatsApp assistant",
      title: "An assistant that runs your WhatsApp.",
      body: "It answers your customers, books their appointments and alerts a person when it matters. Our first product, ready to use.",
      cta: "Try it",
      pricing: "Pricing",
      note: "Sample conversation",
      customer: "Customer",
      assistant: "Assistant",
      messages: ["Anything early tomorrow?", "Yes: 08:00 or 08:30.", "08:00, I'm Ana", "Done, Ana. See you at 08:00."],
    },
    bank: {
      name: "Bank matching",
      title: "A system that reconciles your bank.",
      body: "It matches every deposit with its invoice. You review only what does not add up.",
      note: "Example of what we can build for you",
      cta: "I want something like this",
      head: ["Bank", "Invoice"],
      rows: [
        ["1,240.00", "0412"],
        ["380.50", "0415"],
        ["96.00", "0416"],
        ["2,015.75", "0419"],
      ],
      pending: ["150.00", "Needs a person"],
    },
    invoices: {
      name: "Invoice reader",
      title: "A reader for the invoices you retype.",
      body: "It takes the data out of each PDF on arrival. A person checks only what is unclear.",
      note: "Example of what we can build for you",
      cta: "I want something like this",
      heading: "Invoice",
      fields: [
        ["Supplier", "Papelera Ejemplo"],
        ["Number", "001-0418"],
        ["Date", "12 Dec 2026"],
        ["Subtotal", "84.00"],
        ["Total", "96.60"],
      ],
      result: "Read in full. Nothing to review.",
    },
    idea: {
      name: "Yours",
      title: "And the one you have in mind.",
      body: "Write it in one line. We will tell you if it is worth building.",
      label: "Your idea",
      placeholder: "I need a system that…",
      send: "Send",
      sendNotice: "opens WhatsApp",
      message: "Hi, this is my idea: {idea}",
    },
  },
  approach: {
    heading: "First, a prototype that works.",
    body: "The brand is new. The experience is not: over 7 years solving business processes, now in one small team that designs, builds and runs what it delivers.",
    more: "See the three phases",
    steps: [
      { when: "First call", what: "15 minutes, free of charge" },
      { when: "In 2 business days", what: "A working prototype of your process" },
      { when: "Around day 45", what: "The full system, in use" },
    ],
    stack: {
      heading: "Built with tools we trust in production.",
      body: "We choose each one for the job, and what we build connects to what you already use.",
      layers: [
        { role: "Intelligence", tools: "Claude, OpenAI, LangChain" },
        { role: "What people touch", tools: "Next.js, TypeScript, WhatsApp" },
        { role: "What does the work", tools: "Python, FastAPI, PostgreSQL, n8n" },
        { role: "Where it runs", tools: "Azure, AWS, Docker, Terraform" },
      ],
    },
  },
  howWeWork: {
    page: {
      title: "How we work",
      description:
        "Three phases, each ending with something concrete you receive: discovery, architecture and build, and going live.",
    },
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
  },
  pricing: {
    heading: "The assistant has a fixed price.",
    intro: "Pick a plan and start. A custom product is quoted for your process.",
    tax: "+ VAT",
    items: [
      {
        label: "Setup, one time",
        figure: "169",
        amount: "USD 169 + VAT",
        line: "Founder price for the first 10 companies; USD 600 after that. Ready in 15 business days.",
      },
      {
        label: "Basic plan, monthly",
        figure: "49",
        amount: "USD 49 + VAT per month",
        line: "Your WhatsApp answered, up to 250 conversations. No appointments.",
      },
      {
        label: "Growth plan, monthly",
        figure: "89",
        amount: "USD 89 + VAT per month",
        line: "Up to 750 conversations, appointments in Google Calendar and the chat on your website.",
      },
    ],
    terms: "Prices plus VAT. Meta's messages are included and the minimum term is 3 months. If you go over your plan's conversations, the assistant keeps working: you only pay what Meta charges.",
    custom: {
      lead: "Something custom?",
      amount: "Quoted for your process",
      cta: "Let's talk about your process",
      message: "Hi, I'd like to see a prototype of a custom system for my process.",
    },
    cta: "Get my assistant",
    ctaMessage: "Hi, I'd like the WhatsApp assistant for my business.",
  },
  faq: {
    page: {
      title: "Frequently asked questions",
      description:
        "What it costs, how long it takes, what happens if the AI gets it wrong and what happens to your company's data.",
    },
    title: { before: "What people", highlight: "usually ask us." },
    items: [
      {
        question: "What does it cost?",
        answer:
          "The WhatsApp assistant has a fixed price: a founder setup of USD 169 + VAT and plans from USD 49 + VAT per month; with appointments, USD 89 + VAT (see Pricing). A custom system depends on your process: in 2 business days we show you a working prototype and give you a fixed scope, price and timeline. The 15-minute call is free.",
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
    heading: "What should we build?",
    description: "In 15 minutes, free of charge, you tell us what takes up most of your time and we tell you if it is worth automating.",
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
      updated: "Last updated: December 29, 2026",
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
            "The website uses no tracking cookies or analytics tools. Your browser stores the language you chose and, while the tab stays open, a chat session identifier. None of it can identify you.",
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
            "If you send us a voice message on WhatsApp, Google (the Vertex AI service of Google Cloud) turns it into text so that our assistant or our team can read it and help you. We do not keep the audio: only the text, for the same period as the rest of your messages. Google does not use the audio or the text to train its models. It may keep them in temporary storage for up to 24 hours and, if its automated checks detect possible abuse, for up to 90 days, with possible review by its staff. This may take place outside Ecuador. If you prefer that Google does not process your voice, please write to us instead of sending a voice message. More information: [Google Cloud, data retention](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance) and [abuse monitoring](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/abuse-monitoring).",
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

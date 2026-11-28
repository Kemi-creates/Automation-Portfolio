/* ============================================================
   EDIT THIS FILE ONLY. Everything on the site comes from here.
   ============================================================ */

const SITE = {
  name: "Ukeme Linus",
  role: "AI Automation Builder",
  tagline: "I turn manual business processes into automations that run on their own, saving businesses time and money.",
  location: "Lagos, Nigeria",
  email: "ukemelinus39@gmail.com", // <- replace with your email (keep the quotes)
  photo: "images/me.jpg.jpeg", // upload your photo to an "images" folder with this exact name

  about: [
    "I'm Ukeme, an AI automation builder based in Lagos, Nigeria. I design workflows that take repetitive work off a team's plate and keep running without supervision.",
    "I build in n8n and add AI where it genuinely helps: handling enquiries, reconciling payments, sending alerts and turning messy data into something usable. My background in marketing means I build with the business outcome in mind.",
    "If a process in your business depends on someone remembering to do it, I can probably automate it. Send me a message."
  ],

  services: [
    "Business process automation (n8n, Zapier)",
    "Lead and enquiry handling",
    "Payment and invoice reconciliation",
    "AI assistants and automated replies",
    "Reporting, alerts and notifications",
    "Data and document processing with AI"
  ],

  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ukemeobong-linus" } // <- replace with your LinkedIn link
  ]
};

/* ------------------------------------------------------------
   PROJECTS. Newest first.
   youtube: paste ANY YouTube link (or just the 11-character ID).
   images:  optional, e.g. ["images/lead-flow-1.png"]
   ------------------------------------------------------------ */
const PROJECTS = [
  {
    title: "Lead Scoring & Instant Response for a Real Estate Developer",
    summary: "An enquiry form submission is routed to the right agent and answered in seconds.",
    problem: "Enquiries that arrive on a Friday night usually sit in an inbox until Monday, by which time a ready-to-buy lead has already asked other developers.",
    result: "Demo built on sample data: a hot lead gets a personalised reply within seconds, the right agent gets a Telegram alert with a two-line briefing and a call-within-an-hour flag, and the lead is logged in a pipeline sheet.",
    tools: ["n8n", "AI", "Telegram", "Gmail", "Google Sheets"],
    youtube: "https://youtu.be/6l3uWf09b1I?si=0OC5S182dN0qRMeE",
    images: []
  },
 {
    title: "Listing Content Studio for Estate Agents",
    summary: "One short form turns a property's details into an Instagram caption, a WhatsApp message and a full listing description.",
    problem: "Every new listing means rewriting the same few details three different ways, which can easily eat into entire evening when you have to write different content listing for each property that is different.",
    result: "Demo built on sample data: the agent fills in one form and within seconds all three drafts land in Telegram, ready to review and post. The writing is instructed to use only the details entered, and the tone (friendly, luxury and so on) can be switched per listing.",
    tools: ["n8n", "Gemini", "Telegram"],
    youtube: "",
    images: [
      "images/listing-studio-1.png.png",
      "images/listing-studio-2.png.png",
      "images/listing-studio-3.png.png",
      "images/listing-studio-4.png"
    ]
  }
];

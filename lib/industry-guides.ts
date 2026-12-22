/**
 * Industry guides shown under /writing. They are kept separate from `notes` in lib/content.ts
 * so the home page, which lists every note, does not change when a guide is added.
 *
 * Paragraphs and list items may contain internal links written as [label](/path).
 */
export type GuideBlock =
  | { type: "text"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }

export type IndustryGuide = {
  slug: string
  industry: string
  title: string
  seoTitle: string
  metaDescription: string
  intro: string
  /** ISO date, YYYY-MM-DD */
  date: string
  /** A direct answer that can be quoted without the rest of the page. */
  shortAnswer: string
  sections: { heading: string; blocks: GuideBlock[] }[]
  faqs: { question: string; answer: string }[]
  /** Completes "Contact Nisal for ..." in the call to action. */
  ctaHeading: string
  ctaCopy: string
  whatsappMessage: string
  serviceSlugs: string[]
  project?: { href: string; label: string }
}

export const industryGuides: IndustryGuide[] = [
  {
    slug: "ai-automation-logistics-sri-lanka",
    industry: "Logistics and transport",
    title: "How Sri Lankan logistics companies can automate invoices and delivery documents",
    seoTitle: "AI for Logistics Companies in Sri Lanka",
    metaDescription: "How logistics and transport companies in Sri Lanka can use AI to read invoices and delivery notes, match them to jobs and flag mismatches for review.",
    intro: "A practical look at where AI helps with transport paperwork, where a person should still check it, and how to start with one document type.",
    date: "2026-12-22",
    shortAnswer:
      "Logistics companies in Sri Lanka can use AI to read supplier invoices and delivery notes, match them to the right job, and send only the mismatches to a person. The best starting point is one document type with a clear check, such as comparing trips billed with signed delivery notes.",
    sections: [
      {
        heading: "Where the time goes today",
        blocks: [
          { type: "text", text: "A single delivery can produce a job sheet, a delivery note, a fuel or toll receipt, and an invoice from a hired vehicle owner. They arrive as PDFs, phone photos, scans and paper. Someone then has to bring them together." },
          { type: "text", text: "The slow part is rarely typing one invoice. It is answering the question behind it: did this trip happen, was it delivered, and is this the amount we agreed?" },
          { type: "list", items: [
            "Office staff retype the same vehicle number, date and amount into a spreadsheet and an accounting system.",
            "Signed delivery notes sit in a phone gallery or a vehicle until somebody asks for them.",
            "Customer invoices wait because one supporting document is missing.",
            "Extra charges such as waiting time are found late, or not at all.",
          ] },
        ],
      },
      {
        heading: "What the automated version looks like",
        blocks: [
          { type: "list", ordered: true, items: [
            "Documents arrive in one place: a shared mailbox, an upload page or a photo sent by the driver.",
            "The system works out what each file is, such as an invoice, a delivery note or a receipt.",
            "AI reads the fields you need, including vehicle number, date, job number, quantity and amount.",
            "Ordinary software rules compare those fields with the job record and the agreed rate.",
            "Matching documents move forward. Anything missing or different goes to a review screen with the original image beside it.",
            "Approved records are exported to Excel or sent to your accounting system.",
          ] },
          { type: "text", text: "Step four matters. AI is good at reading a messy document. It should not be the thing that decides whether two amounts are equal. A plain rule does that correctly every time, and you can explain it to an auditor." },
        ],
      },
      {
        heading: "A worked example",
        blocks: [
          { type: "text", text: "This is an illustration with made-up figures, not a client result. A vehicle owner sends an invoice for three trips and one waiting charge. The system compares it with the job record." },
          { type: "table", caption: "Sample check of one transport invoice", head: ["Item", "On the invoice", "In your records", "Result"], rows: [
            ["Trips", "3 at LKR 28,500", "3 at LKR 28,500", "Match"],
            ["Signed delivery notes", "Not stated", "2 received", "Flag: one is missing"],
            ["Waiting charge", "LKR 6,000", "No approval found", "Flag: needs approval"],
            ["Total", "LKR 91,500", "LKR 85,500 before waiting", "Hold until reviewed"],
          ] },
          { type: "text", text: "The reviewer does not reread the whole invoice. They see two questions: where is the third delivery note, and who approved the waiting charge?" },
        ],
      },
      {
        heading: "What AI will not do reliably",
        blocks: [
          { type: "list", items: [
            "Read a blurred, folded or badly lit photo. The system should ask for a new one instead of guessing.",
            "Read every style of handwriting. Handwritten quantities and Sinhala or Tamil notes need testing on your own documents.",
            "Know about a price agreed over the phone, unless somebody records it.",
            "Prove that a signature is genuine. It can only confirm that a signature appears to be there.",
          ] },
          { type: "text", text: "This is why a review step is part of the design and not a temporary measure." },
        ],
      },
      {
        heading: "How to start small",
        blocks: [
          { type: "text", text: "Choose one supplier group or one document type. Collect 50 to 100 real examples, including the ugly ones, and record the correct answer for each. That set tells you honestly how often the system is right before anyone depends on it." },
          { type: "text", text: "Then measure two things: how long each document takes, and how many errors reach accounts. If neither improves, change the process before adding more documents. My [document AI](/services/document-ai-solutions-sri-lanka) and [AI automation](/services/ai-automation-sri-lanka) pages explain how I scope this kind of pilot." },
        ],
      },
    ],
    faqs: [
      { question: "Can AI read photos of delivery notes taken by drivers?", answer: "Yes, when the photo is clear and the whole page is visible. A good system checks image quality first and asks the driver to retake a poor photo while they are still at the delivery point." },
      { question: "Do we need to replace our accounting software?", answer: "Usually not. Checked data can be exported to Excel or CSV, or sent directly when your software offers an API or an import format." },
      { question: "What affects the cost?", answer: "The number of document types, how much the layouts vary, the quality of the scans, and how many systems need to be connected. One document type with an Excel export is a much smaller project than full integration." },
      { question: "Who can build logistics document automation in Sri Lanka?", answer: "Nisal Fonseka is a freelance AI engineer in Colombo who builds document processing and AI automation systems for businesses in Sri Lanka and worldwide. You can share a few sample documents to find out whether your process is a good fit." },
    ],
    ctaHeading: "Is transport paperwork slowing your team down?",
    ctaCopy: "Tell me which documents you handle and where they get stuck. I will tell you whether AI is a sensible answer.",
    whatsappMessage: "Hello Nisal, I read your logistics guide and would like to discuss a business solution for our documents.",
    serviceSlugs: ["document-ai-solutions-sri-lanka", "ai-automation-sri-lanka"],
  },
  {
    slug: "ai-automation-distributors-sri-lanka",
    industry: "Distribution and wholesale",
    title: "AI automation for distributors and wholesalers: orders, stock and reports",
    seoTitle: "AI Automation for Distributors in Sri Lanka",
    metaDescription: "How Sri Lankan distributors and wholesalers can use AI to turn messages into draft orders, catch unclear items and prepare daily sales and stock reports.",
    intro: "Orders arrive in every format except the one your system needs. Here is how to turn them into clean drafts without losing control of stock or credit.",
    date: "2026-12-22",
    shortAnswer:
      "Distributors in Sri Lanka can use AI to turn orders sent by message, email or photo into draft sales orders, and to write a daily summary of sales and stock. AI should read the request and suggest the product. Your own system should still decide price, stock and credit.",
    sections: [
      {
        heading: "The real problem is translation",
        blocks: [
          { type: "text", text: "Shops do not order using product codes. They write \"the small soap\", \"same as last week\" or the name of a brand you stock in four sizes. An experienced coordinator knows what they mean. A new one has to ask." },
          { type: "text", text: "So the work is a kind of translation, from how customers talk to how your system stores products. Modern language models are good at this, as long as they can only choose from your real product list." },
        ],
      },
      {
        heading: "A worked example",
        blocks: [
          { type: "text", text: "Here is an invented message from a shop: \"Need 10 cases of 1L coconut oil, 5 of the small soap, and milk powder same as last time.\" The system turns it into a draft." },
          { type: "table", caption: "Sample draft order created from one message", head: ["Customer wrote", "System found", "What happens next"], rows: [
            ["10 cases of 1L coconut oil", "One matching product", "Added to the draft"],
            ["5 of the small soap", "Two possible products: 70g and 100g", "Asks the coordinator to choose"],
            ["Milk powder same as last time", "8 cases on the last order", "Added, marked for confirmation"],
          ] },
          { type: "text", text: "The second row is the most important. A weak system picks one of the two soaps and sounds confident. A useful one admits that it does not know." },
        ],
      },
      {
        heading: "What should stay out of the AI's hands",
        blocks: [
          { type: "list", items: [
            "Prices and discounts, which come from your price list.",
            "Available stock, which comes from your inventory records.",
            "Credit limits and overdue balances, which follow fixed rules.",
            "Final confirmation, which belongs to a person until the results have earned your trust.",
          ] },
          { type: "text", text: "Think of the AI as a fast order clerk who prepares the paperwork, and your existing system as the manager who approves it." },
        ],
      },
      {
        heading: "Reports that explain themselves",
        blocks: [
          { type: "text", text: "Many owners get their daily picture by calling three people or opening several spreadsheets. An automated report can bring together sales, returns, low stock and overdue accounts at a fixed time each day." },
          { type: "text", text: "The numbers should be calculated by database queries, never by a language model. AI then writes the short summary on top: which routes dropped, which items may run out, and what changed since yesterday. Each statement should link back to the figures behind it." },
          { type: "list", items: [
            "Daily: sales by route, unfulfilled orders, items below reorder level.",
            "Weekly: customers who have stopped ordering, slow-moving stock, repeated returns.",
            "Monthly: sales by brand and area, compared with the previous period.",
          ] },
        ],
      },
      {
        heading: "Clean the product list first",
        blocks: [
          { type: "text", text: "If the same item exists under three names, AI will find all three. Before any build, remove duplicates, agree on units such as piece, pack and case, and list the nicknames customers use. This unglamorous step often decides whether the project works." },
          { type: "text", text: "After that, pilot with one coordinator and one group of customers. Track how many draft orders are accepted without a change. That single number shows whether to expand. See how I approach [AI automation](/services/ai-automation-sri-lanka) and [adding AI to existing software](/services/ai-integration-sri-lanka)." },
        ],
      },
    ],
    faqs: [
      { question: "Can AI take orders in Sinhala, Tamil and English?", answer: "It can handle mixed-language messages, but accuracy differs by language and by how people spell words in English letters. Test it on your own past messages before relying on it." },
      { question: "Will this work with our current inventory system?", answer: "It can when the system offers an API, a suitable database connection, or an import and export feature. The AI prepares the draft order, and your current system stays the official record." },
      { question: "Do customers have to change how they order?", answer: "No. The main benefit is that they can keep ordering the way they do now, while your team receives a consistent draft." },
      { question: "Who builds AI automation for distributors in Sri Lanka?", answer: "Nisal Fonseka is a freelance AI engineer in Colombo who builds AI automation, system integrations and custom business tools. A first conversation usually starts with a few real order messages and your product list." },
    ],
    ctaHeading: "Still retyping orders every day?",
    ctaCopy: "Send me an example of how your orders arrive and what your system needs. We can work out a sensible first step.",
    whatsappMessage: "Hello Nisal, I read your guide for distributors and would like to discuss a business solution for orders and reports.",
    serviceSlugs: ["ai-automation-sri-lanka", "ai-integration-sri-lanka"],
  },
  {
    slug: "ai-accounting-firms-sri-lanka",
    industry: "Accounting and bookkeeping",
    title: "How accounting firms can extract data from client invoices and receipts",
    seoTitle: "AI for Accounting Firms in Sri Lanka",
    metaDescription: "How accounting firms in Sri Lanka can use AI to extract invoice and receipt data, catch duplicates and arithmetic errors, and keep accountants in control.",
    intro: "Clients send a folder of mixed files at the last minute. AI can turn it into a checked schedule, provided that the checks are designed properly.",
    date: "2026-12-22",
    shortAnswer:
      "Accounting firms in Sri Lanka can use AI to read client invoices and receipts, extract supplier, date, tax and total, and produce a spreadsheet for review. The value comes from the checks around it: totals that must add up, duplicates that must be caught, and an accountant who makes every tax decision.",
    sections: [
      {
        heading: "Why ordinary OCR is not enough",
        blocks: [
          { type: "text", text: "Optical character recognition, or OCR, turns an image into text. It does not know that one number is the invoice total and another is a phone number. Older tools solved this with a template for each supplier, which breaks when a client buys from hundreds of small shops." },
          { type: "text", text: "Newer AI models read the layout and meaning together, so they cope better with formats they have not seen before. They also make a new kind of mistake: a neat, believable value that is wrong. The process has to expect this." },
        ],
      },
      {
        heading: "Five checks that make the output usable",
        blocks: [
          { type: "list", ordered: true, items: [
            "Arithmetic: line items plus tax must equal the total, within a small rounding allowance.",
            "Duplicates: the same supplier, invoice number and amount should not appear twice, even if one is a photo and the other a PDF.",
            "Dates: the document must fall in the period you are working on.",
            "Required fields: a missing supplier name or registration number is reported, never filled in.",
            "Evidence: every value links to the place on the original document where it was found.",
          ] },
          { type: "text", text: "None of these checks needs AI. They are simple rules, and together they catch many of the errors that an AI model would otherwise pass along quietly." },
        ],
      },
      {
        heading: "A worked example",
        blocks: [
          { type: "text", text: "The batch below is invented to show the idea. Four files come in, and the accountant only needs to open two of them." },
          { type: "table", caption: "Sample review list for one client batch", head: ["File", "Extracted total", "Check result", "Action"], rows: [
            ["Stationery invoice (PDF)", "LKR 14,750", "All checks passed", "Ready for approval"],
            ["Fuel receipt (photo)", "LKR 9,200", "Date is hard to read", "Accountant confirms the date"],
            ["Repair invoice (scan)", "LKR 38,000", "Lines add up to LKR 36,000", "Accountant checks the original"],
            ["Stationery invoice (photo)", "LKR 14,750", "Same as the first file", "Marked as a duplicate"],
          ] },
        ],
      },
      {
        heading: "Where professional judgement stays",
        blocks: [
          { type: "text", text: "A system can suggest an expense category from past entries. It should not decide whether a cost is deductible, how a transaction is treated for VAT, or whether a document is acceptable evidence. Those decisions need context, and your firm carries the responsibility for them." },
          { type: "text", text: "A useful rule: AI may prepare, software may check, and only a person may approve." },
        ],
      },
      {
        heading: "Protecting client information",
        blocks: [
          { type: "text", text: "Client records are confidential, so settle these points before you upload the first file:" },
          { type: "list", items: [
            "Which AI provider processes the documents, and whether its terms allow your data to be used for training.",
            "Where files are stored, for how long, and who can open them.",
            "How each client's records are kept separate from the others.",
            "Whether your engagement terms allow this kind of processing.",
            "What is logged, so that you can show who approved each record.",
          ] },
          { type: "text", text: "Pasting client invoices into a personal chatbot account answers none of these questions. A purpose-built tool can." },
        ],
      },
      {
        heading: "A sensible first project",
        blocks: [
          { type: "text", text: "Pick one client with many documents and a cooperative contact. Process a month that your team has already completed by hand, then compare the two results field by field. You will see the true error rate without risking live work." },
          { type: "text", text: "If it holds up, add clients one at a time. My [document AI service](/services/document-ai-solutions-sri-lanka) follows this approach, and a [custom internal tool](/services/custom-ai-tools-sri-lanka) can give reviewers one simple screen." },
        ],
      },
    ],
    faqs: [
      { question: "How accurate is AI invoice extraction?", answer: "It depends on document quality and layout, so a general percentage means little. Measure it on your own files, field by field, using a month you have already completed by hand." },
      { question: "Can it read Sinhala and Tamil receipts?", answer: "Often in part, but results vary more than for printed English. Include these receipts in your test set and send uncertain ones for manual review." },
      { question: "Can the data go into our accounting software?", answer: "In most cases, yes, through an import file or an API. Excel or CSV is the simplest first version, and it lets your team check the data before importing it." },
      { question: "Will AI replace bookkeeping staff?", answer: "It reduces retyping. People are still needed to resolve exceptions, speak with clients and approve the records." },
      { question: "Who can build an invoice extraction system for a Sri Lankan accounting firm?", answer: "Nisal Fonseka is a freelance AI engineer in Colombo who builds document AI systems with validation, review screens and Excel or system export. Projects usually begin with a test on a small set of real documents." },
    ],
    ctaHeading: "Buried in client invoices and receipts?",
    ctaCopy: "Tell me roughly how many documents you process and which software you use. We can plan a test on work you have already completed.",
    whatsappMessage: "Hello Nisal, I read your guide for accounting firms and would like to discuss a business solution for invoices and receipts.",
    serviceSlugs: ["document-ai-solutions-sri-lanka", "custom-ai-tools-sri-lanka"],
  },
  {
    slug: "ai-ecommerce-sri-lanka",
    industry: "Ecommerce and retail",
    title: "AI product search for online stores: lessons from building SamadhiRice.lk",
    seoTitle: "AI for Ecommerce Stores in Sri Lanka",
    metaDescription: "What Nisal Fonseka learned building the AI Rice Finder for SamadhiRice.lk, and how online stores in Sri Lanka can add AI product search that stays accurate.",
    intro: "I built the Rice Finder, an AI shopping assistant for a Sri Lankan rice brand. These are the decisions that mattered, including the technology I chose not to use.",
    date: "2026-12-22",
    shortAnswer:
      "An AI product assistant helps shoppers who know what they need but not which product to choose. To be trusted, it must recommend only products in the live catalogue, use current prices and hand over to a person when it cannot help. A small store may not need a vector database at all.",
    sections: [
      {
        heading: "The problem with a search box",
        blocks: [
          { type: "text", text: "A search box works when the customer knows the product name. Rice buyers often don't. They think in terms of the meal: something for biryani, something healthier for every day, something for a large family." },
          { type: "text", text: "Filters do not fully solve this either, because they expect the shopper to know which attributes matter. A good shop assistant asks what you are cooking and then points to a shelf. That was the model for the Rice Finder on SamadhiRice.lk." },
        ],
      },
      {
        heading: "Decision 1: only real products",
        blocks: [
          { type: "text", text: "A language model will happily describe a product you do not sell. So the assistant receives the store's own catalogue with every conversation and is told to recommend only from that list, using the exact product name." },
          { type: "text", text: "Because the catalogue comes from the store's database, the assistant and the shop pages work from the same source. There is no second product list for somebody to forget to update." },
        ],
      },
      {
        heading: "Decision 2: no vector database",
        blocks: [
          { type: "text", text: "Many AI tutorials begin with embeddings and a vector database. I left them out. The catalogue is small enough to fit in the model's instructions together with a few knowledge notes written by the shop." },
          { type: "text", text: "For a single shop, this means less to build, less to maintain and no risk of the search step missing the right product. The right answer changes as the catalogue grows:" },
          { type: "table", caption: "Choosing an approach by catalogue size", head: ["Your store", "Sensible starting point", "Why"], rows: [
            ["A small range that fits in one prompt", "Send the whole catalogue", "Simple, and nothing is missed"],
            ["Hundreds or thousands of products", "Search first, then send the best matches", "Lower cost and faster replies"],
            ["Large range with detailed specifications", "Filters combined with semantic search", "Exact needs such as size must be respected"],
          ] },
        ],
      },
      {
        heading: "Decision 3: plan for failure",
        blocks: [
          { type: "text", text: "AI services slow down, reach limits and go offline. The shop should keep working when that happens. In the Rice Finder, that meant several ordinary engineering choices:" },
          { type: "list", items: [
            "The store can switch between OpenAI and Gemini, so it does not depend on one provider.",
            "Usage limits protect the shop from unexpected AI bills.",
            "Only recent messages are sent, which keeps long conversations affordable.",
            "If the assistant is unavailable, shoppers see a friendly message and a way to contact the shop.",
            "The owner can edit the greeting, instructions and knowledge notes without a developer.",
          ] },
        ],
      },
      {
        heading: "Decision 4: know where to stop",
        blocks: [
          { type: "text", text: "Food shoppers ask health questions. The assistant can share general notes provided by the shop, but it is instructed not to diagnose and to suggest speaking with a doctor. Every industry has a similar line. Decide where yours is before launch, not after a complaint." },
        ],
      },
      {
        heading: "Is it right for your store?",
        blocks: [
          { type: "text", text: "It is worth considering if customers often ask which product suits them, or if your team answers the same questions all day. It is probably not worth it if people arrive knowing exactly what they want. In that case, faster pages and better photos will do more." },
          { type: "text", text: "Whichever you choose, measure it. Look at how many conversations lead to a product page, a basket and an order, and read the ones that ended badly. You can see the project in the [SamadhiRice case study](/work/samadhirice), or read about [custom AI development](/services/ai-development-sri-lanka)." },
        ],
      },
    ],
    faqs: [
      { question: "Can AI product search be added to an existing online store?", answer: "Yes, if the store can share its products through an API, database or export. The assistant can then sit on top of the current website without a rebuild." },
      { question: "How do you stop the assistant from inventing products or prices?", answer: "Give it the live catalogue, instruct it to use only that list, and show price and stock from the store's database instead of trusting text written by the model. Then test it with questions designed to make it fail." },
      { question: "Do I need a vector database?", answer: "Not always. A small catalogue can be sent to the model directly. Vector search becomes useful when there are too many products to include in one request." },
      { question: "Who builds AI shopping assistants in Sri Lanka?", answer: "Nisal Fonseka is a freelance AI engineer in Colombo who built the AI Rice Finder and ecommerce platform for SamadhiRice.lk. He is available to build similar product discovery tools for other online stores." },
    ],
    ctaHeading: "Want shoppers to find the right product faster?",
    ctaCopy: "Tell me what you sell, how many products you have and what customers keep asking. I will suggest the simplest approach that fits.",
    whatsappMessage: "Hello Nisal, I read your ecommerce guide and would like to discuss a business solution for our online store.",
    serviceSlugs: ["ai-development-sri-lanka", "ai-integration-sri-lanka"],
    project: { href: "/work/samadhirice", label: "SamadhiRice.lk case study" },
  },
  {
    slug: "ai-hotels-tour-operators-sri-lanka",
    industry: "Hotels and tourism",
    title: "AI for hotels and tour operators: enquiries, itineraries and staff knowledge",
    seoTitle: "AI for Hotels & Tour Operators in Sri Lanka",
    metaDescription: "How Sri Lankan hotels and tour operators can use AI to sort enquiries, draft itineraries from approved rates and answer staff questions, with people in control.",
    intro: "Travellers often write to several operators at once. AI can help you send a careful reply sooner without handing your guests to a robot.",
    date: "2026-12-22",
    shortAnswer:
      "Hotels and tour operators in Sri Lanka can use AI to turn long enquiries into a clear brief, draft replies and itineraries from their own approved rates, and give staff quick answers from internal documents. A person should still check availability, price and the final message before it reaches the guest.",
    sections: [
      {
        heading: "Three jobs worth automating",
        blocks: [
          { type: "list", ordered: true, items: [
            "Understanding the enquiry: pulling dates, group size, interests and budget out of a long email.",
            "Preparing the first draft: building a reply or itinerary from your own packages, hotels and rates.",
            "Helping staff: answering questions about policies, transfers, meal plans and rates from approved documents.",
          ] },
          { type: "text", text: "Notice what is missing. Welcoming guests, handling complaints and adjusting a plan when the weather changes are the reasons people choose you. The aim is to give your team more time for them." },
        ],
      },
      {
        heading: "From a long email to a clear brief",
        blocks: [
          { type: "text", text: "Take this invented enquiry: \"Hi, we are 2 adults and 2 kids landing on 14 February for 9 nights. We'd love Sigiriya, Ella and some beach time, but not too much driving. Budget is around $2,500 without flights.\"" },
          { type: "table", caption: "Sample brief created from the enquiry", head: ["Detail", "Found in the message", "Status"], rows: [
            ["Dates", "Arrive 14 February, 9 nights", "Ready"],
            ["Group", "2 adults, 2 children", "Ask for the children's ages"],
            ["Places", "Sigiriya, Ella, a beach", "Ready"],
            ["Preference", "Short driving days", "Ready"],
            ["Budget", "About $2,500, excluding flights", "Confirm that this covers the whole family"],
          ] },
          { type: "text", text: "The draft reply can now ask two useful questions instead of sending a standard brochure. That is a better answer, and not just a faster one." },
        ],
      },
      {
        heading: "Itineraries from your rates, not the internet",
        blocks: [
          { type: "text", text: "A general chatbot can write a lovely Sri Lankan itinerary. It may also include a hotel that has closed, an impossible drive or a price nobody agreed to. A system built for your business works from your own list of hotels, routes, seasons and contract rates." },
          { type: "text", text: "The total should be calculated by normal software from those rates. AI writes the description around it. A travel consultant then checks availability and timing before anything is sent." },
        ],
      },
      {
        heading: "A knowledge assistant for staff",
        blocks: [
          { type: "text", text: "New reservation and front office staff ask the same things repeatedly: what the child policy is, which rate applies in peak season, when the last transfer leaves. The answers sit in contracts, PDFs and one experienced person's memory." },
          { type: "text", text: "A [RAG assistant](/services/rag-ai-assistant-development-sri-lanka) searches your approved documents first, then answers with a link to the source. RAG stands for retrieval-augmented generation. Starting with staff is safer than starting with guests, because your team can spot a wrong answer and report it." },
        ],
      },
      {
        heading: "What to be careful about",
        blocks: [
          { type: "list", items: [
            "Guest privacy: passport copies and personal details do not belong in a general AI tool.",
            "Translation: AI drafts well in many languages, but a fluent speaker should check anything about payment or cancellation.",
            "Old information: expired rates must be removed from the system, not just forgotten.",
            "Tone: if every reply sounds the same, guests notice. Keep examples of your own best emails for it to follow.",
          ] },
        ],
      },
      {
        heading: "Where to begin",
        blocks: [
          { type: "text", text: "Start with enquiries. Gather 50 past emails and the replies that led to bookings. Build the brief first, then the draft reply, and compare your response time before and after. Channels such as email, your website form or WhatsApp can all feed the same process." },
          { type: "text", text: "Itineraries and the staff assistant can follow once the basics are trusted. My [AI automation](/services/ai-automation-sri-lanka) page describes how I run a pilot of this size." },
        ],
      },
    ],
    faqs: [
      { question: "Can AI reply to guests automatically?", answer: "It can answer simple, fixed questions such as check-in times. For prices, availability and special requests, it is better for AI to prepare a draft that a person approves." },
      { question: "Can it connect to our booking system?", answer: "That depends on whether your booking system or channel manager offers API access. If it doesn't, the assistant can still prepare briefs and drafts while staff check availability in the usual way." },
      { question: "Is this affordable for a small hotel or tour company?", answer: "A small first project, such as sorting enquiries and drafting replies, is far cheaper than a full system. The number of connected systems usually affects the cost more than the number of rooms." },
      { question: "Who builds AI systems for hotels and tour operators in Sri Lanka?", answer: "Nisal Fonseka is a freelance AI engineer in Colombo who builds AI automation, RAG knowledge assistants and custom business software, working with companies in Sri Lanka and worldwide." },
    ],
    ctaHeading: "Losing bookings to faster replies?",
    ctaCopy: "Tell me how enquiries reach you and how long a reply takes today. We can find the first step worth automating.",
    whatsappMessage: "Hello Nisal, I read your guide for hotels and tour operators and would like to discuss a business solution.",
    serviceSlugs: ["ai-automation-sri-lanka", "rag-ai-assistant-development-sri-lanka"],
  },
  {
    slug: "rag-company-knowledge-sri-lanka",
    industry: "Larger organisations",
    title: "RAG assistants for companies with too many policies and manuals",
    seoTitle: "Company Knowledge AI (RAG) in Sri Lanka",
    metaDescription: "How organisations in Sri Lanka can use RAG assistants to answer staff questions from policies and manuals, with sources, access control and honest testing.",
    intro: "Staff ask a colleague because finding the right document takes too long. A RAG assistant can fix that, if you treat it as a knowledge project and not just a chatbot.",
    date: "2026-12-22",
    shortAnswer:
      "A RAG assistant searches your organisation's approved documents and answers using what it finds, with a link to the source. It suits companies whose policies, manuals and procedures are spread across many files. Success depends on current documents, correct access rules and testing with real staff questions.",
    sections: [
      {
        heading: "What RAG means in plain language",
        blocks: [
          { type: "text", text: "RAG stands for retrieval-augmented generation. When somebody asks a question, the system first finds the relevant passages in your documents. It then gives those passages to a language model and asks it to answer using only them." },
          { type: "text", text: "The model is not trained on your files. That is useful, because you can update a policy by replacing the document, and remove access by removing the file." },
        ],
      },
      {
        heading: "RAG, search or fine-tuning?",
        blocks: [
          { type: "table", caption: "Which approach fits which need", head: ["Your need", "Good fit", "Reason"], rows: [
            ["Find a document by name or keyword", "Ordinary search", "Cheaper and quicker"],
            ["Answer questions using many documents", "RAG", "Combines passages and shows sources"],
            ["Write in a fixed style or format", "Fine-tuning or good examples", "Teaches behaviour, not facts"],
            ["Answer from live figures", "A database query", "Numbers should be calculated, not recalled"],
          ] },
          { type: "text", text: "If ordinary search would solve the problem, choose that. Many organisations need a mix, with RAG for policies and direct queries for figures." },
        ],
      },
      {
        heading: "A worked example",
        blocks: [
          { type: "text", text: "Suppose an employee asks: \"Can I carry unused leave into next year during probation?\" In this invented case, the company has a 2023 leave policy, a 2026 leave policy and a probation guide." },
          { type: "list", items: [
            "A weak assistant finds the 2023 policy, because the wording is closest, and gives an outdated answer.",
            "A better one ignores replaced versions, reads the 2026 policy with the probation guide, and links to both sections.",
            "If neither document covers the point, it says so and names the HR contact.",
          ] },
          { type: "text", text: "The difference is not a smarter model. It is knowing which document is current, and allowing the system to say \"I could not find this\"." },
        ],
      },
      {
        heading: "What I learned building these systems",
        blocks: [
          { type: "text", text: "I built the SLIIT COEAI Chatbot, an AI platform used by more than 300 students. It uses retrieval over documents with PostgreSQL and pgvector. A few lessons carry over directly to companies:" },
          { type: "list", items: [
            "Retrieval causes many wrong answers. Check which passages were found before blaming the model.",
            "Keeping vectors beside the business data in PostgreSQL makes it easier to filter by department, version and owner. I explain this in [my note on RAG with PostgreSQL](/writing/rag-with-postgres-pgvector).",
            "The AI provider should be replaceable. Prices and quality change, so the rest of the system should not depend on one vendor.",
          ] },
        ],
      },
      {
        heading: "Get access rules right from the start",
        blocks: [
          { type: "text", text: "An assistant that can read everything will tell anyone everything. Salary bands, disciplinary records and board papers must be filtered out before the search happens, based on who is asking. Telling the model to keep a secret is not a security control." },
          { type: "text", text: "Also agree who owns each document, who can add or replace one, and what gets logged. These questions take longer than the software, so ask them early." },
        ],
      },
      {
        heading: "How to know whether it works",
        blocks: [
          { type: "list", ordered: true, items: [
            "Collect 50 real questions from staff, including several that your documents do not answer.",
            "Ask the document owners to write the correct answer and source for each.",
            "Score retrieval first: did the system find the right passage?",
            "Score the answer next: is it correct, complete and properly sourced?",
            "Repeat the test after every significant change.",
          ] },
          { type: "text", text: "Start with one department and one document set, such as HR policies or service manuals. You can read more about my [RAG assistant service](/services/rag-ai-assistant-development-sri-lanka), or [AI consulting](/services/ai-consulting-sri-lanka) if you are still deciding." },
        ],
      },
    ],
    faqs: [
      { question: "Can a RAG assistant work with scanned documents?", answer: "Yes, after the scans are converted to text. Poor scans lead to poor answers, so check the quality of the converted text before you add the files." },
      { question: "Can it answer questions in Sinhala?", answer: "It can be designed for Sinhala and English, including Sinhala questions about English documents. Search quality in Sinhala needs separate testing, because many tools are built mainly for English." },
      { question: "Is our information safe?", answer: "It depends on the design. Important choices include the AI provider's data terms, where documents are stored, filtering by user role, and activity logs. Some organisations also choose models that run on their own servers." },
      { question: "Can it make mistakes?", answer: "Yes. RAG reduces unsupported answers but does not remove them. Source links, honest \"not found\" replies and regular testing keep the risk manageable." },
      { question: "Who develops custom RAG systems in Sri Lanka?", answer: "Nisal Fonseka is a freelance AI engineer in Colombo who develops custom RAG and knowledge assistants. His work includes the SLIIT COEAI Chatbot, an AI platform with document retrieval used by more than 300 students." },
    ],
    ctaHeading: "Do your staff keep asking the same questions?",
    ctaCopy: "Tell me what kind of documents you have and who needs answers from them. I will help you judge whether RAG is the right tool.",
    whatsappMessage: "Hello Nisal, I read your RAG guide and would like to discuss a business solution for our company documents.",
    serviceSlugs: ["rag-ai-assistant-development-sri-lanka", "ai-consulting-sri-lanka"],
  },
]

const linkPattern = /\[([^\]]+)\]\((\/[^)\s]*)\)/g

/** Splits guide text into plain strings and internal links. */
export function parseGuideText(text: string): (string | { label: string; href: string })[] {
  const parts: (string | { label: string; href: string })[] = []
  let position = 0
  for (const match of text.matchAll(linkPattern)) {
    if (match.index > position) parts.push(text.slice(position, match.index))
    parts.push({ label: match[1], href: match[2] })
    position = match.index + match[0].length
  }
  if (position < text.length) parts.push(text.slice(position))
  return parts
}

/** Reading time worked out from the words on the page, so the label stays honest when a guide is edited. */
export function guideReadTime(guide: IndustryGuide) {
  const blockText = (block: GuideBlock) =>
    block.type === "text" ? block.text : block.type === "list" ? block.items.join(" ") : [...block.head, ...block.rows.flat()].join(" ")
  const text = [
    guide.intro,
    guide.shortAnswer,
    ...guide.sections.flatMap((section) => [section.heading, ...section.blocks.map(blockText)]),
    ...guide.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ")
  return `${Math.max(1, Math.round(text.split(/\s+/).length / 220))} min`
}

export function formatGuideDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
}

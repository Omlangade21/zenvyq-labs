import { Compass, Globe, Sparkles, Workflow, Code2, type LucideIcon } from "lucide-react";
import type { ProjectStatus } from "./status";

/*
 * Service catalogue: the five approved categories (Phase 2 brief, Part 1.2), in the approved order.
 * `id`s are public URL anchors (/services#id, /contact?service=id). Keep existing ids stable.
 * Fields marked DRAFT in src/data/drafts.ts are new wording awaiting founder approval.
 * Technology chips list only technologies evidenced by this site or the documented projects
 * (Java/Spring Boot removed: AuraVerify is a Flask project; Node.js removed: not evidenced in any project).
 */
export type Service = {
  id: string; n: string; icon: LucideIcon; title: string; short: string; what: string; who: string;
  problems: string[]; useCases: string[]; enquire: string[]; deliverables: string[]; tech: string[]; start: string;
};
export const services: Service[] = [
  { id: "websites", n: "01", icon: Globe, title: "Modern Website Development", start: "I need a website that brings in enquiries",
    short: "Fast, responsive websites that explain what you do and make it easy to get in touch.",
    what: "Websites that explain what your business does, build credibility and make it easy to get in touch.",
    who: "Service businesses, startups, consultants and personal brands that need a site that explains the offer and invites contact.",
    problems: ["Visitors leave without enquiring", "The site looks outdated or isn’t mobile-friendly", "It’s unclear what the business actually does", "Pages load slowly"],
    useCases: ["A first website for a new business or service", "Rebuilding an outdated site so it works properly on phones", "A focused landing page for one offer, with an enquiry form"],
    enquire: ["A new website", "Redesigning or rebuilding an existing site", "A landing page or enquiry flow"],
    deliverables: ["Responsive website", "Page and message structure", "Enquiry and contact flow", "SEO basics and metadata", "Deployment and handover"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { id: "ai", n: "02", icon: Sparkles, title: "AI Solutions", start: "I want AI to take on repetitive work",
    short: "Practical AI in real workflows: assistants, document understanding and integrations.",
    what: "AI used where it genuinely helps, such as answering questions, reading documents, understanding images or assisting routine decisions.",
    who: "Teams handling repetitive questions, documents or lookups that take up time.",
    problems: ["Staff answering the same questions repeatedly", "Information locked inside documents", "Slow first response to enquiries", "Manual review of text and images"],
    useCases: ["An assistant that answers common questions from your own information", "Pulling key details out of documents, forms or images", "Drafting replies or summaries for a person to check before sending"],
    enquire: ["Whether AI suits a specific task", "A chatbot or assistant for your website or team", "Adding AI to a tool you already use"],
    deliverables: ["A scoped use case", "Model or API integration", "A usable interface or chat widget", "Fallbacks for when the AI is unsure", "Documentation"],
    tech: ["Python", "Gemini", "Apple Vision & OCR"] },
  { id: "automation", n: "03", icon: Workflow, title: "Business Automation", start: "My team repeats the same follow-ups",
    short: "Follow-ups, notifications and data hand-offs that run on their own, using the tools you already have.",
    what: "Connecting the tools and workflows a business already uses so routine steps happen on their own.",
    who: "Businesses doing the same follow-ups, data entry and reporting by hand.",
    problems: ["Leads going cold from slow follow-up", "Copying data between tools", "Missed reminders and notifications", "Reports compiled manually every week"],
    useCases: ["Acknowledging every new enquiry straight away", "Moving form or spreadsheet data into the tools you use", "Scheduled reminders and a weekly summary report"],
    enquire: ["Automating one specific repetitive task", "Connecting two tools that don’t talk to each other", "Alerts when something needs attention"],
    deliverables: ["A mapped workflow", "Integrations through APIs", "Scripts and scheduled jobs", "Notifications", "Handover documentation"],
    tech: ["Python", "REST APIs", "Webhooks"] },
  { id: "software", n: "04", icon: Code2, title: "Custom Software Development", start: "My spreadsheets no longer fit the work",
    short: "Dashboards, internal tools and web applications built around how your business works.",
    what: "Web applications with a clean interface, a dependable backend and a data model that fits how your business actually runs.",
    who: "Businesses running processes on spreadsheets, chat threads or tools that no longer fit.",
    problems: ["Work tracked across scattered spreadsheets", "No single view of customers or orders", "Manual hand-offs between people", "Off-the-shelf tools that don’t fit the workflow"],
    useCases: ["An internal dashboard that replaces scattered spreadsheets", "A simple portal for customers or staff", "A small tool built around one specific workflow"],
    enquire: ["A dashboard or internal tool", "A web application or portal", "Extending something you already have"],
    deliverables: ["Frontend interface", "Backend and REST APIs", "Database design", "Login and roles where required", "Documentation"],
    tech: ["Python", "Flask", "Next.js", "Swift / SwiftUI"] },
  { id: "consulting", n: "05", icon: Compass, title: "Technology Consulting & Custom Solutions", start: "I’m not sure what I need yet",
    short: "Independent technical advice before you build or buy, and custom work for what off-the-shelf tools can’t cover.",
    what: "Help choosing a sensible approach before you commit money: what to build, what to buy, and what to leave alone. Where nothing off the shelf fits, we build it.",
    who: "Owners and small teams who know something needs to change but aren’t sure which technology, if any, is the answer.",
    problems: ["Too many tools and no clear recommendation", "Quotes you can’t compare or evaluate", "An idea for AI or automation that hasn’t been scoped", "A need that doesn’t fit any product category"],
    useCases: ["Choosing between a website builder and a custom build", "Reviewing an existing site or system and prioritising fixes", "Scoping an AI or automation idea before committing budget"],
    enquire: ["A technical review", "A scoping session", "A written recommendation"],
    deliverables: ["A clear summary of options", "A recommended approach with trade-offs", "A written scope you can take to any provider", "Custom build where needed"],
    tech: [] },
];

/** Homepage "Problems we solve" (DRAFT copy). Each problem links to the service that addresses it. */
export const problems: { text: string; service: string }[] = [
  { text: "Our website looks dated and doesn’t bring in enquiries.", service: "websites" },
  { text: "We re-type the same information into three different tools.", service: "automation" },
  { text: "Follow-ups only happen when someone remembers.", service: "automation" },
  { text: "We know we should be more digital, but we don’t have the skills in-house.", service: "consulting" },
  { text: "AI could probably help us. We just don’t know where to start.", service: "ai" },
  { text: "Our spreadsheets no longer fit how the business runs.", service: "software" },
];

export const reasons = [
  { title: "Requirements first", text: "We start with your business, customers and constraints before choosing any technology." },
  { title: "The simplest thing that works", text: "If a simpler option fits, we’ll say so rather than sell you something bigger." },
  { title: "Built around your workflow", text: "Solutions are shaped to how you operate, not adapted from a generic template." },
  { title: "Plain-language communication", text: "Agreed scope, clear updates and no surprises about what is being built." },
  { title: "Usable by default", text: "Interfaces people can use without training, and systems that reduce effort." },
  { title: "Room to grow", text: "Clean foundations so a solution can be extended as the business changes." },
];

export const industries = [
  { name: "Healthcare", problem: "Appointment requests and routine questions pile up at the front desk.", solution: "A clear website with an enquiry or booking flow and a simple patient portal.", automation: "Appointment reminders and automatic acknowledgement of new enquiries." },
  { name: "Hospitality", problem: "Enquiries arrive across calls, email and chat, and replies are slow.", solution: "A website built around bookings, menus and enquiries.", automation: "Instant confirmations and routing of enquiries to the right person." },
  { name: "Fitness", problem: "Trial and membership enquiries are followed up inconsistently.", solution: "Landing pages for classes and offers with simple sign-up flows.", automation: "Follow-up messages and reminders for trial sessions and renewals." },
  { name: "Interior & Architecture", problem: "Strong work is hidden behind a weak online presence.", solution: "A visual portfolio site with a structured project enquiry form.", automation: "Enquiry details collected and sent to a shared inbox or sheet." },
  { name: "Education", problem: "Admissions queries and updates are handled manually.", solution: "Course pages, enquiry forms and a lightweight student or parent portal.", automation: "Automated responses to common questions and announcement notifications." },
  { name: "Real Estate", problem: "Leads from many sources are hard to track and follow up.", solution: "Listing pages and enquiry capture that records what each lead wants.", automation: "Lead routing and follow-up reminders." },
  { name: "Professional Services", problem: "Prospects can’t tell what is offered or how to start.", solution: "A clear services site with a simple intake flow.", automation: "Client intake, document collection and status updates." },
  { name: "Startups", problem: "A small team needs a product or site quickly, without over-building.", solution: "An MVP or landing page with a backend that can grow.", automation: "Internal workflows and reporting wired together early." },
];

/** Technologies evidenced by this website and the documented projects. Do not add a technology without evidence. */
export const stack = [
  { group: "Web platform", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Backend & APIs", items: ["Python", "Flask", "REST APIs"] },
  { group: "AI & vision", items: ["Gemini", "Apple Vision", "OCR", "Speech recognition & synthesis"] },
  { group: "Native apps", items: ["Swift", "SwiftUI"] },
];

/** Delivery process (brief, Part 3.1). No durations are promised. */
export const process = [
  { n: "01", title: "Discover", text: "Understand the business, the problem and the outcome you want." },
  { n: "02", title: "Plan", text: "Agree the simplest workable solution and put the scope in writing." },
  { n: "03", title: "Build", text: "Design and develop in small steps, with progress you can see." },
  { n: "04", title: "Refine", text: "Test with real use, fix what’s rough and adjust what doesn’t fit." },
  { n: "05", title: "Deliver", text: "Launch, hand over documentation and agree any support." },
];

/* Project facts come from the founder-supplied site content. They are not independently verified against source repositories.
   Add `url` only when a working public link exists. None of these are presented as paid client engagements. */
export type Project = {
  slug: string; n: string; title: string; category: string; kind: "profiles" | "route" | "assistant"; status: string; type: string; role: string;
  summary: string; overview: string; problem: string; approach: string; built: string[]; tech: string[]; url?: string;
  /** Approved maturity label, assigned only from evidence (Phase C). Omit when not yet verified. */
  maturity?: ProjectStatus;
  /** Shown in the homepage showcase. Bus Route Optimization stays off the homepage until its sources are supplied. */
  featured: boolean;
};
export const projects: Project[] = [
  { slug: "auraverify", n: "01", title: "AuraVerify", category: "Fake Profile Detection System", kind: "profiles", status: "Team project", type: "Team project led by the founder", role: "Project Lead of a technical team of three",
    summary: "A behavioural-analysis system designed to identify suspicious or fake profiles.",
    overview: "A fraudulent-profile detection system built on behavioural analysis, led by Om Langade as Project Lead of a technical team of three.",
    problem: "Fake profiles erode trust on platforms that depend on real users, and they are hard to spot one by one.",
    approach: "Behavioural signals are analysed to flag suspicious profiles, with the work organised through the full software development lifecycle.",
    built: ["Behavioural-analysis detection system", "Python and Flask application", "SDLC activities, development and testing", "Technical documentation"],
    tech: ["Python", "Flask"], featured: true },
  { slug: "bus-route-optimization", n: "02", title: "Bus Route Optimization System", category: "Transit Management", kind: "route", status: "Founder-built project", type: "Founder-built project", role: "Developer",
    summary: "A Python and Flask transit management system for routing, scheduling and tracking.",
    overview: "A transit management system built with Python and Flask, covering routing, scheduling and tracking of buses.",
    problem: "Running a bus network means coordinating routes, timetables and vehicle locations in one place.",
    approach: "A Flask backend exposes REST APIs for the routing, scheduling and tracking logic.",
    built: ["Bus routing", "Scheduling", "Tracking", "REST APIs"],
    tech: ["Python", "Flask", "REST APIs"], featured: false },
  { slug: "macos-ai-assistant", n: "03", title: "Multimodal macOS AI Assistant", category: "Native AI Application", kind: "assistant", status: "In development", type: "Founder-built project, in development", role: "Developer",
    summary: "A native macOS assistant combining voice, camera vision and screen context.",
    overview: "A native macOS AI assistant integrating voice, camera vision and screen intelligence through a modular Swift architecture. Work is ongoing.",
    problem: "Most assistants work from typed text alone and lack context about what the user sees and says.",
    approach: "Voice, camera and screen inputs are processed and combined into one context, which the AI uses to respond.",
    built: ["Voice interaction with speech recognition and synthesis", "Camera and screen context using Apple Vision and OCR", "Multimodal context fusion", "Modular Swift architecture with a capability registry"],
    tech: ["Swift", "SwiftUI", "Gemini", "Apple Vision"], maturity: "in-development", featured: true },
];

/* Previous recruitment roles. They are NOT confirmed open. Set status to "open" only when a role is genuinely being recruited. */
export type Role = { title: string; status: "open" | "previous"; summary: string; tasks: string[]; skills: string[]; terms: string };
export const roles: Role[] = [
  { title: "Lead Research & Growth Intern", status: "previous", terms: "Remote · Flexible part-time · Performance-based commission",
    summary: "Build a focused pipeline of businesses that may benefit from better websites, AI solutions or automation.",
    tasks: ["Research industries and potential client needs", "Verify publicly available business contact information", "Keep lead records accurate and useful", "Share concise research and outreach recommendations"],
    skills: ["Online research and attention to detail", "Basic spreadsheet skills", "Interest in technology, marketing or business development"] },
  { title: "Outreach & Meeting Booking Intern", status: "previous", terms: "Remote · Flexible part-time · Performance-based commission",
    summary: "Help start relevant business conversations, qualify interest and arrange discovery calls for Zenvyq Labs.",
    tasks: ["Research and identify suitable businesses", "Contact prospects through approved professional channels", "Follow up respectfully and maintain an accurate lead tracker", "Coordinate discovery meetings and share context before each call"],
    skills: ["Clear written and spoken communication", "Professional follow-up and organisation", "Comfort with email, spreadsheets and basic business technology"] },
  { title: "Digital Content & Marketing Intern", status: "previous", terms: "Remote · Flexible part-time · Scope and any incentives agreed in writing",
    summary: "Help explain technology services through useful, polished social content and campaign ideas.",
    tasks: ["Support content planning for LinkedIn and Instagram", "Draft educational posts about websites, AI and automation", "Help maintain consistent brand voice and visuals", "Review engagement and suggest practical improvements"],
    skills: ["Clear writing and creative thinking", "Interest in digital marketing and technology", "Familiarity with social platforms; design tools are a plus"] },
];

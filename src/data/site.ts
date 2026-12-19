import { freeTools } from "@/data/freeTools";

// Clear this after production sign-in and sign-up pass end-to-end checks.
export const appUnavailable = true;
export const appStatusPath = "/app-status/";
export const appStatusPageUrl = "https://status.retainr.io/";
export const signupUrl = appUnavailable ? appStatusPath : "https://app.retainr.io/signup";
export const loginUrl = appUnavailable ? appStatusPath : "https://app.retainr.io/login";
export const signupLabel = appUnavailable ? "App status" : "Start free forever";

export const skillsGuide = {
  title: "High-Demand Freelance Skills You Need to Know",
  description:
    "A free 13-page workbook for choosing a valuable skill, packaging a clear offer, validating demand, and building recurring client revenue.",
  landingPath: "/guides/agency-freelancing-skills-you-need-to-know/",
  pdfPath: "/Retainr.io-skills-you-need-to-know.pdf",
  coverPath: "/assets/freelance-skills-guide-cover.webp",
};

export const palette = [
  { name: "Retainr orange", hex: "#FF4D18" },
  { name: "Signal yellow", hex: "#FFD540" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Midnight", hex: "#1d2130" },
  { name: "Ice blue", hex: "#EDF8FD" },
  { name: "Growth green", hex: "#B7CD4B" },
];

export const navLinks = [
  { href: "/method/", label: "Method" },
  { href: "/features/", label: "Features" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/case-studies/", label: "Use Cases" },
  { href: "/tools/", label: "Free Tools" },
  { href: "/blog/", label: "Blog" },
];

export const solutionLinks = [
  { href: "/productize/", label: "Productize Niche Services" },
  { href: "/automation-for-agencies-freelancers/", label: "Automations & Integrations" },
  { href: "/freelance/", label: "Scale Expert Services" },
  { href: "/accelerator/", label: "Build Recurring Revenue" },
  { href: "/billing-and-invoicing-for-web-agencies/", label: "Billing & Invoicing" },
  { href: "/client-onboarding/", label: "Client Onboarding" },
  { href: "/support-ticketing-solution-for-freelancers-and-web-agencies/", label: "Communication & Ticketing" },
  { href: "/white-label-agency-management-software/", label: "White Label Solution" },
  { href: "/client-portal-client-management-software/", label: "Portal Client Management" },
  { href: "/freelancing-dashboard-workflow/", label: "Manage Freelance Workflow" },
  { href: "/team-collaboration/", label: "Team Collaboration" },
  { href: "/saas-for-freelancers-to-sell-online-services/", label: "Sell Online Services" },
  { href: "/income/", label: "Turn Expertise Into Revenue" },
  { href: "/sales-funnels-freelancers/", label: "Sales Funnels & Lead Magnets" },
  { href: "/cafe-productivity/", label: "Cafe Productivity for Indie Creators" },
];

type ResourceLink = {
  href: string;
  label: string;
  newTab?: boolean;
};

export const resourceLinks: ResourceLink[] = [
  { href: "/tools/", label: "All Free Tools" },
  ...freeTools.map((tool) => ({ href: tool.path, label: tool.shortName })),
  { href: "https://www.youtube.com/@Retainr", label: "Tutorial Videos", newTab: true },
  { href: "/help/", label: "Knowledge Base" },
  { href: "/pitch-deck/", label: "Why Retainr?" },
  { href: "/feedback/", label: "Feedback" },
];

export const companyLinks = [
  { href: "/case-studies/", label: "Freelancer Use Cases" },
  { href: "/blog/", label: "Blog" },
  { href: "/brand-assets/", label: "Brand Assets" },
  { href: "/about-retainr/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/manifesto-retainr/", label: "Manifesto" },
  { href: "/privacy-policy/", label: "Privacy" },
  { href: "/terms-conditions/", label: "Terms" },
];

export const testimonials = [
  {
    outcome: "A clearer client command center",
    quote:
      "Client management became simpler, small-team collaboration improved, and the state of each relationship became easier to see.",
    name: "Raul",
    role: "CEO",
  },
  {
    outcome: "More continuity while growing",
    quote:
      "Retainr helped the business keep client relationships active while the operation continued to grow.",
    name: "Hanna",
    role: "Business owner",
  },
  {
    outcome: "Less fragmented communication",
    quote:
      "Client interactions became more efficient and organized once the working context lived in one place.",
    name: "Rajesh",
    role: "Freelancer",
  },
];

export const homeFeatures = [
  {
    title: "Scale Your Expert Brand",
    body:
      "Turn your specialist service into a recognizable brand with a fully white-label experience, branded web app, custom client portal, transparent pricing, and payment flows under your name.",
  },
  {
    title: "Simplify Every Client Interaction",
    body:
      "Bring your team and clients together in one shared space. Chat, share updates, assign tasks, track progress, and keep delivery moving without scattered tools.",
  },
  {
    title: "Gain Insights & Grow Recurring Revenue",
    body:
      "Track orders, upsells, renewals, and performance signals. Connect Retainr with Zapier, webhooks, and analytics to grow without extra manual work.",
  },
];

export const productHighlights = [
  {
    title: "Offer Custom Packages",
    kicker: "Design services for each client need",
    body:
      "Sell retainers, one-off services, trials, monthly plans, and custom packages. Retainr helps you make your expertise easy to buy and easy to deliver.",
    image: "/assets/packages.png",
  },
  {
    title: "Lead-to-Client Made Simple",
    kicker: "Onboarding without the back-and-forth",
    body:
      "Create signup flows that match each offer. Send magic links from calls, emails, webinars, or sales pages so clients land on the right service without confusion.",
    image: "/assets/onboarding.png",
  },
  {
    title: "Hassle-Free Payments",
    kicker: "Sell. Earn. Automate.",
    body:
      "Connect payments to offers, collect orders, and keep the delivery workflow tied to revenue from the first click.",
    image: "/assets/revenue-graph.png",
  },
];

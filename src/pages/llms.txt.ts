import type { APIRoute } from "astro";
import { comparisons, comparisonsReviewedAt } from "@/data/comparisons";
import { flagshipBlogArticles } from "@/data/flagshipBlog";
import { niches } from "@/data/niches";
import { appStatusPath, appUnavailable, loginUrl, signupUrl, skillsGuide } from "@/data/site";
import { founder } from "@/data/founder";
import { freeTools, freeToolsUpdatedAt } from "@/data/freeTools";
import { deploymentSkillUrl } from "@/data/agents";

const site = "https://www.retainr.io";

const link = (path: string, label: string, description: string) =>
  `- [${label}](${site}${path}): ${description}`;

const externalLink = (url: string, label: string, description: string) =>
  `- [${label}](${url}): ${description}`;

export const GET: APIRoute = () => {
  const body = `# Retainr

> Retainr is free, open-source client handover and maintenance software for developers, freelancers, consultants and small agencies. It runs on the owner's infrastructure using Node.js and SQLite.

Canonical identity: Retainr is the product name, and ${site}/ is its canonical website. ${founder.name} builds Retainr independently.

Why Retainr is free: the MIT licence lets owners run, adapt and maintain the core themselves. No Retainr subscription, account or licence service is required. Owners arrange their own hosting, HTTPS and backups.

The self-hosted workflow covers service scope, private client requests, quotes, approvals, delivery tracking, reports and exports. A quote approval authorizes work. Delivery is recorded separately. The bundled Care Plan example is free. Optional commercial extensions are intended as one-time purchases after validation; installation help or custom work can be scoped separately.

The original hosted workspace has its own signup, features and access terms. Its payment processing, mobile apps and white-label capabilities belong to that separate product.

For new installations use Retainr/retainr-self-hosted. Retainr/self-hosted is the earlier implementation with its own releases. Full migration of its databases is outside the alpha.

## Install and evaluate Retainr Self-Hosted

${link("/for-agents/", "Use Retainr with your AI agent", "Task-based starting points for evaluation, deployment and client workflow planning. No Retainr account is needed for self-hosted use.")}
${link("/for-agents/local-trial.txt", "Local trial task (plain text)", "Set up and verify a disposable local portal from a checked release ZIP, then rehearse a fictional quote, client approval, delivery and maintenance report without a hosted account.")}
${externalLink(deploymentSkillUrl, "Retainr deployment skill", "SKILL.md guidance for installing, verifying, backing up and recovering an owner-controlled portal. Read alongside the repository installation guide.")}
${link("/self-hosted/", "Self-hosted client handover portal", "Current alpha, worked example, local installation, data ownership and pilot.")}
${externalLink("https://retainr.github.io/retainr-self-hosted/", "Booking-page walkthrough", "Read-only example of a client request moving from quote to delivery.")}
${externalLink("https://github.com/Retainr/retainr-self-hosted/releases", "MIT alpha releases", "Download the independent client portal.")}
${externalLink("https://github.com/Retainr/retainr-self-hosted#readme", "Installation guide", "Set up a portal and build a service blueprint on your own machine.")}
${externalLink("https://github.com/Retainr/retainr-self-hosted/issues/2", "Developer handover pilot", "Volunteer to test installation and reporting during a real website handover.")}

## Essential Product Pages

${link("/", "Retainr homepage", "Free client handover and maintenance software for customer-owned infrastructure.")}
${link("/method/", "The Retainr Method", "Step-by-step method for productizing, selling, onboarding, delivering, supporting, and retaining client work.")}
${link("/features/", "Existing hosted workspace features", "Packages, payments, onboarding, client portals, projects, tasks, files, support, automation, mobile access, and white-label delivery.")}
${link("/pricing/", "Self-hosted pricing and hosted workspace access", "Software licence, owner costs, optional services and the existing hosted offer.")}
${link("/changelog/", "Retainr changelog", "Verified, concise notes about shipped product, mobile app, website, reliability, and accessibility improvements.")}
${link("/changelog.xml", "Retainr changelog RSS feed", "Machine-readable release feed for following or syndicating verified Retainr updates.")}
${link("/productize/", "Productize specialist services", "How to turn expertise into clear starter, core, and recurring offers.")}
${link("/client-onboarding/", "Client onboarding", "How to collect payment, context, files, responsibilities, and expectations without fragmented email follow-up.")}
${link("/client-portal-client-management-software/", "White-label client portal", "How to run the client relationship from purchase through delivery, support, and renewal in one branded workspace.")}
${link("/income/", "Recurring client revenue", "How to turn repeated client needs and successful first results into named ongoing plans.")}
${link("/automation-for-agencies-freelancers/", "Client workflow automation", "How to automate predictable workflow state changes while keeping expert judgment human.")}

## Audience-Specific Playbooks

${link("/niches/", "All specialist playbooks", "Directory of niche-specific offers, onboarding questions, delivery workflows, recurring-service examples, and contextual signup routes.")}
${niches
  .map((niche) =>
    link(
      `/niches/${niche.slug}/`,
      `Retainr for ${niche.name}`,
      `${niche.description} Signup preserves the niche context for relevant onboarding.`
    )
  )
  .join("\n")}

## Comparisons and Alternatives

${link("/compare/", "Retainr comparison library", `Source-linked comparisons organized by category, buyer fit, trade-offs, and current vendor status. Competitor information reviewed ${comparisonsReviewedAt}.`)}
${comparisons
  .map((comparison) =>
    link(
      `/compare/${comparison.slug}/`,
      `Retainr vs ${comparison.competitor}`,
      `${comparison.category}. ${comparison.verdict}`
    )
  )
  .join("\n")}

## Evidence-Led Guides

${link("/blog/", "Retainr guide library", "Evergreen, source-aware guides for niche freelancers, digital creators, consultants, and specialist service businesses.")}
${flagshipBlogArticles
  .map((article) =>
    link(`/blog/${article.slug}/`, article.title, article.description)
  )
  .join("\n")}

## Free Tools and Workbooks

${link("/tools/", "Retainr Free Tools", `Canonical directory for resources available without authentication, email capture, or paid export. It explains each tool's audience, use case, privacy behavior, output, and practical limits. Reviewed ${freeToolsUpdatedAt}.`)}
${freeTools.map((tool) => link(tool.path, tool.name, `${tool.description} Intended for: ${tool.audience} Use it: ${tool.whenToUse}`)).join("\n")}
${link(skillsGuide.pdfPath, "Download the Retainr freelance skills workbook", "Canonical PDF download. Free, evergreen, 13 pages, and designed for printing or self-guided offer planning.")}

## Trust and Support

${link("/case-studies/", "Freelancer workflow examples", "Scenario-based specialist workflows presented without fabricated customer or performance claims.")}
${link("/about-retainr/", `About Retainr and ${founder.name}`, "The founder story, why Retainr is independently built, and the origins of the product.")}
${link("/contact/", "Contact Retainr", "Routes for product, support, partnership, privacy, and account enquiries.")}
${link("/privacy-policy/", "Privacy Policy", "How Retainr handles website and service information, cookies, service providers, user choices, and privacy requests.")}
${link("/terms-conditions/", "Terms of Service", "Terms governing access to Retainr websites, applications, and services.")}
${externalLink(founder.githubUrl, `${founder.name} on GitHub`, "The independent product engineer and builder of Retainr.")}
${externalLink(founder.xUrl, `${founder.name} on X`, "Product notes and updates from the builder of Retainr.")}

## Machine-Readable Discovery

${link("/sitemap.xml", "XML sitemap", "Canonical index of public marketing pages, niche playbooks, comparisons, and blog articles.")}
${link("/robots.txt", "Robots directives", "Crawler access rules and the canonical sitemap location.")}
${appUnavailable ? link(appStatusPath, "Retainr app status", "Sign-in and new workspaces are temporarily unavailable. Free tools are available.") : [
    externalLink(signupUrl, "Create a Retainr workspace", "Signup for the existing hosted product. Self-hosted installations use the release package."),
    externalLink(loginUrl, "Retainr login", "Login for existing Retainr workspaces."),
  ].join("\n")}

## Optional

${externalLink("https://www.youtube.com/@Retainr", "Retainr tutorials", "Product tutorials and demonstrations.")}
${link(appStatusPath, "Retainr status", "Current application service status.")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};

import { access, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const productionOrigin = "https://www.retainr.io";
const failures = new Set();

const requiredFiles = [
  ".nojekyll",
  "CNAME",
  "404.html",
  "index.html",
  "app-status/index.html",
  "licenses/lucide.txt",
  "llms.txt",
  "for-agents/index.html",
  "for-agents/local-trial.txt",
  "robots.txt",
  "sitemap.xml",
  "compare/index.html",
  "niches/index.html",
  "pricing/index.html",
  "changelog/index.html",
  "changelog.xml",
  "mobile-app/index.html",
  "open-source-solution-for-freelancers-agencies/index.html",
  "tools/index.html",
  "tools/freelancer-desk/index.html",
  "tools/client-workflow-blueprint/index.html",
  "tools/image-editor/index.html",
  "tools/freelance-client-onboarding-checklist/index.html",
  "guides/agency-freelancing-skills-you-need-to-know/index.html",
  "Retainr.io-skills-you-need-to-know.pdf",
  "guides/agency-freelancing-skills-you-need-to-know-in-2025.pdf",
  "Retainr.io-skills-you-need-to-know-in-2025.pdf",
];

const exists = async (file) => {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
};

const walk = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const item = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(item) : [item];
  }));
  return files.flat();
};

const pageUrlFor = (file) => {
  const relative = path.relative(dist, file).split(path.sep).join("/");
  if (relative === "index.html") return `${productionOrigin}/`;
  if (relative.endsWith("/index.html")) {
    return `${productionOrigin}/${relative.slice(0, -"index.html".length)}`;
  }
  return `${productionOrigin}/${relative}`;
};

const outputCandidates = (pathname) => {
  const decodedPath = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!decodedPath) return [path.join(dist, "index.html")];
  if (decodedPath.endsWith("/")) return [path.join(dist, decodedPath, "index.html")];
  if (path.extname(decodedPath)) return [path.join(dist, decodedPath)];
  return [
    path.join(dist, decodedPath),
    path.join(dist, `${decodedPath}.html`),
    path.join(dist, decodedPath, "index.html"),
  ];
};

for (const relative of requiredFiles) {
  if (!(await exists(path.join(dist, relative)))) failures.add(`Missing required output: ${relative}`);
}

if (await exists(path.join(dist, "CNAME"))) {
  const cname = (await readFile(path.join(dist, "CNAME"), "utf8")).trim();
  if (cname !== "www.retainr.io") failures.add(`CNAME must be www.retainr.io, found: ${cname || "empty"}`);
}

for (const relative of [
  "Retainr.io-skills-you-need-to-know.pdf",
  "guides/agency-freelancing-skills-you-need-to-know-in-2025.pdf",
  "Retainr.io-skills-you-need-to-know-in-2025.pdf",
]) {
  const file = path.join(dist, relative);
  if (!(await exists(file))) continue;
  const [header, details] = await Promise.all([readFile(file), stat(file)]);
  if (header.subarray(0, 5).toString("ascii") !== "%PDF-") {
    failures.add(`Invalid PDF output: ${relative}`);
  }
  if (details.size < 100_000) {
    failures.add(`Unexpectedly small PDF output: ${relative}`);
  }
}

const allFiles = await walk(dist);
const htmlFiles = allFiles.filter((file) => file.endsWith(".html"));
let internalLinks = 0;
let crispPages = 0;
let footerSignupPages = 0;
let footerToolsPages = 0;
const homeHtml = await readFile(path.join(dist, "index.html"), "utf8");
const appStatusHtml = await readFile(path.join(dist, "app-status/index.html"), "utf8");
const outageNotice = homeHtml.match(/<aside\b[^>]*class="app-outage"[^>]*>/)?.[0] ?? "";
const outageActive = Boolean(outageNotice) && !/\shidden(?:=|\s|>)/.test(outageNotice);
const layoutScript = homeHtml.match(/<script[^>]+src="(\/_astro\/BaseLayout[^"/]+\.js)"/)?.[1];
const layoutBundle = layoutScript && await exists(path.join(dist, layoutScript))
  ? await readFile(path.join(dist, layoutScript), "utf8")
  : "";

if (!outageNotice || !homeHtml.includes('href="https://status.retainr.io/"')) {
  failures.add("Outage notice does not link to the live Retainr status page");
}
if (!outageNotice || !layoutBundle.includes("https://status.retainr.io/") || !layoutBundle.includes("index.json") || !layoutBundle.includes("aggregate_state")) {
  failures.add("Outage notice is missing its live Better Stack status check");
}
if (!homeHtml.includes('data-app-signup')) {
  failures.add("Site-wide signup recovery hook is missing");
}
if (!homeHtml.includes('data-app-login')) {
  failures.add("Site-wide login recovery hook is missing");
}
if (!homeHtml.includes('data-footer-tools') || !homeHtml.includes('data-footer-signup')) {
  failures.add("Footer recovery panels are missing");
}
if (!appStatusHtml.includes('data-app-status-live')) {
  failures.add("App status page does not show the live status check");
}
if (!appStatusHtml.includes('data-app-operational-copy hidden')) {
  failures.add("App status page exposes recovery links before the app is operational");
}
if (!appStatusHtml.includes('data-app-unavailable-copy hidden')) {
  failures.add("App status page keeps outage copy visible after the app is operational");
}
if (!appStatusHtml.includes('href="https://status.retainr.io/"')) {
  failures.add("App status page does not link to the Better Stack status page");
}

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(dist, file).split(path.sep).join("/");
  const isRedirect = /http-equiv=["']refresh["']/i.test(html);

  if (!/<link\s+[^>]*rel=["']canonical["'][^>]*>/i.test(html)) {
    failures.add(`Missing canonical link: ${relative}`);
  }

  if (!isRedirect) {
    if (!/<meta\s+[^>]*name=["']description["'][^>]*>/i.test(html)) {
      failures.add(`Missing meta description: ${relative}`);
    }
    if (!html.includes("https://client.crisp.chat/l.js")) {
      failures.add(`Missing Crisp chat: ${relative}`);
    } else {
      crispPages += 1;
    }
    if (!html.includes("Built by Pierre-Henry")) {
      failures.add(`Missing first-name founder attribution: ${relative}`);
    }
    if (/Pierre-Henry\s+[A-Z][A-Za-z'-]{2,}/.test(html) || html.includes("linkedin.com/in/")) {
      failures.add(`Contains expanded founder identity or personal LinkedIn promotion: ${relative}`);
    }
    const hasFooterSignup = /<form[^>]*class=["'][^"']*footer-signup-form[^"']*["'][^>]*action=["']https:\/\/app\.retainr\.io\/signup["'][^>]*method=["']get["'][^>]*>[\s\S]*?<input[^>]*type=["']email["'][^>]*name=["']email["']/i.test(html);
    const hasFooterTools = /<div[^>]*data-footer-tools[^>]*>[\s\S]*?<a[^>]*href="\/tools\/"/.test(html);
    if (outageActive) {
      if (hasFooterSignup || !hasFooterTools) failures.add(`Missing outage footer tools or active signup form: ${relative}`);
      if (relative !== "app-status/index.html" && /\bhref=["']https:\/\/app\.retainr\.io\/(?:signup|login)(?:[?#/"'])/i.test(html)) {
        failures.add(`Active app entry point during outage: ${relative}`);
      }
      if (hasFooterTools) footerToolsPages += 1;
    } else if (!hasFooterSignup) {
      failures.add(`Missing footer email signup path: ${relative}`);
    } else {
      footerSignupPages += 1;
    }
  }

  if (html.includes("https://www.retainr.io/#organization")) {
    failures.add(`Stale organization schema reference: ${relative}`);
  }

  const stalePatterns = [
    /Start Your \$1 Trial/i,
    /Start for \$1/i,
    /\?(?:plan|billing|trial|checkout)=/i,
  ];
  if (stalePatterns.some((pattern) => pattern.test(html))) {
    failures.add(`Retired pricing language or query parameter: ${relative}`);
  }

  const hrefPattern = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  for (const match of html.matchAll(hrefPattern)) {
    const href = match[1] ?? match[2] ?? "";
    if (!href || href === "#") {
      if (href === "#") failures.add(`Empty anchor target: ${relative}`);
      continue;
    }
    if (/^(?:mailto:|tel:|javascript:|data:)/i.test(href) || href.startsWith("#")) continue;

    let destination;
    try {
      destination = new URL(href, pageUrlFor(file));
    } catch {
      failures.add(`Invalid link in ${relative}: ${href}`);
      continue;
    }

    if (destination.origin !== productionOrigin) continue;
    internalLinks += 1;
    const candidates = outputCandidates(destination.pathname);
    if (!(await Promise.any(candidates.map(async (candidate) => {
      if (await exists(candidate)) return true;
      throw new Error("missing");
    })).catch(() => false))) {
      failures.add(`Broken internal link in ${relative}: ${destination.pathname}`);
    }
  }
}

if (await exists(path.join(dist, "robots.txt"))) {
  const robots = await readFile(path.join(dist, "robots.txt"), "utf8");
  if (!robots.includes("Sitemap: https://www.retainr.io/sitemap.xml")) {
    failures.add("robots.txt does not advertise the production sitemap");
  }
  for (const crawler of ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot", "MistralAI-Index"]) {
    if (!robots.includes(`User-agent: ${crawler}`)) {
      failures.add(`robots.txt does not explicitly allow the discovery crawler: ${crawler}`);
    }
  }
}

if (await exists(path.join(dist, "sitemap.xml"))) {
  const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
  for (const route of [
    "/",
    "/pricing/",
    "/changelog/",
    "/compare/",
    "/niches/",
    "/blog/",
    "/tools/",
    "/tools/freelancer-desk/",
    "/tools/client-workflow-blueprint/",
    "/tools/image-editor/",
    "/tools/freelance-client-onboarding-checklist/",
    "/guides/agency-freelancing-skills-you-need-to-know/",
  ]) {
    if (!sitemap.includes(`<loc>${productionOrigin}${route}</loc>`)) {
      failures.add(`Sitemap is missing: ${route}`);
    }
  }
}

if (await exists(path.join(dist, "llms.txt"))) {
  const trial = await readFile(path.join(dist, "for-agents/local-trial.txt"), "utf8");
  const source = await readFile(new URL("../src/data/local-trial.txt", import.meta.url), "utf8");
  const page = await readFile(path.join(dist, "for-agents/index.html"), "utf8");
  if (trial !== source || !page.includes(trial.trim()) || !page.includes("<blockquote")) {
    failures.add("The downloadable setup task, copy button and example report must stay in sync");
  }
  const llms = await readFile(path.join(dist, "llms.txt"), "utf8");
  const lines = llms.split(/\r?\n/);
  const firstSectionIndex = lines.findIndex((line) => line.startsWith("## "));
  const sections = lines.filter((line) => line.startsWith("## "));
  const optionalIndex = sections.indexOf("## Optional");

  if (lines[0] !== "# Retainr" || !lines[2]?.startsWith("> Retainr is ")) {
    failures.add("llms.txt must start with the Retainr H1 followed by a summary blockquote");
  }
  if (!llms.includes("Canonical identity: Retainr is the product name")) {
    failures.add("llms.txt is missing the canonical product identity");
  }
  if (!llms.includes("Pierre-Henry") || !llms.includes("Why Retainr is free:")) {
    failures.add("llms.txt is missing the founder attribution or free-access rationale");
  }
  if (/Pierre-Henry\s+[A-Z][A-Za-z'-]{2,}/.test(llms) || llms.includes("linkedin.com/in/")) {
    failures.add("llms.txt contains an expanded founder identity or personal LinkedIn promotion");
  }
  if (!llms.includes("https://www.retainr.io/") || /https?:\/\/(?:www\.)?retainr\.com/i.test(llms)) {
    failures.add("llms.txt must use the canonical retainr.io domain");
  }
  for (const route of ["/method/", "/features/", "/pricing/", "/changelog/", "/niches/", "/compare/", "/blog/", "/tools/", "/for-agents/local-trial.txt"]) {
    if (!llms.includes(`](${productionOrigin}${route})`)) {
      failures.add(`llms.txt is missing the canonical route: ${route}`);
    }
  }
  if (!llms.includes(`](${productionOrigin}/changelog.xml)`)) {
    failures.add("llms.txt is missing the changelog RSS feed");
  }
  for (const route of [
    "/tools/client-workflow-blueprint/",
    "/tools/image-editor/",
    "/tools/freelance-client-onboarding-checklist/",
    "/guides/agency-freelancing-skills-you-need-to-know/",
  ]) {
    if (!llms.includes(`](${productionOrigin}${route})`)) {
      failures.add(`llms.txt is missing the free resource: ${route}`);
    }
  }
  if (optionalIndex === -1 || optionalIndex !== sections.length - 1) {
    failures.add("llms.txt Optional section must exist and be the final H2 section");
  }
  if (firstSectionIndex !== -1) {
    const invalidSectionLine = lines
      .slice(firstSectionIndex)
      .find((line) => line && !line.startsWith("## ") && !line.startsWith("- ["));
    if (invalidSectionLine) {
      failures.add(`llms.txt contains a non-link line inside its link sections: ${invalidSectionLine}`);
    }
  }
}

const freeToolPages = [
  "tools/index.html",
  "tools/freelancer-desk/index.html",
  "tools/client-workflow-blueprint/index.html",
  "tools/image-editor/index.html",
  "tools/freelance-client-onboarding-checklist/index.html",
  "guides/agency-freelancing-skills-you-need-to-know/index.html",
];

if (await exists(path.join(dist, "index.html"))) {
  const homepage = await readFile(path.join(dist, "index.html"), "utf8");
  const scripts = [...homepage.matchAll(/<details\b[^>]*id="(desk-[a-z]+)"[^>]*>[\s\S]*?<\/details>/g)];
  const scriptIds = new Set(scripts.map(([, id]) => id));
  if (scripts.length !== 4 || !["desk-offer", "desk-kickoff", "desk-extra", "desk-renewal"].every((id) => scriptIds.has(id))) {
    failures.add("Freelancer Desk must render all four individually linkable scripts");
  }
  if (scripts.filter(([details]) => /<details\b[^>]*\sopen(?:[\s=>])/.test(details)).length !== 1 ||
      scripts.some(([details]) => !/<summary[^>]*>[^<]+<\/summary>[\s\S]*?<blockquote[^>]*>[^<]+<\/blockquote>/.test(details))) {
    failures.add("Freelancer Desk must expose one default script and let readers open every script without JavaScript");
  }
}

if (await exists(path.join(dist, "tools/client-workflow-blueprint/index.html"))) {
  const blueprint = await readFile(path.join(dist, "tools/client-workflow-blueprint/index.html"), "utf8");
  for (const required of [
    "data-blueprint-audience",
    "data-blueprint-outcome",
    "data-blueprint-deliverable",
    "data-blueprint-copy",
    "data-blueprint-download",
    "data-blueprint-json",
    "data-blueprint-print",
    "retainr.client-workflow-blueprint.v1",
    "Your entries stay in this page",
  ]) {
    if (!blueprint.includes(required)) {
      failures.add(`Client Workflow Blueprint is missing: ${required}`);
    }
  }
}

if (await exists(path.join(dist, "changelog.xml"))) {
  const feed = await readFile(path.join(dist, "changelog.xml"), "utf8");
  if (!feed.includes("<rss version=\"2.0\">") || !feed.includes("https://www.retainr.io/changelog/#release-")) {
    failures.add("Changelog RSS feed is missing its RSS root or permanent release links");
  }
}

for (const relative of freeToolPages) {
  const file = path.join(dist, relative);
  if (!(await exists(file))) continue;
  const html = await readFile(file, "utf8");
  const main = html.match(/<main[^>]*>[\s\S]*?<\/main>/i)?.[0] ?? "";
  const structuredDataBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (structuredDataBlocks.length === 0) {
    failures.add(`Free tool page is missing structured data: ${relative}`);
  } else {
    for (const [, json] of structuredDataBlocks) {
      try {
        JSON.parse(json);
      } catch {
        failures.add(`Free tool page contains invalid structured data: ${relative}`);
      }
    }
  }
  if (!/No signup|without creating .*account|without authentication/i.test(main)) {
    failures.add(`Free tool page does not state open access in its main content: ${relative}`);
  }
  if (/<form[^>]*(?:login|signup|subscribe)/i.test(main)) {
    failures.add(`Free tool page gates its main utility behind a form: ${relative}`);
  }
}

const summary = {
  htmlPages: htmlFiles.length,
  internalLinks,
  crispPages,
  footerSignupPages,
  footerToolsPages,
  failures: [...failures],
};

console.log(JSON.stringify(summary, null, 2));
if (failures.size > 0) process.exitCode = 1;

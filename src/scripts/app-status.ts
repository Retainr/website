const STATUS_PAGE_URL = "https://status.retainr.io/";
const STATUS_API_URL = `${STATUS_PAGE_URL}index.json`;
const REFRESH_INTERVAL_MS = 60_000;
const REQUEST_TIMEOUT_MS = 10_000;
const APP_SIGNUP_URL = "https://app.retainr.io/signup";
const APP_LOGIN_URL = "https://app.retainr.io/login";
const APP_STATUS_PATH = "/app-status/";

type StatusResource = {
  type?: string;
  attributes?: {
    public_name?: string;
    status?: string;
  };
};

type StatusPagePayload = {
  data?: {
    attributes?: {
      aggregate_state?: string;
    };
  };
  included?: StatusResource[];
};

type AppStatus = "operational" | "unavailable" | "unmonitored" | "unknown";

const getAppStatus = (payload: unknown): AppStatus => {
  if (!payload || typeof payload !== "object") return "unknown";

  const statusPage = payload as StatusPagePayload;
  const aggregateState = statusPage.data?.attributes?.aggregate_state;
  if (typeof aggregateState !== "string") return "unknown";

  const appResources = (statusPage.included ?? []).filter((resource) => {
    if (resource.type !== "status_page_resource") return false;
    const name = (resource.attributes?.public_name ?? "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim()
      .toLowerCase();
    return ["app", "api", "dashboard", "retainr app", "retainr api", "retainr dashboard"].includes(name);
  });

  if (appResources.length > 0) {
    const appStatuses = appResources.map((resource) => resource.attributes?.status);
    if (appStatuses.some((status) => ["downtime", "degraded", "maintenance"].includes(status ?? ""))) {
      return "unavailable";
    }
    const names = appResources.map((resource) => (resource.attributes?.public_name ?? "")
      .replace(/[^\p{L}\p{N}]+/gu, " ").trim().toLowerCase());
    const hasApp = names.some((name) => ["app", "dashboard", "retainr app", "retainr dashboard"].includes(name));
    const hasApi = names.some((name) => ["api", "retainr api"].includes(name));
    if (hasApp && hasApi && appStatuses.every((status) => status === "operational")) return "operational";
    return "unmonitored";
  }

  if (["downtime", "degraded", "maintenance"].includes(aggregateState)) return "unavailable";
  return "unknown";
};

const withDestination = (href: string, destination: string): string => {
  const source = new URL(href, window.location.origin);
  const target = new URL(destination);
  target.search = source.search;
  target.hash = source.hash;
  return target.toString();
};

const getFallbackHref = (link: HTMLAnchorElement): string => {
  const currentHref = link.getAttribute("href") ?? "";
  if (link.dataset.appFallbackHref) return link.dataset.appFallbackHref;
  if (currentHref.startsWith(APP_STATUS_PATH)) return currentHref;
  if (currentHref.startsWith(APP_SIGNUP_URL) || currentHref.startsWith(APP_LOGIN_URL)) {
    const current = new URL(currentHref);
    return `${APP_STATUS_PATH}${current.search}${current.hash}`;
  }
  return APP_STATUS_PATH;
};

const updateAppAccess = (operational: boolean): void => {
  const signupLinks = document.querySelectorAll<HTMLAnchorElement>(
    `[data-app-signup], a[href^="${APP_SIGNUP_URL}"]`,
  );
  const loginLinks = document.querySelectorAll<HTMLAnchorElement>(
    `[data-app-login], a[href^="${APP_LOGIN_URL}"]`,
  );
  const signupForms = document.querySelectorAll<HTMLFormElement>("[data-app-signup-form]");
  const footerTools = document.querySelector<HTMLElement>("[data-footer-tools]");
  const footerSignup = document.querySelector<HTMLElement>("[data-footer-signup]");

  signupLinks.forEach((link) => {
    const fallbackHref = getFallbackHref(link);
    link.dataset.appEntry = "true";
    link.dataset.appFallbackHref = fallbackHref;
    link.href = operational ? withDestination(fallbackHref, APP_SIGNUP_URL) : fallbackHref;
    const label = link.dataset.appSignupLabel;
    const fallbackLabel = link.dataset.appFallbackLabel ?? link.textContent ?? "";
    link.dataset.appFallbackLabel = fallbackLabel;
    if (label) link.textContent = operational ? label : fallbackLabel;
  });

  loginLinks.forEach((link) => {
    link.dataset.appLogin = "true";
    link.hidden = !operational;
    const fallbackHref = getFallbackHref(link);
    link.dataset.appFallbackHref = fallbackHref;
    link.href = operational ? withDestination(fallbackHref, APP_LOGIN_URL) : fallbackHref;
  });
  signupForms.forEach((form) => {
    form.action = operational ? APP_SIGNUP_URL : APP_STATUS_PATH;
  });
  if (footerTools) footerTools.hidden = operational;
  if (footerSignup) footerSignup.hidden = !operational;
};

const updateStatus = (appStatus: AppStatus): void => {
  const outageBanner = document.querySelector<HTMLElement>("[data-app-outage]");
  const liveStatus = document.querySelector<HTMLElement>("[data-app-status-live]");
  const unavailableCopy = document.querySelector<HTMLElement>("[data-app-unavailable-copy]");
  const operationalCopy = document.querySelector<HTMLElement>("[data-app-operational-copy]");
  // An absent monitor cannot establish an outage. Keep normal entry points available.
  updateAppAccess(appStatus !== "unavailable");
  if (outageBanner) outageBanner.hidden = appStatus !== "unavailable";

  if (appStatus === "operational") {
    if (liveStatus) liveStatus.textContent = "Retainr app services are operational.";
    if (unavailableCopy) unavailableCopy.hidden = true;
    if (operationalCopy) operationalCopy.hidden = false;
    return;
  }

  if (unavailableCopy) unavailableCopy.hidden = true;
  if (operationalCopy) operationalCopy.hidden = true;

  if (appStatus === "unavailable") {
    if (liveStatus) liveStatus.textContent = "Retainr app services are experiencing an outage or degraded service.";
    if (unavailableCopy) unavailableCopy.hidden = false;
    return;
  }

  if (liveStatus) {
    liveStatus.textContent = appStatus === "unmonitored"
      ? `Better Stack is not actively monitoring Retainr’s app or API, so recovery cannot be confirmed yet. Check ${STATUS_PAGE_URL} for updates.`
      : `We couldn’t verify the live app status. Check ${STATUS_PAGE_URL} for current updates.`;
  }
};

let refreshInFlight = false;

const refreshStatus = async (): Promise<void> => {
  if (refreshInFlight) return;
  refreshInFlight = true;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(STATUS_API_URL, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      mode: "cors",
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Status page request failed");

    updateStatus(getAppStatus(await response.json()));
  } catch {
    updateStatus("unknown");
  } finally {
    window.clearTimeout(timeout);
    refreshInFlight = false;
  }
};

void refreshStatus();
window.setInterval(() => {
  if (document.visibilityState === "visible") void refreshStatus();
}, REFRESH_INTERVAL_MS);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") void refreshStatus();
});

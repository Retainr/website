const STATUS_PAGE_URL = "https://status.retainr.io/";
const STATUS_API_URL = `${STATUS_PAGE_URL}index.json`;
const REFRESH_INTERVAL_MS = 60_000;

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

const getAppUnavailable = (payload: unknown): boolean | null => {
  if (!payload || typeof payload !== "object") return null;

  const statusPage = payload as StatusPagePayload;
  const aggregateState = statusPage.data?.attributes?.aggregate_state;
  if (typeof aggregateState !== "string") return null;

  const appResources = (statusPage.included ?? []).filter((resource) => {
    if (resource.type !== "status_page_resource") return false;
    const name = resource.attributes?.public_name ?? "";
    return /\b(app|api|dashboard)\b/i.test(name);
  });

  if (appResources.length > 0) {
    return appResources.some((resource) => resource.attributes?.status !== "operational");
  }

  return aggregateState !== "operational";
};

const updateStatus = (appUnavailable: boolean | null): void => {
  const outageBanner = document.querySelector<HTMLElement>("[data-app-outage]");
  const liveStatus = document.querySelector<HTMLElement>("[data-app-status-live]");
  const unavailableCopy = document.querySelector<HTMLElement>("[data-app-unavailable-copy]");
  const operationalCopy = document.querySelector<HTMLElement>("[data-app-operational-copy]");

  if (appUnavailable === false) {
    if (outageBanner) outageBanner.hidden = true;
    if (liveStatus) liveStatus.textContent = "Retainr app services are operational.";
    if (unavailableCopy) unavailableCopy.hidden = true;
    if (operationalCopy) operationalCopy.hidden = false;
    return;
  }

  if (outageBanner) outageBanner.hidden = false;
  if (unavailableCopy) unavailableCopy.hidden = true;
  if (operationalCopy) operationalCopy.hidden = true;

  if (appUnavailable === true) {
    if (liveStatus) liveStatus.textContent = "Retainr app services are experiencing an outage or degraded service.";
    if (unavailableCopy) unavailableCopy.hidden = false;
    return;
  }

  if (liveStatus) {
    liveStatus.textContent = `We couldn’t verify the live app status. Check ${STATUS_PAGE_URL} for current updates.`;
  }
};

const refreshStatus = async (): Promise<void> => {
  try {
    const response = await fetch(STATUS_API_URL, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      mode: "cors",
    });
    if (!response.ok) throw new Error("Status page request failed");

    const appUnavailable = getAppUnavailable(await response.json());
    updateStatus(appUnavailable);
  } catch {
    updateStatus(null);
  }
};

void refreshStatus();
window.setInterval(() => {
  if (document.visibilityState === "visible") void refreshStatus();
}, REFRESH_INTERVAL_MS);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") void refreshStatus();
});

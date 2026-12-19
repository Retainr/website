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

type AppStatus = "operational" | "unavailable" | "unmonitored" | "unknown";

const getAppStatus = (payload: unknown): AppStatus => {
  if (!payload || typeof payload !== "object") return "unknown";

  const statusPage = payload as StatusPagePayload;
  const aggregateState = statusPage.data?.attributes?.aggregate_state;
  if (typeof aggregateState !== "string") return "unknown";

  const appResources = (statusPage.included ?? []).filter((resource) => {
    if (resource.type !== "status_page_resource") return false;
    const name = resource.attributes?.public_name ?? "";
    return /\b(app|api|dashboard)\b/i.test(name);
  });

  if (appResources.length > 0) {
    const appStatuses = appResources.map((resource) => resource.attributes?.status);
    if (appStatuses.some((status) => ["downtime", "degraded", "maintenance"].includes(status ?? ""))) {
      return "unavailable";
    }
    if (appStatuses.every((status) => status === "operational")) return "operational";
    return "unmonitored";
  }

  if (["downtime", "degraded", "maintenance"].includes(aggregateState)) return "unavailable";
  return "unknown";
};

const updateStatus = (appStatus: AppStatus): void => {
  const outageBanner = document.querySelector<HTMLElement>("[data-app-outage]");
  const liveStatus = document.querySelector<HTMLElement>("[data-app-status-live]");
  const unavailableCopy = document.querySelector<HTMLElement>("[data-app-unavailable-copy]");
  const operationalCopy = document.querySelector<HTMLElement>("[data-app-operational-copy]");

  if (appStatus === "operational") {
    if (outageBanner) outageBanner.hidden = true;
    if (liveStatus) liveStatus.textContent = "Retainr app services are operational.";
    if (unavailableCopy) unavailableCopy.hidden = true;
    if (operationalCopy) operationalCopy.hidden = false;
    return;
  }

  if (outageBanner) outageBanner.hidden = false;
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

const refreshStatus = async (): Promise<void> => {
  try {
    const response = await fetch(STATUS_API_URL, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      mode: "cors",
    });
    if (!response.ok) throw new Error("Status page request failed");

    updateStatus(getAppStatus(await response.json()));
  } catch {
    updateStatus("unknown");
  }
};

void refreshStatus();
window.setInterval(() => {
  if (document.visibilityState === "visible") void refreshStatus();
}, REFRESH_INTERVAL_MS);

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") void refreshStatus();
});

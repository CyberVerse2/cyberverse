const CLIENT_ID = "3e6b2342-6b8a-42e1-bc8e-3e9bdc188bc1";
const API_URL = "https://databuddy-basket.cyberverse.cloud";
const SCRIPT_SRC = "https://databuddy.cyberverse.cloud/databuddy.js";
const PRODUCTION_HOSTS = new Set(["cyberverse.studio", "www.cyberverse.studio"]);

type Properties = Record<string, string | number | boolean>;

type DatabuddyTracker = {
  anonymousId?: string;
  track(name: string, properties?: Properties): void;
};

type SiteWindow = Window & {
  databuddy?: DatabuddyTracker;
};

let scriptState: "idle" | "loading" | "ready" | "failed" = "idle";
let pending: Array<{ name: string; properties?: Properties }> = [];

function isProductionSite(): boolean {
  return (
    typeof window !== "undefined" &&
    import.meta.env.PROD &&
    PRODUCTION_HOSTS.has(window.location.hostname)
  );
}

function getTracker(): DatabuddyTracker | undefined {
  return (window as SiteWindow).databuddy;
}

function drainPending(): void {
  const tracker = getTracker();
  if (!tracker) return;
  scriptState = "ready";
  const queued = pending;
  pending = [];
  for (const item of queued) {
    tracker.track(item.name, item.properties);
  }
}

export function initAnalytics(): void {
  if (scriptState !== "idle" || !isProductionSite()) return;
  scriptState = "loading";

  const script = document.createElement("script");
  script.src = SCRIPT_SRC;
  script.async = true;
  script.crossOrigin = "anonymous";
  Object.assign(script.dataset, {
    clientId: CLIENT_ID,
    apiUrl: API_URL,
    trackAttributes: "true",
    trackOutgoingLinks: "true",
    trackWebVitals: "true",
    anonymizeVisitorIds: "false",
  });
  script.addEventListener("load", drainPending);
  script.addEventListener("error", () => {
    scriptState = "failed";
    pending = [];
  });
  document.head.append(script);
}

function getOrCreateAnonymousId(): string {
  const live = getTracker()?.anonymousId;
  if (typeof live === "string" && live.length > 0) return live;
  try {
    const stored = localStorage.getItem("did");
    if (stored && stored.startsWith("anon_")) return stored;
    const generated = `anon_${crypto.randomUUID()}`;
    localStorage.setItem("did", generated);
    return generated;
  } catch {
    return `anon_${crypto.randomUUID()}`;
  }
}

export function trackEvent(name: string, properties?: Properties): void {
  if (!isProductionSite()) return;
  const tracker = getTracker();
  if (tracker) {
    tracker.track(name, properties);
    return;
  }

  if (scriptState !== "failed" && pending.length < 50) {
    pending.push({ name, properties });
  }

  if (name === "june_download_clicked") {
    const payload = [
      {
        eventId: crypto.randomUUID(),
        name,
        timestamp: Date.now(),
        websiteId: CLIENT_ID,
        anonymousId: getOrCreateAnonymousId(),
        anonymizeVisitorIds: false,
        sessionId: crypto.randomUUID(),
        source: "web",
        namespace: "web",
        path: window.location.pathname,
        properties: properties ?? {},
      },
    ];
    try {
      void fetch(`${API_URL}/track?website_id=${encodeURIComponent(CLIENT_ID)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch {
      return;
    }
  }
}

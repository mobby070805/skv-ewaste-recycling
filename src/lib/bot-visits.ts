/**
 * Spots page requests from AI assistants, search engines and other bots, so
 * they can be counted (GA4 never sees them: they don't run JavaScript).
 * The lists follow the agency's traffic-counting rules
 * (agency-os/skills/rtp-analytics-agent/references/traffic-counting.md).
 * Only the bot's name, the path and the time are kept: no IP addresses, no
 * query strings, nothing about people.
 */

export type BotGroup = "ai-asked" | "ai-training" | "search-engine" | "bot-scanner";

/** Someone asked an assistant just now and it read the page for them. */
const aiAsked = ["ChatGPT-User", "Claude-User", "Perplexity-User", "Gemini-User", "MistralAI-User", "meta-externalfetcher", "Google-NotebookLM"];
/** Training or index crawls: nobody is waiting. */
const aiTraining = [
  "GPTBot", "OAI-SearchBot", "ClaudeBot", "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "CCBot",
  "Google-CloudVertexBot", "meta-externalagent", "Bytespider", "Amazonbot", "Applebot-Extended", "cohere-ai", "DuckAssistBot",
];
const searchEngines = ["Googlebot", "Google-InspectionTool", "Storebot-Google", "bingbot", "DuckDuckBot", "YandexBot", "Baiduspider", "Applebot", "Slurp", "PetalBot", "SeznamBot"];
/** Attack probes: counted as bots whatever they claim to be. */
const scannerPath = /(wp-login|wp-admin|xmlrpc\.php|\.env|_ignition|phpinfo|vendor\/phpunit|\.git\/|\.\.%2f|\.php$)/i;
/** Anything that says it's automated. */
const genericBot = /(bot|crawler|spider|crawl|slurp|curl\/|wget\/|python-requests|python-urllib|go-http-client|okhttp|java\/|libwww|scrapy|headlesschrome|httpclient|axios\/|node-fetch|lighthouse)/i;

const find = (ua: string, names: string[]) => names.find((n) => ua.toLowerCase().includes(n.toLowerCase()));

/** The bot's group and name, or null for what looks like a person's browser. */
export function classifyBot(userAgent: string, path: string): { group: BotGroup; agent: string } | null {
  const ua = userAgent.trim();
  let name = find(ua, aiAsked);
  if (name) return { group: "ai-asked", agent: name };
  name = find(ua, aiTraining);
  if (name) return { group: "ai-training", agent: name };
  name = find(ua, searchEngines);
  if (name) return { group: "search-engine", agent: name };
  if (scannerPath.test(path)) return { group: "bot-scanner", agent: "scanner" };
  if (!ua) return { group: "bot-scanner", agent: "no user agent" };
  const generic = genericBot.exec(ua);
  if (generic) return { group: "bot-scanner", agent: ua.split(/[\s;/()]/).find((t) => genericBot.test(t)) ?? generic[0].replace(/\/$/, "") };
  return null;
}

/**
 * Sends one visit to the CMS. Runs after the response has gone (the proxy's
 * waitUntil), times out after 3 seconds and never throws, so a slow or
 * missing CMS can't affect the page.
 */
export async function reportBotVisit(visit: { group: BotGroup; agent: string; path: string; outcome: "page" | "redirect" }) {
  const cms = process.env.STRAPI_URL?.replace(/\/+$/, "");
  const secret = process.env.REVALIDATE_SECRET;
  if (!cms || !secret) return;
  try {
    await fetch(`${cms}/api/bot-visits/log`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-log-secret": secret },
      body: JSON.stringify({ ...visit, agent: visit.agent.slice(0, 60), path: visit.path.slice(0, 300), visitedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // Counting is best effort; the visitor already has their page.
  }
}

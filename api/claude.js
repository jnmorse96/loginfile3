// Vercel serverless function: proxies briefing requests to the Anthropic API.
// The API key lives in the ANTHROPIC_API_KEY environment variable and is
// NEVER exposed to the browser.
//
// POST /api/claude
// body: { prompt: string, useSearch?: boolean, maxTokens?: number }

// Naive in-memory rate limit per serverless instance (best-effort only —
// add Upstash/Redis or Vercel WAF rules for real production limits).
const hits = new Map();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 10;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return res
      .status(500)
      .json({ error: "Server missing ANTHROPIC_API_KEY env var" });
  }

  // Rate limit by IP
  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const entry = hits.get(ip) || { count: 0, start: now };
  if (now - entry.start > WINDOW_MS) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  hits.set(ip, entry);
  if (entry.count > MAX_PER_WINDOW) {
    return res.status(429).json({ error: "Too many requests — slow down." });
  }

  const { prompt, useSearch = false, maxTokens = 2000 } = req.body || {};
  if (!prompt || typeof prompt !== "string" || prompt.length > 8000) {
    return res.status(400).json({ error: "Invalid prompt" });
  }

  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: Math.min(maxTokens, 4000),
        messages: [{ role: "user", content: prompt }],
        ...(useSearch
          ? {
              tools: [
                { type: "web_search_20250305", name: "web_search", max_uses: 6 },
              ],
            }
          : {}),
      }),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      console.error("Anthropic API error:", data);
      return res
        .status(upstream.status)
        .json({ error: data?.error?.message || "Upstream API error" });
    }

    // Return only the joined text — the browser never needs raw API internals
    const text = (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    return res.status(200).json({ text });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Request to Anthropic failed" });
  }
}

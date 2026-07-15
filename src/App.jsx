import React, { useState } from "react";
import { SEED } from "./seedData.js";

/* ---------------------------------------------------------------------- */
/*  LONGEVITY WIRE — WORLDWIDE EDITION + CROHN'S WATCH                      */
/*  Two channels:                                                           */
/*   1. Supplement Wire — global supplement & healthspan science            */
/*   2. Crohn's Watch — treatment, management, surgery & living with IBD    */
/*  Both run live worldwide web scans with one-tap translation.             */
/* ---------------------------------------------------------------------- */

const REGIONS = [
  { id: "worldwide", label: "🌍 Worldwide" },
  { id: "namerica", label: "North America" },
  { id: "europe", label: "Europe" },
  { id: "asia", label: "Asia-Pacific" },
  { id: "latam", label: "Latin America" },
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
  { code: "it", label: "Italiano" },
  { code: "nl", label: "Nederlands" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "zh", label: "中文" },
];

const EVIDENCE_COLORS = {
  strong: { bg: "rgba(126,182,138,0.14)", text: "#8FCB9D" },
  emerging: { bg: "rgba(224,168,60,0.14)", text: "#E0B85C" },
  early: { bg: "rgba(200,140,120,0.14)", text: "#D49A85" },
};

const EVIDENCE_LABELS = {
  en: { strong: "Strong evidence", emerging: "Emerging evidence", early: "Early / preclinical" },
  pt: { strong: "Evidência forte", emerging: "Evidência emergente", early: "Inicial / pré-clínica" },
  fr: { strong: "Preuves solides", emerging: "Preuves émergentes", early: "Précoce / préclinique" },
  es: { strong: "Evidencia sólida", emerging: "Evidencia emergente", early: "Inicial / preclínica" },
  de: { strong: "Starke Evidenz", emerging: "Aufkommende Evidenz", early: "Früh / präklinisch" },
  it: { strong: "Evidenza solida", emerging: "Evidenza emergente", early: "Iniziale / preclinica" },
  nl: { strong: "Sterk bewijs", emerging: "Opkomend bewijs", early: "Vroeg / preklinisch" },
  ja: { strong: "強いエビデンス", emerging: "新興エビデンス", early: "初期・前臨床" },
  ko: { strong: "강력한 근거", emerging: "부상 중인 근거", early: "초기 / 전임상" },
  zh: { strong: "证据充分", emerging: "新兴证据", early: "早期/临床前" },
};

const WHY_LABELS = {
  en: "Why it matters — ", pt: "Por que importa — ", fr: "Pourquoi c'est important — ",
  es: "Por qué importa — ", de: "Warum es wichtig ist — ", it: "Perché è importante — ",
  nl: "Waarom het belangrijk is — ", ja: "重要な理由 — ", ko: "중요한 이유 — ", zh: "重要性 — ",
};

/* ------------------------------ channels ------------------------------ */

const CHANNELS = {
  wire: {
    id: "wire",
    kicker: "GLOBAL WIRE",
    name: "Supplement Wire",
    tagline:
      "A global AI analyst scanning research and regulators across the US, EU, Japan, Korea, China and beyond for supplement & healthspan science.",
    accent: "#E0A83C",
    tagField: "compound",
    categories: [
      { id: "longevity", label: "Longevity & Lifespan", hint: "geroscience, aging biomarkers, epigenetic clocks" },
      { id: "cellular", label: "Cellular Health", hint: "NAD+, urolithin A, spermidine, autophagy, mitochondria" },
      { id: "performance", label: "Performance & Recovery", hint: "creatine, protein, training recovery compounds" },
      { id: "cognitive", label: "Cognitive & Sleep", hint: "nootropics, omega-3s, magnesium, sleep stacks" },
      { id: "gut", label: "Gut & Metabolic", hint: "probiotics, fiber, blood sugar, metabolic health" },
      { id: "hormonal", label: "Hormonal Health", hint: "vitamin D, zinc, ashwagandha, tongkat ali, stress axis" },
    ],
    defaultSelected: ["longevity", "cellular"],
    buildPrompt: (focus, regionInstruction, langLabel) => `You are a global health-science news analyst. Search the web for the LATEST news, studies, and developments (prioritize the last 30 days) in dietary supplementation for quality of life and longevity.

Focus areas: ${focus || "general longevity supplementation"}.

${regionInstruction}

Prioritize: new peer-reviewed human trials, meta-analyses, notable preprints, regulatory decisions (FDA, EFSA, TGA, PMDA/FOSHU), and major expert commentary. Skip marketing fluff. If a source is originally in another language, still include it — summarize it in the output language.

Write ALL text values in ${langLabel}.

Respond with ONLY a valid JSON object, no markdown fences, no preamble:
{
  "stories": [
    {
      "title": "short headline",
      "summary": "2-3 sentence plain-language summary",
      "tag": "main supplement/compound",
      "region": "country or region of origin, e.g. Japan, EU, USA",
      "originalLanguage": "language of the original source",
      "evidence": "strong | emerging | early",
      "whyItMatters": "1-2 sentences of practical relevance for healthspan optimization",
      "source": "publication, journal, or regulator name",
      "date": "approximate date, e.g. 'July 2026'"
    }
  ]
}

Return exactly 5 stories from at least 3 different regions when searching worldwide. Evidence: 'strong' = human RCTs/meta-analyses, 'emerging' = limited human data, 'early' = animal/in-vitro.`,
  },

  crohns: {
    id: "crohns",
    kicker: "CROHN'S WATCH",
    name: "Crohn's Watch",
    tagline:
      "Dedicated tracking of Crohn's disease worldwide — new treatments and trials, surgical advances, day-to-day management, and research on living well with IBD.",
    accent: "#7FB6D9",
    tagField: "topic",
    categories: [
      { id: "treatments", label: "New Treatments", hint: "biologics, JAK inhibitors, S1P modulators, drug approvals & trials" },
      { id: "surgery", label: "Surgical Advances", hint: "Kono-S anastomosis, bowel-sparing techniques, minimally invasive & robotic surgery, stricturoplasty" },
      { id: "management", label: "Disease Management", hint: "treat-to-target guidelines, biomarker monitoring, therapeutic drug monitoring, remission strategies" },
      { id: "diet", label: "Diet & Nutrition", hint: "Crohn's disease exclusion diet, enteral nutrition, microbiome research, trigger foods" },
      { id: "living", label: "Living with Crohn's", hint: "quality of life research, fatigue, mental health, exercise & work with IBD" },
      { id: "science", label: "Root-Cause Research", hint: "pathogenesis, microbiome, genetics, prevention & early intervention studies" },
    ],
    defaultSelected: ["treatments", "surgery", "management"],
    buildPrompt: (focus, regionInstruction, langLabel) => `You are a medical news analyst specializing in inflammatory bowel disease. Search the web for the LATEST news, studies, and developments (prioritize the last 60 days) on CROHN'S DISEASE.

Focus areas: ${focus || "treatments, surgery, and management"}.

${regionInstruction}

Prioritize: new drug approvals and phase 2/3 trial results (biologics, JAK inhibitors, S1P modulators, combination therapy), new or refined surgical techniques (e.g. bowel-sparing surgery, Kono-S anastomosis, minimally invasive/robotic approaches), updated management guidelines (ECCO, AGA, ACG), diet and nutrition trials (e.g. exclusion diets, exclusive enteral nutrition), microbiome and pathogenesis research, and quality-of-life / living-with-IBD studies. Skip marketing fluff. If a source is originally in another language, still include it — summarize it in the output language.

Write ALL text values in ${langLabel}.

Respond with ONLY a valid JSON object, no markdown fences, no preamble:
{
  "stories": [
    {
      "title": "short headline",
      "summary": "2-3 sentence plain-language summary",
      "tag": "topic label, e.g. 'JAK inhibitor', 'Kono-S surgery', 'CDED diet', 'microbiome'",
      "region": "country or region of origin, e.g. Japan, EU, USA",
      "originalLanguage": "language of the original source",
      "evidence": "strong | emerging | early",
      "whyItMatters": "1-2 sentences of practical relevance for someone managing Crohn's disease",
      "source": "publication, journal, regulator, or society name",
      "date": "approximate date, e.g. 'July 2026'"
    }
  ]
}

Return exactly 5 stories covering a mix of the selected focus areas, from at least 3 different regions when searching worldwide. Evidence: 'strong' = human RCTs/meta-analyses/approvals, 'emerging' = limited human data, 'early' = animal/in-vitro.`,
  },
};

/* --------------------------- shared helpers --------------------------- */

// All model calls go through our own serverless proxy (/api/claude) so the
// Anthropic API key stays server-side and is never shipped to the browser.
const callClaude = async (prompt, useSearch = false) => {
  const response = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, useSearch, maxTokens: 2000 }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data?.error || "API request failed");
  }
  return data.text;
};

const parseJSONObject = (text) => {
  const clean = text.replace(/```json|```/g, "").trim();
  const start = clean.indexOf("{");
  const end = clean.lastIndexOf("}");
  return JSON.parse(clean.slice(start, end + 1));
};

const parseJSONArray = (text) => {
  const clean = text.replace(/```json|```/g, "").trim();
  const start = clean.indexOf("[");
  const end = clean.lastIndexOf("]");
  return JSON.parse(clean.slice(start, end + 1));
};

const buildRegionInstruction = (region) =>
  region === "worldwide"
    ? `Search GLOBALLY, not just English-language/US sources. Deliberately look for developments from: Europe (EMA/EFSA, ECCO, German/French/Dutch/Nordic research groups), Japan (PMDA, university research), South Korea, China, Australia/NZ (TGA), Latin America, and international bodies (WHO, Cochrane). Run at least one search targeting non-US coverage.`
    : `Focus your searches on developments from ${
        REGIONS.find((r) => r.id === region)?.label || "the selected region"
      } — regional regulators, research institutions, hospitals, and market approvals there.`;

/* ---------------------------- main component ---------------------------- */

export default function LongevityWire() {
  const [channelId, setChannelId] = useState("wire");
  const channel = CHANNELS[channelId];

  // Per-channel state, keyed by channel id
  const [state, setState] = useState({
    wire: makeInitialState(CHANNELS.wire),
    crohns: makeInitialState(CHANNELS.crohns),
  });
  const cs = state[channelId];
  const patch = (updates) =>
    setState((prev) => ({
      ...prev,
      [channelId]: { ...prev[channelId], ...updates },
    }));

  const stories = cs.translations[cs.activeLang] || null;
  const evLabels = EVIDENCE_LABELS[cs.activeLang] || EVIDENCE_LABELS.en;
  const whyLabel = WHY_LABELS[cs.activeLang] || WHY_LABELS.en;
  const accent = channel.accent;

  const toggleCategory = (id) => {
    patch({
      selected: cs.selected.includes(id)
        ? cs.selected.filter((c) => c !== id)
        : [...cs.selected, id],
    });
  };

  /* ------------------------------ actions ------------------------------ */

  const runBriefing = async () => {
    patch({ loading: true, error: null, translations: {}, expanded: {} });

    const focus = channel.categories
      .filter((c) => cs.selected.includes(c.id))
      .map((c) => `${c.label} (${c.hint})`)
      .join("; ");
    const langLabel = LANGUAGES.find((l) => l.code === cs.language).label;
    const prompt = channel.buildPrompt(
      focus,
      buildRegionInstruction(cs.region),
      langLabel
    );

    try {
      const text = await callClaude(prompt, true);
      const parsed = parseJSONObject(text);
      if (!parsed.stories || !parsed.stories.length) throw new Error("empty");
      patch({
        translations: { [cs.language]: parsed.stories },
        activeLang: cs.language,
        briefDate: new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        loading: false,
      });
    } catch (err) {
      console.error(err);
      const seed = SEED[channelId];
      patch({
        loading: false,
        error:
          "Live scan needs the deployed backend with an API key. Showing the latest saved briefing below.",
        ...(seed
          ? { translations: { en: seed.stories }, activeLang: "en", briefDate: seed.date }
          : {}),
      });
    }
  };

  const translateBriefing = async (targetLang) => {
    if (cs.translations[targetLang]) {
      patch({ activeLang: targetLang });
      return;
    }
    const source = cs.translations[cs.activeLang];
    if (!source) return;

    patch({ translating: true, error: null });
    const targetLabel = LANGUAGES.find((l) => l.code === targetLang).label;

    try {
      const batches = [];
      for (let i = 0; i < source.length; i += 3) batches.push(source.slice(i, i + 3));

      const translated = [];
      for (const batch of batches) {
        const text = await callClaude(
          `Translate the text values in this JSON into natural, fluent ${targetLabel}. Translate ONLY these fields: title, summary, whyItMatters. Keep tag, region, originalLanguage, evidence, source, date EXACTLY unchanged. Respond with ONLY the translated JSON array, no markdown fences, no preamble.

${JSON.stringify(batch)}`,
          false
        );
        translated.push(...parseJSONArray(text));
      }
      patch({
        translations: { ...cs.translations, [targetLang]: translated },
        activeLang: targetLang,
        translating: false,
      });
    } catch (err) {
      console.error(err);
      patch({
        translating: false,
        error: "Translation hit a snag — try that language again.",
      });
    }
  };

  const deepDive = async (idx, story) => {
    patch({ expanded: { ...cs.expanded, [idx]: { loading: true, text: null } } });
    const langLabel = LANGUAGES.find((l) => l.code === cs.activeLang).label;
    const angle =
      channelId === "crohns"
        ? "what a person managing Crohn's should realistically take away (without giving individual medical advice)"
        : "what a cautious, evidence-minded person should take away";
    try {
      const text = await callClaude(
        `Search the web and give me a deeper analysis of this recent development: "${story.title}" (topic: ${story.tag}, source: ${story.source}, region: ${story.region}).

Cover in plain prose, ~150 words: what was actually found or approved, study/technique quality and limitations, how it fits prior evidence or practice, and ${angle}. Write in ${langLabel}. Plain text only, no markdown.`,
        true
      );
      setState((prev) => ({
        ...prev,
        [channelId]: {
          ...prev[channelId],
          expanded: {
            ...prev[channelId].expanded,
            [idx]: { loading: false, text: text.trim() },
          },
        },
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        [channelId]: {
          ...prev[channelId],
          expanded: {
            ...prev[channelId].expanded,
            [idx]: { loading: false, text: "Deep dive failed — try again." },
          },
        },
      }));
    }
  };

  /* ------------------------------- render ------------------------------- */

  const S = styles;

  return (
    <div style={S.page}>
      {/* Channel tabs */}
      <nav style={S.tabs}>
        {Object.values(CHANNELS).map((ch) => {
          const active = channelId === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => setChannelId(ch.id)}
              style={{
                ...S.tab,
                ...(active
                  ? {
                      color: "#F3EFE2",
                      borderBottom: `2px solid ${ch.accent}`,
                    }
                  : {}),
              }}
            >
              {ch.name}
            </button>
          );
        })}
      </nav>

      {/* Header */}
      <header style={S.header}>
        <div style={S.wireMark}>
          <span style={{ ...S.pulse, background: accent, boxShadow: `0 0 12px ${accent}CC` }} />
          <span style={S.wireLabel}>{channel.kicker}</span>
        </div>
        <h1 style={S.title}>{channel.name}</h1>
        <p style={S.subtitle}>{channel.tagline}</p>
      </header>

      {/* Controls */}
      <section style={S.controls}>
        <div style={S.controlLabel}>FOCUS AREAS</div>
        <div style={S.chipRow}>
          {channel.categories.map((c) => {
            const active = cs.selected.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => toggleCategory(c.id)}
                style={{
                  ...S.chip,
                  ...(active
                    ? {
                        background: `${accent}21`,
                        border: `1px solid ${accent}8C`,
                        color: lighten(accent),
                      }
                    : {}),
                }}
                title={c.hint}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div style={S.rowSplit}>
          <div style={{ flex: 1, minWidth: 180 }}>
            <div style={S.controlLabel}>SOURCE REGION</div>
            <select
              value={cs.region}
              onChange={(e) => patch({ region: e.target.value })}
              style={S.select}
            >
              {REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1, minWidth: 180 }}>
            <div style={S.controlLabel}>BRIEFING LANGUAGE</div>
            <select
              value={cs.language}
              onChange={(e) => patch({ language: e.target.value })}
              style={S.select}
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={runBriefing}
          disabled={cs.loading}
          style={{
            ...S.runButton,
            background: accent,
            opacity: cs.loading ? 0.6 : 1,
          }}
        >
          {cs.loading ? "Scanning the wire…" : "Run today's briefing"}
        </button>
        {cs.loading && (
          <div style={S.loadingNote}>
            Searching journals, regulators, and international coverage — takes
            ~30–60 seconds.
          </div>
        )}
      </section>

      {/* Error */}
      {cs.error && <div style={S.errorBox}>{cs.error}</div>}

      {/* Briefing */}
      {stories && (
        <section style={S.brief}>
          <div style={{ ...S.briefHeader }}>
            <span style={{ ...S.briefKicker, color: accent }}>BRIEFING</span>
            <span style={S.briefDate}>{cs.briefDate}</span>
          </div>

          {/* Translation bar */}
          <div style={S.translateBar}>
            <span style={S.translateLabel}>
              {cs.translating ? "Translating…" : "Read in:"}
            </span>
            <div style={S.langChips}>
              {LANGUAGES.map((l) => {
                const active = cs.activeLang === l.code;
                const cached = !!cs.translations[l.code];
                return (
                  <button
                    key={l.code}
                    onClick={() => translateBriefing(l.code)}
                    disabled={cs.translating}
                    style={{
                      ...S.langChip,
                      ...(active ? S.langChipActive : {}),
                      opacity: cs.translating && !active ? 0.5 : 1,
                    }}
                  >
                    {l.label}
                    {cached && !active ? " ✓" : ""}
                  </button>
                );
              })}
            </div>
          </div>

          {stories.map((story, idx) => {
            const ev = EVIDENCE_COLORS[story.evidence] || EVIDENCE_COLORS.emerging;
            const exp = cs.expanded[idx];
            return (
              <article key={idx} style={S.card}>
                <div style={S.cardMeta}>
                  <span
                    style={{
                      ...S.regionTag,
                      color: lighten(accent),
                      border: `1px solid ${accent}59`,
                    }}
                  >
                    {story.region}
                    {story.originalLanguage &&
                    story.originalLanguage.toLowerCase() !== "english"
                      ? ` · orig. ${story.originalLanguage}`
                      : ""}
                  </span>
                  <span style={S.topicTag}>{story.tag}</span>
                  <span style={{ ...S.evidenceTag, background: ev.bg, color: ev.text }}>
                    {evLabels[story.evidence] || story.evidence}
                  </span>
                </div>
                <h2 style={S.cardTitle}>{story.title}</h2>
                <p style={S.cardSummary}>{story.summary}</p>
                <p style={{ ...S.whyItMatters, borderLeft: `2px solid ${accent}80` }}>
                  <span style={{ color: lighten(accent), fontWeight: 600 }}>
                    {whyLabel}
                  </span>
                  {story.whyItMatters}
                </p>
                <div style={S.cardFooter}>
                  <span style={S.sourceLine}>
                    {story.source} · {story.date}
                  </span>
                  {!exp && (
                    <button
                      style={{
                        ...S.diveButton,
                        border: `1px solid ${accent}73`,
                        color: lighten(accent),
                      }}
                      onClick={() => deepDive(idx, story)}
                    >
                      Deep dive →
                    </button>
                  )}
                </div>
                {exp && (
                  <div
                    style={{
                      ...S.diveBox,
                      background: `${accent}0F`,
                      border: `1px solid ${accent}2E`,
                    }}
                  >
                    {exp.loading ? (
                      <span style={S.diveLoading}>Analyzing…</span>
                    ) : (
                      exp.text
                    )}
                  </div>
                )}
              </article>
            );
          })}

          <p style={S.disclaimer}>
            Informational only — not medical advice.{" "}
            {channelId === "crohns"
              ? "Crohn's treatment decisions should always be made with your gastroenterologist. "
              : ""}
            Evidence ratings are the analyst's best read of study quality.
            Translations are AI-generated; source names and dates stay in the
            original.
          </p>
        </section>
      )}

      {/* Empty state */}
      {!stories && !cs.loading && !cs.error && (
        <div style={S.empty}>
          {channelId === "crohns"
            ? "Pick what to track — new treatments, surgical advances, management, diet, quality of life, or root-cause research — then run a worldwide scan. Flip the whole brief between languages once loaded."
            : "Pick focus areas, a source region, and a language, then run a briefing. Every run is a fresh worldwide scan — flip the whole brief between languages once loaded."}
        </div>
      )}
    </div>
  );
}

function makeInitialState(channel) {
  const seed = SEED[channel.id];
  return {
    selected: channel.defaultSelected,
    region: "worldwide",
    language: "en",
    loading: false,
    translating: false,
    briefDate: seed ? seed.date : null,
    error: null,
    expanded: {},
    translations: seed ? { en: seed.stories } : {},
    activeLang: "en",
  };
}

// Lighten an accent hex slightly for text usage
function lighten(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, ((n >> 16) & 255) + 40);
  const g = Math.min(255, ((n >> 8) & 255) + 40);
  const b = Math.min(255, (n & 255) + 40);
  return `rgb(${r},${g},${b})`;
}

/* ------------------------------ styles ------------------------------ */

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "radial-gradient(1200px 600px at 70% -10%, #14231D 0%, #0B120F 55%)",
    color: "#E9E5D9",
    fontFamily: "'Inter', system-ui, sans-serif",
    padding: "36px 20px 80px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  tabs: {
    display: "flex",
    gap: 4,
    maxWidth: 660,
    width: "100%",
    marginBottom: 30,
    borderBottom: "1px solid rgba(233,229,217,0.1)",
  },
  tab: {
    background: "transparent",
    border: "none",
    borderBottom: "2px solid transparent",
    color: "#7E9488",
    fontFamily: "'Inter', sans-serif",
    fontSize: 14.5,
    fontWeight: 600,
    padding: "10px 16px",
    cursor: "pointer",
  },
  header: { maxWidth: 660, width: "100%", marginBottom: 32 },
  wireMark: { display: "flex", alignItems: "center", gap: 8, marginBottom: 14 },
  pulse: { width: 8, height: 8, borderRadius: "50%" },
  wireLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11,
    letterSpacing: "0.22em",
    color: "#9DB3A4",
  },
  title: {
    fontFamily: "'Fraunces', serif",
    fontWeight: 650,
    fontSize: "clamp(36px, 7vw, 52px)",
    lineHeight: 1.05,
    margin: 0,
    color: "#F3EFE2",
  },
  subtitle: {
    marginTop: 14,
    fontSize: 15.5,
    lineHeight: 1.6,
    color: "#A9BBAF",
    maxWidth: 580,
  },
  controls: {
    maxWidth: 660,
    width: "100%",
    background: "rgba(255,255,255,0.025)",
    border: "1px solid rgba(233,229,217,0.08)",
    borderRadius: 14,
    padding: "22px 22px 24px",
    marginBottom: 28,
  },
  controlLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 10.5,
    letterSpacing: "0.2em",
    color: "#8AA091",
    marginBottom: 10,
  },
  chipRow: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 },
  chip: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 13,
    fontWeight: 500,
    padding: "7px 14px",
    borderRadius: 999,
    border: "1px solid rgba(233,229,217,0.15)",
    background: "transparent",
    color: "#B9C6BC",
    cursor: "pointer",
    transition: "all .15s ease",
  },
  rowSplit: { display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 20 },
  select: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 10,
    background: "#131F19",
    border: "1px solid rgba(233,229,217,0.15)",
    color: "#DCE4DA",
    fontFamily: "'Inter', sans-serif",
    fontSize: 14,
    cursor: "pointer",
  },
  runButton: {
    width: "100%",
    padding: "13px 20px",
    borderRadius: 10,
    border: "none",
    color: "#10130C",
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    fontSize: 15,
    cursor: "pointer",
  },
  loadingNote: { marginTop: 12, fontSize: 13, color: "#8AA091", textAlign: "center" },
  errorBox: {
    maxWidth: 660,
    width: "100%",
    padding: "14px 18px",
    borderRadius: 10,
    background: "rgba(212,120,100,0.1)",
    border: "1px solid rgba(212,120,100,0.35)",
    color: "#E2A896",
    fontSize: 14,
    marginBottom: 24,
  },
  brief: { maxWidth: 660, width: "100%" },
  briefHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    borderBottom: "1px solid rgba(233,229,217,0.12)",
    paddingBottom: 10,
    marginBottom: 14,
  },
  briefKicker: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11,
    letterSpacing: "0.22em",
  },
  briefDate: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 12,
    color: "#8AA091",
  },
  translateBar: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 22,
    flexWrap: "wrap",
  },
  translateLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11,
    color: "#8AA091",
    paddingTop: 6,
    whiteSpace: "nowrap",
  },
  langChips: { display: "flex", flexWrap: "wrap", gap: 6, flex: 1 },
  langChip: {
    fontSize: 12,
    fontWeight: 500,
    padding: "5px 10px",
    borderRadius: 999,
    border: "1px solid rgba(233,229,217,0.14)",
    background: "transparent",
    color: "#A9BBAF",
    cursor: "pointer",
  },
  langChipActive: {
    background: "rgba(157,179,164,0.16)",
    border: "1px solid rgba(157,179,164,0.5)",
    color: "#D8E3D9",
  },
  card: {
    background: "rgba(255,255,255,0.028)",
    border: "1px solid rgba(233,229,217,0.08)",
    borderRadius: 14,
    padding: "22px 22px 18px",
    marginBottom: 16,
  },
  cardMeta: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
    flexWrap: "wrap",
  },
  regionTag: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11,
    letterSpacing: "0.05em",
    borderRadius: 6,
    padding: "3px 8px",
  },
  topicTag: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11.5,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#9DB3A4",
    border: "1px solid rgba(157,179,164,0.3)",
    borderRadius: 6,
    padding: "3px 8px",
  },
  evidenceTag: { fontSize: 11.5, fontWeight: 600, borderRadius: 6, padding: "4px 9px" },
  cardTitle: {
    fontFamily: "'Fraunces', serif",
    fontWeight: 600,
    fontSize: 21,
    lineHeight: 1.25,
    margin: "0 0 10px",
    color: "#F0ECDF",
  },
  cardSummary: {
    fontSize: 14.5,
    lineHeight: 1.65,
    color: "#C3CFC5",
    margin: "0 0 12px",
  },
  whyItMatters: {
    fontSize: 14,
    lineHeight: 1.6,
    color: "#A9BBAF",
    margin: "0 0 14px",
    paddingLeft: 12,
  },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    flexWrap: "wrap",
  },
  sourceLine: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11.5,
    color: "#7E9488",
  },
  diveButton: {
    background: "transparent",
    borderRadius: 8,
    padding: "6px 12px",
    fontSize: 12.5,
    fontWeight: 600,
    cursor: "pointer",
  },
  diveBox: {
    marginTop: 14,
    padding: "14px 16px",
    borderRadius: 10,
    fontSize: 13.5,
    lineHeight: 1.65,
    color: "#D6DFD6",
    whiteSpace: "pre-wrap",
  },
  diveLoading: { color: "#8AA091", fontStyle: "italic" },
  disclaimer: { marginTop: 8, fontSize: 12, lineHeight: 1.6, color: "#6F8377" },
  empty: {
    maxWidth: 660,
    width: "100%",
    textAlign: "center",
    color: "#7E9488",
    fontSize: 14,
    lineHeight: 1.6,
    padding: "40px 20px",
    border: "1px dashed rgba(233,229,217,0.12)",
    borderRadius: 14,
  },
};

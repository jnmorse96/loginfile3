// Real, sourced starter briefings so the site works instantly with zero API
// calls. Items are drawn from actual publications/trials (found via web search,
// July 2026). Sources are real; summaries are paraphrased and some figures are
// approximate — click through before quoting any specific number.
//
// When deployed with a working /api/claude backend, "Run today's briefing"
// replaces these with a fresh live scan.

export const SEED = {
  wire: {
    date: "July 2026",
    stories: [
      {
        title: "Meta-analysis: NMN reliably raises NAD+, but metabolic payoffs stay unproven",
        summary:
          "A pooled analysis of 12 randomized controlled trials (513 participants) confirmed NMN significantly elevates blood NAD+ levels. But most clinically meaningful endpoints — fasting glucose, lipids, inflammatory markers — did not reach statistical significance in the pooled data.",
        tag: "NMN / NAD+",
        region: "International",
        originalLanguage: "English",
        evidence: "emerging",
        whyItMatters:
          "NAD+ precursors are among the best-studied longevity supplements, but 'raises a biomarker' isn't 'extends healthspan.' Useful mechanistically; not a proven outcome yet.",
        source: "Meta-analysis of 12 RCTs (longevity evidence reviews)",
        date: "reviewed 2026",
      },
      {
        title: "Multicenter RCT: 600-900 mg/day NMN improved 6-minute walk distance",
        summary:
          "In 80 healthy middle-aged adults, NMN at 600-900 mg/day improved six-minute walking distance versus placebo, alongside the expected NAD+ rise. It's one of few functional (not just biomarker) endpoints reported for NMN in humans.",
        tag: "NMN",
        region: "Asia-Pacific",
        originalLanguage: "English",
        evidence: "emerging",
        whyItMatters:
          "A functional performance endpoint is more meaningful than a blood marker alone — but this is a single trial of modest size and needs replication.",
        source: "Multicentre RCT, healthy middle-aged adults",
        date: "2023-2024",
      },
      {
        title: "Urolithin A: mitochondrial and immune-aging signals keep building",
        summary:
          "Human data indicate urolithin A improves mitochondrial efficiency and muscle endurance, with 2025 work extending to immune-cell aging. VO2 max results remain mixed across studies.",
        tag: "Urolithin A",
        region: "International",
        originalLanguage: "English",
        evidence: "emerging",
        whyItMatters:
          "One of the more grounded longevity compounds — safe, well-tolerated, with real human data behind the mitochondrial claims rather than only mouse studies.",
        source: "Nature Aging (2025) and related urolithin A literature",
        date: "2025",
      },
      {
        title: "Correct real deficiencies first: vitamin D, omega-3, magnesium still win on evidence",
        summary:
          "2026 evidence-based reviews keep landing on the same unglamorous conclusion: the highest-ROI interventions for most adults are fixing actual deficiencies in vitamin D, omega-3, and magnesium — then retesting bloodwork at 3 months to confirm the supplement is doing anything.",
        tag: "Vitamin D / Omega-3 / Mg",
        region: "International",
        originalLanguage: "English",
        evidence: "strong",
        whyItMatters:
          "Bloodwork-guided correction of deficiencies is where the strongest evidence sits — directly relevant if you track labs before layering on exotic compounds.",
        source: "Evidence-based longevity supplement reviews (2026)",
        date: "2026",
      },
      {
        title: "Spermidine and senolytics: promising anti-inflammatory data, early longevity claims",
        summary:
          "Compounds like fisetin and quercetin reduce the inflammatory marker hs-CRP in meta-analyses and show senolytic (senescent-cell-clearing) effects in early human protocols. The anti-inflammatory case is moderate; the leap to longevity outcomes remains early-stage.",
        tag: "Senolytics",
        region: "International",
        originalLanguage: "English",
        evidence: "early",
        whyItMatters:
          "Intermittent high-dose senolytic protocols are being explored under medical supervision — interesting, but durable-longevity evidence isn't there yet.",
        source: "Meta-analyses of hs-CRP; early senolytic human protocols",
        date: "2026",
      },
    ],
  },

  crohns: {
    date: "July 2026",
    stories: [
      {
        title: "Tulisokibart (anti-TL1A): genetics-guided antibody advances toward Crohn's remission",
        summary:
          "Tulisokibart, an anti-TL1A antibody whose target was identified through IBD genetics and immunology work at Cedars-Sinai, showed potential for inducing remission in Crohn's, building on earlier positive ulcerative colitis results. Researchers describe it as a genuinely new IBD mechanism.",
        tag: "anti-TL1A biologic",
        region: "USA",
        originalLanguage: "English",
        evidence: "emerging",
        whyItMatters:
          "A new mechanism matters most for people who've cycled through existing biologics without durable response. Data presented at Digestive Disease Week 2026.",
        source: "Cedars-Sinai / Digestive Disease Week 2026",
        date: "presented 2026",
      },
      {
        title: "Genetics-guided small molecule targets the CARD9 immune pathway",
        summary:
          "A small molecule ('compound 6') derived from genetic analysis gently dampens an overactive CARD9 immune pathway implicated in Crohn's, aiming for a more precise, potentially safer strategy than broad immunosuppression. Clinical trials are underway.",
        tag: "CARD9 small molecule",
        region: "USA",
        originalLanguage: "English",
        evidence: "early",
        whyItMatters:
          "Precision, genetics-guided targets could eventually mean fewer side effects than blanket immune suppression — but this one is still in early clinical testing.",
        source: "Reporting on published CARD9 research",
        date: "February 2026",
      },
      {
        title: "Kono-S anastomosis: long-term data show better bowel symptoms and social function",
        summary:
          "The bowel-sparing Kono-S technique reshapes the reconnection after resection to reduce recurrence at the join. Long-term SuPREMe-CD follow-up found significantly better bowel-symptom and social-function scores at 54 months versus conventional side-to-side anastomosis. Newer randomized recurrence data remain not-yet-definitive.",
        tag: "Kono-S surgery",
        region: "Europe",
        originalLanguage: "English",
        evidence: "strong",
        whyItMatters:
          "For anyone facing ileocecal resection, the surgical technique itself may influence how you feel and function years later — worth discussing with an IBD-dedicated surgeon.",
        source: "SuPREMe-CD trial; Int J Colorectal Dis (2026)",
        date: "2025-2026",
      },
      {
        title: "Stapled vs. handsewn Kono-S: comparable safety, shorter operating time when stapled",
        summary:
          "A single-center study (Tel Aviv, 2023-2025, 25 patients) directly compared stapled and handsewn Kono-S anastomosis. Stapled was significantly faster (median 151 vs. 203 minutes) with comparable complication rates — the first direct head-to-head of the two techniques.",
        tag: "Kono-S technique",
        region: "Middle East",
        originalLanguage: "English",
        evidence: "emerging",
        whyItMatters:
          "Refinements like this make the recurrence-reducing surgery quicker and more practical to adopt widely — small study, but a useful surgical detail.",
        source: "Single-center cohort, Tel Aviv Medical Center",
        date: "2025",
      },
      {
        title: "CDED diet outperforms Mediterranean diet for inducing remission in adults",
        summary:
          "An open-label RCT in adults with mild-to-moderate Crohn's compared the Crohn's Disease Exclusion Diet (CDED) against a Mediterranean-diet control. Remission favored CDED strongly: 79.2% vs. 42.9% at 24 weeks. Five CDED patients dropped out early due to intolerance, and the diet is demanding.",
        tag: "CDED diet",
        region: "Europe",
        originalLanguage: "English",
        evidence: "strong",
        whyItMatters:
          "A structured, whole-food dietary lever with real trial support — relevant for anyone wanting a non-drug option, though adherence is the hard part and it should be dietician-supervised.",
        source: "Eur J Clin Invest 2025;55:e14389",
        date: "January 2025",
      },
    ],
  },
};

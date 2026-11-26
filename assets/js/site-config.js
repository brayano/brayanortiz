/**
 * Central site configuration for brayanortiz.com and brayanortiz.com/links
 *
 * ============================================================================
 * ONE-LINE ANNOUNCEMENT SWAP (January 2027)
 * Update the headline, subtitle, and title fields inside `profile` below
 * (and optionally mirror them in `index.html` / `links/index.html` meta tags)
 * when announcing a new role.
 * ============================================================================
 */
(function (global) {
  "use strict";

  var SUBSTACK_PUBLICATION_URL = "https://boxboxanalytics.substack.com";
  var SUBSTACK_EMBED_URL = "https://boxboxanalytics.substack.com/embed";

  global.SITE_CONFIG = {
    profile: {
      fullName: "Brayan Ortiz",
      documentTitle:
        "Brayan Ortiz — Decision Science Leader & Applied Scientist | Ph.D. Biostatistics",
      heroEyebrow: "DECISION SCIENCE & APPLIED STATISTICS",
      heroHeadline: "Decision Science Leader & Applied Scientist",
      heroSubtitle: "Ph.D. Biostatistics · University of Washington",
      heroBio:
        "Ph.D. in Biostatistics from the University of Washington with 12+ years designing causal inference systems, stochastic optimization models, and large-scale experimentation platforms. Leading multidisciplinary science teams and building Box Box Analytics.",
      bioHubSubtitle: "Decision Science Leader • Founder, Box Box Analytics"
    },

    links: {
      linkedin: "https://www.linkedin.com/in/brayan-ortiz",
      github: "https://github.com/brayano",
      bbaGithub: "https://github.com/brayano",
      instagram: "https://www.instagram.com/boxboxanalytics",
      substack: SUBSTACK_PUBLICATION_URL,
      tiktok: "",
      cv: "assets/docs/OrtizBrayan_resume_2026.pdf"
    },

    features: {
      // Flip to `true` and set `links.tiktok` once the @boxboxanalytics TikTok launches.
      tiktokEnabled: false
    },

    substack: {
      embedUrl: SUBSTACK_EMBED_URL,
      publicationUrl: SUBSTACK_PUBLICATION_URL
    },

    formspree: {
      endpoint: "https://formspree.io/f/mgakqnkr"
    },

    bbaTeardowns: [
      {
        id: "clinical-trial-f1",
        sectorLabel: "TEARDOWN 01 · CAUSAL ATTRIBUTION",
        title: "How We Model F1 Like a Clinical Trial",
        subtitle: "Mixed-effects & causal attribution",
        summary:
          "Formula 1 performance is deeply confounded by car machinery, track evolution, traffic, and tire compound age. By framing stint-level telemetry through hierarchical mixed-effects models and longitudinal clinical trial methodology, we separate driver skill from chassis pace across shifting grid baselines.",
        methodology: [
          "Random intercepts for driver-chassis pairs nested across circuit archetypes and fuel-corrected stints.",
          "Covariate adjustment for clean-air gaps, compound degradation curves, and track temperature drift.",
          "Empirical Bayes shrinkage to stabilize pace deltas across sparse wet-weather or mid-season upgrades."
        ],
        tags: ["Mixed-Effects", "Causal Inference", "Biostatistics", "FastF1"],
        articleUrl: ""
      },
      {
        id: "overtaking-produce-wins",
        sectorLabel: "TEARDOWN 02 · RACE STRATEGY",
        title: "Does Overtaking Actually Produce Wins?",
        subtitle: "Telemetry & strategy teardown",
        summary:
          "Raw overtake counts reward midfield recovery drives and penalize dominant pole-to-flag control. Using micro-sector delta traces and undercut/overcut counterfactuals, we decompose when passing on track creates genuine expected championship points versus when pit-window positioning already settled the outcome.",
        methodology: [
          "Micro-sector corner-exit speed differentials paired with DRS activation and dirty-air time loss.",
          "Counterfactual stint simulation contrasting track-position defense against fresh-rubber undercut windows.",
          "Survival-style hazard estimation for pass completion probability by tire age delta."
        ],
        tags: ["FastF1 Telemetry", "Counterfactuals", "Pit Strategy", "Race Pace"],
        articleUrl: ""
      },
      {
        id: "sequential-testing-pit-wall",
        sectorLabel: "TEARDOWN 03 · REAL-TIME DECISIONS",
        title: "Sequential Testing on the Pit Wall",
        subtitle: "Live race decision-making under uncertainty",
        summary:
          "Race engineers cannot wait for full-stint sample sizes before calling a box-box window. Adapting always-valid sequential hypothesis tests and group sequential boundaries from operational experimentation, we show how teams can detect tire cliff-off and pace crossovers early without inflating false-positive stops.",
        methodology: [
          "Anytime-valid confidence sequences calibrated on lap-time residuals and fuel-burn trajectories.",
          "Buffer-guarded stopping rules to distinguish transient yellow-sector noise from genuine tire degradation.",
          "Dynamic pit-window loss matrices balancing safety-car hazard rates against undercut exposure."
        ],
        tags: ["Sequential Testing", "Confidence Sequences", "Pit Strategy", "Uncertainty"],
        articleUrl: ""
      }
    ]
  };
})(window);

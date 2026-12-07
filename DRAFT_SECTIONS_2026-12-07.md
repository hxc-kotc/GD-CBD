# Draft sentence-by-sentence outlines — 2026-12-07

Working file, not final. Companion to `MANUSCRIPT_OUTLINE_2026-12-07.md` (the reconciled status map). This file holds the actual sentence-by-sentence content the PM is translating into their own words, section by section, as it's produced.

---

## 1. Introduction

### 1.1 Clinical Context (kept short — context for one of two examples, not the paper's whole premise)

1. Post-operative pain remains common and often poorly controlled: ~80% of surgical patients report pain post-op [Apfelbaum 2003], with 31% still moderate-to-severe at day 1 after discharge and 58% at 1-2 weeks [Park 2023].
2. Inadequately managed post-op pain delays recovery, worsens quality of life, and in some patients becomes chronic post-surgical pain [Gan 2017; Snell 2025].
3. Current analgesic options (opioids, NSAIDs, local anesthetics) carry well-known limitations — one sentence here, not a review; this just motivates "why a new approach," not a case for a pain-development program.

### 1.2 Drug Background (expanded — carries more weight now)

4. CBD is a non-psychoactive cannabinoid with known anti-inflammatory and analgesic activity, acting in part through CB2 receptor engagement.
5. CBD's clinical translation for pain has been limited by its own pharmaceutics, not its pharmacology: aqueous solubility is only ~0.7-10 ug/mL, forcing non-aqueous vehicles or high doses with inconsistent systemic exposure.
6. GD-CBD raises aqueous solubility by orders of magnitude (>200 mg/mL) and is roughly 6-fold more potent than free CBD at CB2 on a drug-equivalent basis [2026-11-02 session data] — conjugation isn't just a delivery fix, it changes target engagement.
7. No peer-reviewed dendrimer-CBD pain data exists yet; this lab's own conference materials (2025 CRS abstract) already report multi-day efficacy and a patent is filed — state what's already public, claim nothing beyond it.

### 1.3 Study Rationale

8. The glucose dendrimer platform has established precedent for CNS/neuroinflammatory delivery, including preferential uptake by activated immune cells at sites of injury or inflammation [Gusdon 2022 mechanism].
9. A CB2 agonist strategy is only as good as CB2 being a relevant target at the site of insult. Existing literature on CB2 upregulation after injury is fragmentary but not absent — Sujatha was explicit this is not a go/no-go gate for the paper ("if you're able to get literature evidence that CB2 goes up, then it's fine"). This paper aims to add its own direct evidence across several systems, strengthening rather than replacing the literature case — **do not word this as already-demonstrated fact; as of the last check, none of the CB2-overexpression stains/blots had actually been run yet.**
10. Hypothesis: a single dose of GD-CBD, by resolving CBD's solubility limitation and engaging a receptor upregulated at the injury site itself, will produce a more potent and more durable effect than free CBD.
11. Tested in two deliberately distinct, acute injury models — flank-incision pain (this paper's own cohorts) and pilocarpine-induced status epilepticus (collaborator data) — as two worked examples of the same mechanism, not two halves of a combined development program.

---

## 2. Materials and Methods

### 2.0 In Vitro — TWO cell systems, not one (corrected 2026-12-07, caught by audit)

**This was wrong until today: the draft had collapsed Sujatha's decision down to microglia only.** The actual decision (2026-11-02 session) is two in-vitro systems, each showing CB2 upregulation after insult and each getting an inflammatory efficacy readout:
1. **Microglia** (LPS-activated) — kept over macrophages, explicitly: "I would not do macrophage and microglia. Pick just one... the microglia would be right."
2. **HT-22 neurons, glutamate-injured** — a second, separate system: "neuron glutamate injury... CB2 expression is going up in both [cell lines]... you could just do inflammatory for both of them, that's totally fine."
Both arms get: CB2-overexpression evidence (stain/blot, not yet run as of last check) + an inflammatory efficacy readout. Don't draft "microglia only" anywhere in Methods or Results — both systems are real content.

### 2.0a Liver microsomal metabolic stability — missing entirely until today (caught by audit)

**This has no home anywhere in the drafts and needs one.** Sujatha explicitly kept this as real content: "should we do liver metabolism?" / "Yeah, yeah. Especially CBD." Framed as a **stability** question (how fast GD-CBD vs. free CBD is metabolized), not a toxicity question — don't let it drift into the cut toxicity-figure territory. Add a Methods subsection (liver microsome assay, free CBD vs. GD-CBD) and a Results home for it (likely alongside Figure 1's formulation/stability content, not Figure 4). Needs the actual assay protocol from whoever ran it (Kavi, per the original plan) before this can be drafted past a placeholder.

### 2.1 Synthesis and Characterization

1. GD-CBD synthesized by CuAAC ("click") conjugation of CBD-PEG4-azide to GD2-acetylene, per the chemist's own real synthesis scheme.
2. CBD loading by 1H NMR: Batch 4, 11% [confirmed 2026-11-23]. Not the 10% placeholder or the unrelated 12.5% R01-proposal figure.
3. Size (DLS), zeta potential, purity (HPLC/MS) once final for Batch 4.
4. GD-Cy5 is a separate compound from GD-CBD — dendrimer alone, Cy5-labeled, biodistribution only. Keep distinct in text.
5. Release kinetics — confirm whether the full multi-day curve was actually run on Batch 4 before the final cohort's surgery (as of 2026-11-23 it had not been).
6. OPEN: vehicle composition. GD-CBD in plain sterile saline, no cosolvent (confirmed against the 2025-06 V20 solution-prep request). Free CBD/vehicle-control cosolvent given verbally as 10% DMSO + 2% Tween-80 — never backed by a written source. Get the actual record before drafting this sentence.
7. Dose: 3 mg/kg CBD-equivalent, IP, immediately post-closure. State 10/30 mg/kg arms are out of scope (single dose tested, no dose-response claim).

### 2.2 Flank Incision Model

**Animals**
8. Rat, Sprague Dawley, female [not male — V12, V13, V25 all documented female; September outline says male, a real correction], 250-350 g at surgery depending on cohort.
9. Housing/facility/IACUC protocol per standard.
10. Sex/estrous phase (untracked) is a named limitation, revisited in Discussion.

**Treatment groups**
11. Three arms, one dose (3 mg/kg CBD-equivalent): GD-CBD, free CBD, vehicle.
12. Final cohort (V25) split: GD-CBD n=4, vehicle n=3, free CBD n=2 — reconfirmed the day before V25's surgery.
13. Pooling: GD-CBD/vehicle data pool across V12, V13, V25 (three independent preparations). Free CBD pools across V12, V20, and V25 — V13 had no free-CBD arm; V20's inclusion is a specific, named exception to an otherwise-excluded set of historical cohorts.
14. Blinding: chemist-coded treatment; testers blinded through data collection, per V25's actual randomization record.

**Behavioral assessments**
15. Von Frey up-down method, medial and lateral sites 3-4mm from incision.
16. Timepoints: baseline (2 days pre-surgery); ~2h and ~4.5h on surgery day (no 6h reading — checked directly against V12/V13 raw data); then roughly daily ~22-24h through ~168h, grid varies slightly by cohort.
16a. Baseline is the **average of the pre-surgery readings, not the max** — a deliberate choice: "average will be better... the max might just give us a false value." Missing from the draft until today; needs to be stated this way in Methods, not left implicit.
16b. **Duration caveat, don't overclaim:** Sujatha's read of the existing data is "it doesn't last up to 168, it lasts up to 120 hours is probably what we're going to have to say." The AUC window stays 24-168h (prespecified), but any sentence describing how long the effect "lasts" should say ~120h, not imply it holds through the full 168h window.
17. 50% threshold via bioapps.shinyapps.io/von_frey_app, "Exact" delta setting — calibrated against this cohort's own computed values, zero mismatches across 95 check points.
18. RESOLVED 2026-12-07: ropivacaine 0.25%, 200 uL per side, injected on both sides of the incision (400 uL total). Reconciles the "200 vs 400" conflict — the manuscript documents (200 uL) and the raw V21 file ("400 uL") were describing the per-side dose and the total volume, not disagreeing.

**Tissue collection**
19. Skin excised, fixed in 10% NBF, currently in 70% ethanol long-term storage (as of 2026-12-07).
20. Paraffin-embed, section, H&E, standard.
21. OPEN, suggestion offered 2026-12-07: **CD68 (pan-macrophage)** — directly tests the paper's own existing claim ("reduced inflammatory profiles in GD-CBD group"), routine antibody. Alternates: Iba1 (closer to the CB2-overexpression panels elsewhere) or MPO (if an early/acute-specific neutrophil window is wanted instead of the broader macrophage signal). Still needs the user/PI's actual choice.

### 2.3 Biodistribution — rebuilt, not the September design

22. September's design (Cy5-GD-CBD, 4h/24h/7d kinetics, DRG/spinal-cord quantification, colocalization) was explicitly rejected 2026-11-02 ("No, no. Never" to a 21-animal biodistribution study).
23. Real design: existing GD-Cy5 material from the flank-incision cohort, representative cryosections, n=3 target + one no-dendrimer negative control.
24. Qualitative localization only — DRG neurons and glia, no quantification, no IVIS.
25. OPEN: confirm the n=3 sections and negative control actually exist in hand, and where the tissue physically is. Unconfirmed as of last check.

### 2.x Status Epilepticus / Seizure Model (collaborator's data) — added 2026-12-07, was missing from the first Methods pass

1. This subsection should be drafted with the collaborator, not reconstructed independently — it's their model, cohort, and protocol.
2. Model: pilocarpine-induced status epilepticus (mecp2 background), per the collaborator's CRS 2025 conference data.
3. Dosing/recording timeline: methyl scopolamine pretreatment, pilocarpine 30 min later, then saline/free CBD/GD-CBD 15 min after, 120 min video recording and scoring.
4. FLAG explicitly in text: epilepsy dose is 30 mg/kg IP, 10x the 3 mg/kg pain dose. Needs a sentence of actual pharmacological justification, not left unexplained.
5. Groups/n as of now: Pilo/Saline n=11-13, Pilo/CBD n=5, Pilo/GD-CBD n=7. State plainly this is not the final n — collaborator has said more data is coming.
6. Readouts: % time seizing, % time in generalized (stage 3-6) seizure, 15-min-binned severity over 120 min, 48h survival (point estimate + Kaplan-Meier), stage-6 seizure duration.
7. Attribute this data/analysis to the collaborator explicitly in text.

### 2.6 Statistical Analysis — do not draft from the September plan as-is

26. Primary endpoint: per-animal AUC, 24-168h, as % of baseline [frozen plan's window — confirm this, not September's "0-168h excluding -24h baseline," was what was actually used for V25's analysis].
27. Primary test: exact, one-sided, rank-based test, GD-CBD vs vehicle, within cohort, pooled across cohorts with cohort as a stratum. NOT the ANOVA+Tukey/LMM from the September outline — genuinely different statistical approaches.
28. Replication/success criterion: GD-CBD/vehicle AUC ratio >=2, exact test p<=0.05 one-sided; at 4 GD-CBD vs 3 vehicle this requires every GD-CBD animal to outperform every vehicle animal.
29. Secondary: per-animal recovery slope, baseline to ~72h, via linear regression across early timepoints (not a two-point slope — tried first, found too noise-sensitive). Prespecified before V25 unblinded.
30. If a parametric model (LMM/ANOVA) is kept as a descriptive supplement, label it explicitly secondary/exploratory, not equal-standing to the prespecified primary test.

**Three items flagged OPEN above (#6 vehicle, #18 ropivacaine, #26/27 stats window+test) are factual claims for a Methods section, currently unverified. Resolve before drafting those specific sentences.**

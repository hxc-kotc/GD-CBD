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

8. The glucose dendrimer platform has established precedent for CNS/neuroinflammatory delivery, including preferential uptake by activated immune cells at sites of injury or inflammation. **Citation check (2026-12-07): don't cite Gusdon 2022 as if it demonstrates this mechanism directly** — it's a clinical trial that cites the uptake mechanism from its own earlier preclinical references (its refs 12, 14, 16, 18-20) and offers only indirect, hedged clinical support (PK consistency + a dose-sparing efficacy argument, explicitly "probably" responsible, not proven). Cite those underlying preclinical papers for the mechanism itself; Gusdon 2022 is fine to cite separately for the clinical dose-sparing consistency argument specifically.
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
2. CBD loading by 1H NMR: Batch 4, 11% [confirmed 2026-11-23]. Not the 10% placeholder or the unrelated 12.5% R01-proposal figure. **Report loading both ways, per Sharma 2024's convention**: wt% AND molecules-of-drug-per-dendrimer (their GD2-VPA: "6 wt%... ~7-8 molecules of VPA attached," both from the same NMR integration) — don't give only the wt% number.
3. Size (DLS), zeta potential, purity (HPLC/MS) once final for Batch 4. **Template from Sharma 2024 (same lab, same platform) for exactly how to report this:** MALDI-TOF calculated-vs-found mass pairs at every synthetic intermediate, not just the final conjugate; HPLC purity % + retention time per compound; DLS/zeta with exact concentrations stated (0.5 mg/mL for size, 0.2 mg/mL in 10 mM NaCl for zeta, triplicate). One dedicated 4-panel characterization figure for the final conjugate (size/zeta/MW/purity), synthesis-intermediate characterization kept in the synthesis subsections.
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

0. **Check this with the collaborator first (2026-12-07 addition): Sharma 2024 (GD2-VPA, this same lab) uses the exact same pilocarpine/scopolamine protocol family** — scopolamine methyl nitrate 2 mg/kg IP, pilocarpine 280-300 mg/kg IP 30 min later, treatment 15 min after that, full Racine 0-6 scale (reproduced verbatim in their Methods 2.5.3), 180 min recording, blinded scoring. **This may literally be the same protocol your collaborator is running** — if so, cite Sharma 2024 directly for Methods instead of reconstructing from the figure captions, and match their Racine-scale description verbatim rather than redescribing it.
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

---

## 3. Results

### 3.1 Characterization of GD-CBD Conjugate
1. Report Batch 4's confirmed properties: 11% CBD loading (1H NMR), plus size/zeta/purity once those specific Batch 4 numbers are finalized — don't carry over an older batch's numbers as if they're Batch 4's.
2. CB2 functional potency: GD-CBD ~6-fold more potent than free CBD on a drug-equivalent basis, with more concentration points added since the first pass.
3. Two in vitro systems, both reporting CB2 upregulation plus an inflammatory efficacy readout: LPS-activated microglia, and glutamate-injured HT-22 neurons.
4. Liver microsomal stability (free CBD vs. GD-CBD) — hold this sentence until the actual assay data are in hand. **Caution from Porterfield/Sharma 2023 (galactose-dendrimer liver paper, read 2026-12-07): that paper has no microsomal stability assay at all, and its liver story is active ASGPR receptor-mediated hepatocyte targeting via galactose — a mechanism glucose-dendrimer (GD-CBD's platform) does not share.** Don't let this section's framing borrow any hepatocyte-targeting language from that paper; this is a passive metabolic stability comparison, a different claim entirely.
5. Release kinetics — report once confirmed the full multi-day curve was actually run on Batch 4 before the final cohort's surgery.

### 3.2 Validation of the Flank-Incision Model
6. Baseline thresholds across V12, V13, V25 — report consistency, not a generic n.
7. Ropivacaine (0.25%, 200 uL/side, 400 uL total) confirms ongoing sensitization at the final test — settled protocol detail.

### 3.3 GD-CBD Efficacy — the paper's central result
8. Report as a two-stage claim. Exploratory look (done): V25's % of baseline time course shows GD-CBD separating from vehicle/free CBD, shape consistent with V12/V13. Real analysis (not yet done): per-animal AUC, 24-168h, exact one-sided rank-based test, pooled with cohort as a stratum. Don't let the exploratory look stand in for the real test.
9. Replication/success criterion once the real test runs: AUC ratio >=2, p<=0.05 one-sided; at 4 GD-CBD vs 3 vehicle, every GD-CBD animal must beat every vehicle animal.
10. Secondary slope — pending the two-point-vs-regression decision with Sujatha.
11. Duration: ~120h is the real window, not the full 168h AUC window.
12. Free-CBD comparator pooled across V12, V20 (one arm only), V25 — state explicitly; V13 never had a free-CBD arm.

### 3.4 Biodistribution
13. GD-Cy5 qualitative localization, DRG neurons/glia, no quantification — hold this subsection until tissue existence is confirmed.

### 3.5 Histological Assessment
14. H&E across arms — morphology, inflammatory infiltration, suture-site response.
15. IHC quantification — report once the marker (CD68 suggested; alternates Iba1, MPO) is chosen and stained.

### 3.6 Epilepsy (collaborator's data)
16. Collaborator's 8-panel dataset: seizure duration/severity reduction, improved 48h survival; n stated as not final.
17. Keep the 30 vs 3 mg/kg dose difference visible in Results, not only in Methods.

## 4. Discussion

### 4.1 Summary of Main Findings
1. Lead with the CB2/formulation claim, not a pain claim.
2. State the pain result's real strength once the actual exact-rank-test result is in.

### 4.2 Mechanism Insights
3. Lead with CB2 overexpression after insult — hedged as this paper's own supporting evidence, not settled literature fact — plus the solubility/formulation story. **Evidentiary gap worth flagging to Sujatha, not fixing by drafting around it:** Sharma 2024 (same lab, GD2-VPA) doesn't just assert its uptake mechanism, it experimentally demonstrates it — activity-dependence, pharmacological transporter blockade, and a negative-control dendrimer that shows no uptake. Nothing of that rigor is currently planned for GD-CBD's CB2 story; worth knowing that's the lab's own bar before deciding how strongly to claim the mechanism.
4. **Revised per lab house convention (Sah 2023, Sharma 2024 — both frame the dendrimer strictly as a targeting/delivery vehicle, never as independently bioactive):** don't frame this as "the dendrimer changes what CBD does." The house-consistent version of the potency claim is **potency gain via targeted local bioavailability** — conjugation concentrates CBD at the site where CB2 is upregulated, which is why less drug produces more effect, not because the dendrimer itself has pharmacological activity. State the 6-fold potency shift this way, benchmarked against equimolar free CBD (Sah 2023's own phrasing: "more potent and efficacious when compared to the equivalent amount of the free drug" is a direct, reusable template).

### 4.3 Clinical Translation Potential
5. Constrain to what's already public (2025 CRS abstract, patent filed).
6. Option A: lead with post-op pain (opioid-sparing framing, large population). Option B: lead with the platform itself — CB2-agonist delivery, pain and seizures as two proofs of concept. B is more consistent with the "CB2 paper, not pain paper" reframing — your and Sujatha's call.
7. State only the advantages actually shown: solubility, potency, (pending) duration.

### 4.4 Study Limitations
0. **Structure option, added 2026-12-07:** this lab's own papers (Sah 2023, Sharma 2024) don't use a dedicated "Limitations" heading — they interleave strengths and limitations under a forward-looking section like "Potential for clinical translation and challenges," each caveat paired immediately with what future work would resolve it. Option A: keep a dedicated Limitations heading (more conventional for a pain-journal audience). Option B: match house style with an interleaved "challenges and future directions" framing. Not mine to pick.
8. Small n; one independent new preparation as the replication test.
9. No in vivo dendrimer-only control — claim narrowed to "GD-CBD vs. vehicle and free CBD," never "CBD is the active component."
10. Single sex (female), estrous phase untracked.
11. Single dose (3 mg/kg); 10/30 mg/kg out of scope.
12. Hepatotoxicity, hemocompatibility/complement, locomotor/sedation — none assessed; check whether terminal serum was banked before writing off hepatotoxicity.
13. Cross-species markers (epilepsy tissue mouse, pain tissue rat) if drawn anywhere.
14. Batch-history disclosure is partial by deliberate choice (V12/V13/V20-partial/V25 only) — a decision, not an oversight.
15. The plan's existing "ACN vehicle" limitation sentence is stale — needs rewriting once vehicle composition is confirmed.
16. Oxidation state (HU-331) not fully analytically resolved.

### 4.5 Future Directions
17. Chronic pain modalities, other indications for the platform, mechanistic follow-up (HT-22/microglia as a bridge), dose-response, IND-enabling path.

## 5. Conclusions
18. One paragraph: (1) GD-CBD overcomes CBD's two real limitations (solubility, modest CB2 potency) in one conjugate; (2) demonstrated in two independent acute-injury models; (3) novel contribution = CB2-targeted delivery platform, not a pain-specific claim.

## References
19. 30-50 refs typical. Populate from the literature-check findings on file (free-CBD dose-response inverted-U; estrous-phase dependence; no published dendrimer-CBD pain paper; no published DRG biodistribution for glucose dendrimers) plus the four comparator papers in hand (Sharma 2024, Sah 2023, Gusdon 2022, Porterfield/Sharma 2023, all in `literature/comparator_papers/`) and whatever else gets sent.

## Figures and Tables
Fig 1 (chemistry — real synthesis scheme; panel e cut; liver-stability data needs a home here once it exists). Fig 2 (in vitro — two systems now, microglia + HT-22). Fig 3 (epilepsy, collaborator's real 8-panel, n not final). Fig 4 (pain efficacy, panel g = slope, method pending). Fig 5 (cut). Fig 6 (biodistribution — on hold pending tissue confirmation). Unnumbered CB2-overexpression cross-model panel. Table S1 (V12/V13/V20-partial/V25).

## Status of open items as of 2026-12-07
1. Title/framing — RESOLVED: CB2-first.
2. Vehicle composition (free CBD/vehicle) — still checking.
3. Ropivacaine dose — RESOLVED: 200 uL/side, 400 uL total.
4. Secondary slope method — still checking with Sujatha.
5. IHC injury marker — suggested CD68 (alternates Iba1, MPO), pending final choice.
6. Biodistribution tissue — still unconfirmed.

Outline is now complete start to finish. Also published as a Claude Docs artifact: https://claude.ai/artifact/XEWsyztW9w3DjpdUH3wUgq

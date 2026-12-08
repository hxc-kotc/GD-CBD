# GD-CBD manuscript outline — write-from draft plan

Every section is laid out the same way, so you can draft straight down it:

- **DRAFT NOW** — the sentences, in the order they would appear in the paragraph. Draft down the numbers; drop to an indented sub-bullet only when you need the reason behind a sentence, which is usually the reason a reviewer would push back on it.
- **GRANT TEXT TO ADAPT** — passages from the R01, quoted verbatim, each classed **LIFT** (usable almost as-is; the note says what minimal change is needed), **ADAPT** (substance reusable, grant framing must change) or **DO NOT LIFT** (with the reason — aims language, forward-looking "we will", significance inflation, or a number whose basis is a specification rather than a measurement).
- **BLOCKED — DON'T DRAFT YET** — tagged (PI) for Sujatha's or the author's decision, (data) for something answerable from records that exist, (action) for work someone has to do, (collaborator) for the epilepsy arm. Each says what unblocks it.
- **REFERENCE** appears in a few sections only, where context shapes the wording without being content to draft.

Two conventions throughout. Items are sentence-level content to be rewritten in the author's own words, never prose to paste. **Square brackets mark a value that must come from raw data, never from a summary of it.**

Grant quotes come from `Downloads\Dendrimer papers\Pain R01_v17 (1).docx` and `Pain_R01_v17_CBD_pain_R01_ResearchStrategy_2026-10-15.pdf`, with `Pain_R01_v10_no_references_2026-03-13.pdf` for comparison. **Do not quote `sources/cbd_pain_r01_proposal.md`** — it is a lossy paraphrase of a lossy text extraction, and two errors in an earlier version of this outline came from trusting it.

Cross-references are to sections, not item numbers, so that renumbering a section cannot strand them.

The fully annotated version of this outline — every source quote, every provenance note, the reasoning behind each item — is preserved in git history at commit `b0f337b`: retrieve with `git show b0f337b:DRAFT_SECTIONS_2026-12-07.md`. The pre-restructure content-only version is `1db4c62`.

---

## 1. Introduction

### 1.1 Clinical Context

Kept short — this is context for one of two worked examples, not the paper's whole premise.

**DRAFT NOW**

1. The opioid-sparing frame: guidelines recommend multimodal analgesia specifically to reduce opioid exposure, which is the clinical slot a non-opioid, non-psychoactive analgesic would occupy. [citations still needed — see BLOCKED]
2. Scale of the problem: about 21% of U.S. adults report chronic pain and about 7% report high-impact chronic pain that limits daily activities [Rikard 2023, MMWR].
3. Post-operative pain remains common and often poorly controlled: ~80% of surgical patients report post-op pain [Apfelbaum 2003], with 31% still moderate-to-severe at day 1 after discharge and 58% at 1-2 weeks [Park 2023].
4. Inadequately managed post-op pain delays recovery, worsens quality of life, and in some patients becomes chronic post-surgical pain [Gan 2017; Snell 2025].
5. The opioid context, in one sentence: roughly 105,000 U.S. overdose deaths in 2023, most involving opioids [Garnett 2024, NCHS Data Brief].
6. Current options carry well-known limitations — one sentence, not a review, because this motivates "why a new approach," not a case for a pain-development program.

**GRANT TEXT TO ADAPT** (v17 Research Strategy, p1)

- Item 6, opioids and regional analgesia — **LIFT**, tense unchanged:
  > "Opioids provide short-lived relief, contribute to tolerance and dependence, and are associated with opioid-induced hyperalgesia and adverse events that impede recovery. Regional analgesia can improve early pain but is time-limited, often complicated by rebound pain afterwards, and carries risks of toxicity."
  - Two arguments here the outline never made: **opioid-induced hyperalgesia**, and **rebound pain after regional analgesia**. Both are worth keeping.
  - The grant's third clause, on tricyclics/SNRIs/gabapentinoids for neuropathic pain, is off-topic for a post-op paper — omit it. The grant never mentions NSAIDs, which item 6 does.
- Items 2 and 5 — **LIFT** with the citations named above:
  > "Pain is among the most common reasons for medical care, with about 21% of U.S. adults reporting chronic pain and about 7% reporting high-impact chronic pain that limits daily activities."
  > "The public-health impact of opioids remains profound, with 105,000 U.S. overdose deaths in 2023, most involving opioids, underscoring the need for effective, non-addictive analgesics."
- Item 4, consequences — **ADAPT**, it is framed for chronic pain where we want chronic *post-surgical* pain:
  > "Chronic pain is resistant to most medical treatment leading to long-term disorders with psychological effects and significant reduction in quality of life, including loss of the ability to eat, sleep, work or function normally, irritability, decreased energy levels, and weight change. Chronic pain is independently linked with depression and increased risk of suicide."

**BLOCKED — DON'T DRAFT YET**

- (data) **Item 1's guideline citations.** The June draft had two; retrieve them. The grant cites no guideline at all for this sentence — its citation there is the Epidiolex prescribing information, which is not one. Its ref 46, Phillips 2017 (NAM, *Pain Management and the Opioid Epidemic*), is the closer fit but is attached to a different sentence.
- (data) **Day-1 prevalence conflict.** The grant says "49% of patients reporting moderate-to-severe pain on post-operative day 1"; the outline says 31% [Park 2023]. Don't reconcile by picking the bigger number: one of the grant's two citations for it resolves to an opioid-induced-hyperalgesia review, not a prevalence study, so the 49% needs its real source found before use.

### 1.2 Drug Background

Carries more weight now that the paper leads on CB2 and formulation.

**DRAFT NOW**

1. CBD has a strong mechanistic rationale in acute and chronic pain, but its drug properties and adverse-event profile limit therapeutic application.
2. It acts at multiple targets rather than one, which is why its analgesic mechanism is described as multi-target rather than receptor-specific. Keep it short — this is the setup for §4.2's mechanism discussion and for the "why CBD" answer at item 10.
3. Unlike THC, CBD is not a CB1 orthosteric agonist, which is the basis of its non-psychoactive profile and its low abuse liability. This is the sentence that makes "non-psychoactive" defensible rather than asserted.
4. Barrier one, pharmaceutic: aqueous solubility is only ~0.7-10 µg/mL, forcing non-aqueous vehicles or high doses with inconsistent systemic exposure.
5. Barrier two, pharmacokinetic and distinct from solubility: low and variable oral bioavailability with extensive first-pass metabolism. Needed if §4.3 is to argue a formulation advantage.
6. Barrier three, off-target liability: sedation and hepatotoxicity. The rodent anchor is a high-dose oral study at roughly 700 mg/kg reporting hepatotoxicity and behavioral effects; carry Sujatha's caveat with it ("may be formulation related"), which is what makes this an argument for the conjugate rather than against the payload.
7. The sharpest single form of the formulation argument: CBD is oil-only, so **there is no IV route**. That, not solubility in the abstract, is what restricts it to oral and transdermal use, and it is what a saline-soluble conjugate unlocks. [the grant does not make this argument — see GRANT TEXT]
8. GD-CBD raises aqueous solubility by orders of magnitude and, while still a weak CB2 agonist, is a better one than free CBD [magnitude and basis pending — see BLOCKED]. Conjugation addresses the formulation problem and, to a lesser degree, target engagement.
   - Do not write "changes target engagement": that is a category claim and it contradicts §4.2. Keep the "weak agonist" hedge and put the number back only once the basis is known.
9. On where novelty was conceded, so the claim is pitched where it survives review: Reviewer 2 allowed only the glucose chemistry — "Water soluble CBD through dendrimers, although have been attempted, generating a water-soluble through glucose is relatively novel technology" — while writing that "Engineering dendrimers is not novel and has been attempted for several years." A novelty claim resting on "better-delivered CB2 agonist" rather than on the glucose route is claiming the part this reviewer discounted.
10. The payload choice, drafted as a deliberate rationale and not a defensive aside: a weak, well-tolerated, non-psychoactive plant cannabinoid whose limitation is formulation is a better development candidate than a potent synthetic CB2 agonist.
    - The objection to answer is "why CBD? It's like a nothing drug. It's really weak." The answer: "rather than a synthetic cannabinoid, I think plant extract like this probably, which is a weak agonist and we can improve that, may fly better," with solubility as "what we are completely overcoming" and "it's formulation, but we're also improving the CB2 activity."
    - The supporting fact is that the lab's own CB2-specific agonist (HU-series) failed in both the pain and CP work. **The grant contradicts this** — see GRANT TEXT.
11. No peer-reviewed dendrimer-CBD pain data exists yet; this lab's own conference materials (2025 CRS abstract) already report multi-day efficacy and a patent is filed. State what is already public and claim nothing beyond it.
12. Prior preclinical work has shown antinociceptive effects of free CBD across inflammatory, neuropathic, cancer-related and incisional pain models. Needed because §2.1's 3 mg/kg free-CBD comparator dose rests on published efficacy in other labs' incision models, and that justification currently lives only in `DECISIONS.md`.

**GRANT TEXT TO ADAPT** (v17 Research Strategy unless noted)

- Item 1 opener, p1 — **LIFT** the first sentence as printed:
  > "Cannabidiol (CBD) has strong mechanistic rationale in acute and chronic pain, but drug properties and adverse events limit therapeutic application."
- Item 2, multi-target mechanism, p1 — **LIFT**, changing "CBD engages" to a literature-statement framing. This is **broader than the outline's list**: it adds TRPA1, Nav1.7/1.8, glycine receptors and ENT1.
  > "CBD engages multiple pain-relevant pathways without rewarding CB1 agonism: at the neuron level it activates and then desensitizes TRPV1/TRPA1, reduces excitability via state-dependent block of Nav1.7 and Nav1.8, modulates 5-HT1A signaling, and can potentiate inhibitory glycine receptor currents in the dorsal horn. At the immune and glial level, it shifts macrophage and microglial programs toward anti-inflammatory states through CB2-related signaling, PPARγ activation, and ENT1 inhibition to counter peripheral and central sensitization."
  - Note it says "CB2-**related** signaling," not CB2 agonism. Since this paper leads on CB2, do not silently upgrade that phrase.
  - Citations: De Petrocellis 2011; Sait 2020; Rodrigues 2024; Mlost 2020 among refs 14-20.
- Item 3, non-CB1 — **ADAPT, and the grant is weak here.** It never says "psychoactive" and never mentions THC; it says "non-addictive." Usable fragments: "without rewarding CB1 agonism" and "avoiding addiction liability and respiratory depression that limit opioids" [Mlost 2020]. **Respiratory depression** is an argument the outline does not make and should.
- Item 5, pharmacokinetics, p1 — **LIFT**:
  > "However, free CBD has poor aqueous solubility and low oral bioavailability with strong first pass metabolism and food effects, increasing variability. Short systemic half-life and broad tissue distribution necessitate higher or more frequent dosing which can increase adverse effects. Clinically relevant drug-drug interactions (DDI) arise from inhibition of major metabolic enzymes and transporters, creating challenges for peri-operative and polypharmacy use."
  - Citations: Hossain 2023 (CBD solubility); Qian 2024 (CBD/THC PK and DDI).
  - The **peri-operative polypharmacy** DDI argument is a better version of what §4.3 currently says and belongs there too.
- Item 6, off-target liability — **ADAPT.** The grant's evidence base is the Epidiolex *label*, i.e. clinical doses, not a rodent study:
  > "Epidiolex has been associated with somnolence, diarrhea, decreased appetite, and DDIs, and carries an antiepileptic-class warning for suicidal ideation, all of which necessitate monitoring and complicate broader pain use."
  > "…carry dose-limiting adverse effects, including sedation, liver enzyme elevation, and DDIs."
  - These label liabilities are a concrete, citable version of item 6 [Epidiolex prescribing information]. The grant has neither the 700 mg/kg study nor the formulation caveat, so item 6 needs both sources.
- Item 7, no-IV-route — **the grant does not make this argument at all.** It never writes "oil," "IV route" or "transdermal" for CBD; intravenous appears only as hydroxyl-dendrimer clinical precedent. Nearest fragments are "enabling safe, convenient administration modalities/formulations" and "Potential to achieve analgesia via convenient systemic administration modalities (e.g., oral, subcutaneous)." This argument has to be built from the CBD literature, not lifted.
- Item 10 — **DO NOT LIFT, and record the conflict.** The grant offers HU-308 and CP 55,940 as viable fallbacks: "we will consider alternative linker chemistry (e.g., disulfide, linker length, or cannabinoids (e.g., HU-308, CP 55,940) that are compatible with our synthesis approach and have shown analgesia in preclinical or clinical studies." Item 10's supporting fact is that the lab's HU-series agonist *failed*. Both cannot stand; the grant's version is the forward-looking one.
- Item 12, comparator dose — **LIFT**, p6:
  > "Published studies show that even 10x higher free CBD doses do not reverse mechanical hypersensitivity to baseline in related incisional pain models, supporting substantial dose sparing with GD-CBD (Redmond, 2025; Genaro, 2017)."
  - The only two author-year citations in the whole document. Note "related incisional pain models" is not flank-specific, and item 12 wants a flank justification.
  - This sentence does triple duty: item 12, §4.2's potency-via-exposure argument, and the dose-sparing framing in §4.3.
- **DO NOT LIFT**, p1, no citation and no data in this paper to support it:
  > "Finally, much of the CBD dose reaches off-target tissues rather than the neurons and immune cells that drive pain biology, limiting efficacy and widening variability."
- **DO NOT LIFT** the Innovation bullets — "specifically target key cells involved in pain," "Safe, effective, and convenient cell-targeted therapy with potential to become best-in-class, frontline therapy." This is significance inflation, and "cell-targeted" is the exact phrase Reviewer 2 called exaggerated. The one adaptable Innovation point is "Advancing APIs that are FDA-approved (e.g., CBD) to accelerate clinical translation and adoption," which supports item 10.

**BLOCKED — DON'T DRAFT YET**

- (data, blocks items 8 and 4) **Which basis was the ~6-fold potency computed on?** Verify before drafting item 8 either way. The lab's own GD-Ket precedent states its gain "on a conjugate basis" explicitly, attributing it to 7 drug copies per dendrimer; at that valency a >10x conjugate-basis shift is only ~1.4x per drug molecule, so the lab does not claim per-drug enhancement. If GD-CBD's ~6-fold was measured on a conjugate basis and reported as drug-equivalent, the claim is materially wrong. Get the raw CB2 assay output and the molar basis, then state the basis parenthetically in the sentence itself.
- (data) **The grant flatly contradicts the ~6-fold claim.** v17 p5, verified in the .docx: "Notably, GD-CBD retains comparable CB2 EC50 activity (7.8 μM) to free CBD and significantly increased aqueous and saline solubility (>200 mg/mL) in comparison to free CBD." Equivalence, not superiority. v10 says the same, unchanged between March and October. Three consequences: it is an independent reason to run the basis check above; if the ~6-fold is real and drug-equivalent then v17's sentence is stale and whoever maintains the grant should know; and what v17 argues *instead* of a potency gain is a formulation/exposure argument that sits comfortably with §4.2.
  - The grant prints **"7.8 μM"** — verified directly in the v17 .docx XML, which contains the Greek mu at that position, and independently via pypdf and a rendered crop of the PDF page. An earlier note here called it a "7.8 M" unit typo; that was wrong, and wrong in this project's signature way: the "typo" exists only in a lossy text extraction (poppler `pdftotext` silently drops µ, β, ≤, ≥, γ) and in `sources/cbd_pain_r01_proposal.md`, which is a paraphrase of that extraction. Quote the .docx or the rendered PDF, never the conversion. The same loss turned "≤2% residual free CBD" into "2%".
  - 7.8 µM is the **only** CB2 potency number in either grant version, and neither gives the assay, the comparator, or free CBD's own EC50 — so "comparable" has no numeric partner anywhere.
- (data, blocks item 4's companion sentence) **State the absolute IC50/EC50 values, the assay and the comparator alongside any fold-change.** The NIH/NCCIH panel's objection was to CBD's absolute receptor potency, not to any fold-change: its concerns open with "choice of CBD and its potency in blocking pain receptors," and Reviewer 3 called CBD "a rather poor choice of model drug for this application." A framing matter for the author and Sujatha: the CB2-first reframing moves the paper *toward* that panel's single largest concern rather than away from it.
- (PI/data) **Does a measured solubility value exist, and on what basis?** Item 4's ~0.7-10 µg/mL for free CBD is published; the conjugate side is not.
  - The >200 mg/mL figure is a **grant specification, not a measurement**: v17 states its target product profile as a list — "8-12% drug loading, ≤2% residual free CBD, >98% purity, >200 mg/mL solubility, 5-7 nm diameter, neutral charge, and controlled release over 72 h at intracellular conditions" [verified in the v17 .docx; the "≤2%" is a specification ceiling, not a measured residue, and an earlier note here dropped the ≤] — with no method, temperature, buffer or basis given anywhere.
  - It is a **conjugate-mass** figure by construction: the grant's own stability protocol dissolves the lyophilized conjugate "at 200 mg/mL." At 11-12.5 wt% that is ~22-25 mg/mL CBD-equivalent — still an enormous gain over 0.7-10 µg/mL, but about an order of magnitude below the headline number. A reader will do this arithmetic.
  - v10's Table 2 said ">150 mg/mL" where v17's says ">200 mg/mL," with the prose unchanged at >200. **The specification was raised to match the prose**, which is worth knowing before citing either as a result.
  - The cautionary case is Khandare 2006, where a ~10,000-fold headline is ~470-fold on a drug-equivalent basis. Usable anchors: Sharma 2018 (D-NAC at 200 mg/mL in 0.9% saline, 0.2 µm filterable, 99.4% pure at 6 months) and Khandare 2006. Do not use the EP4577246A1 fold-increase figures at all — no method, no stated basis, not attributable to the glucose platform, internally contradicted. No same-family fold-increase precedent with a stated method exists in the sources in hand.
- (reference) **Supporting context for whichever basis the potency turns out to be**, and the reason item 8 must separate binding from functional. Precedent exists for a genuine drug-equivalent gain: Khandare 2006 reports dendrimer-paclitaxel IC50 >10x lower than free paclitaxel with IC50 expressed explicitly as concentration of active ingredient (p<0.05), and Sharma 2018 reports 2.4x TNF-alpha and 2.0x NO suppression vs free NAC at matched concentration. It is not the default direction: Lesniak 2024 found conjugation lost absolute potency (free DM1 176.5 pM vs PT-DDC 4.6 nM) and gained selectivity instead.
  - The affinity language is the part to learn from. GD-Ket's radioligand NMDAR IC50 went 0.33 → 2.9 µM (~9x weaker) while its functional channel block improved 6.9 → 4.6 µM, and the same paper makes three different strength claims about that one result — the abstract says conjugation "preserv[es] NMDA receptor affinity comparable to free ketamine," the Results say "GD-Ket exhibits enhanced affinity for NMDA receptors," and the supplement caption says "preserved receptor engagement with altered binding characteristics." Only the third is supported: a functional potency gain was written up as a binding-affinity gain. So show binding and functional numbers separately, pick one strength word and use it in all three places, and never write "enhanced affinity" off a functional assay.
  - The grant offers no help here — it has no binding-vs-functional separation, and its receptor-pharmacology plan (equilibrium binding on membranes, Gi/cAMP, β-arrestin, pERK in HEK293) is entirely future work.
  - [GD-Ket off-target values are image-derived from Fig S2 and should be eyeballed before use: conjugation weakened four off-targets — NMDAR, opiate kappa 953 → 143 µM, sigma-2 279 → 147 µM — and introduced activity absent in the parent, opiate mu "not active" to 91 µM, DRD2L to 13.07 µM, 5HT1A to 21.13 µM.]

### 1.3 Study Rationale

**DRAFT NOW**

1. The glucose dendrimer's documented precedent is pathology-driven uptake into neurons and glia at the injury site — and this must be split from the immune-cell claim, because no paper supports the conjunction. GD's own evidence is neuronal: Liyanage 2027 is explicitly a neuron-targeting paper (Thy1+ CA3/dentate-gyrus localization), Shi 2025 shows injury-timing-dependent peri-hematoma accumulation, Kale 2026 shows injury-region white-matter accumulation. The activated-microglia/macrophage uptake precedent belongs to the **hydroxyl** dendrimer (Sharma 2018 Cy5-D-NAC with IBA1 co-localization in rabbit CP white matter; Sah 2023; Tallon 2022).
   - The lab states the division itself: hydroxyl dendrimers "specifically targeted reactive/dysregulated microglia/macrophages at the site of pathology" versus a "novel glucose dendrimer (GD) that shows predominant neuronal uptake in vitro and in vivo in a pathology mediated mechanism."
   - GD is not claimed to be neuron-exclusive — it "targets metabolically dysregulated neurons and glia" — so the defensible GD claim is pathology-driven uptake into neurons and glia at the injury site, not immune-cell preference.
2. Wording constraints for every sentence in this section. Write "no published GLUT-blockade experiment is apparent in the sources in hand," not "none exists."
   - Liyanage 2027 asserts the mechanism by citing a GLUT review rather than an experiment; no cytochalasin B, phloretin, WZB117, glucose competition or non-glucosylated control dendrimer appears anywhere. Kale 2026 is not an exception — its blocker is a creatine-transporter inhibitor and its independence claims are "independent of CRT," the cargo's transporter, not the platform's.
   - So "preferential" and "activation-dependent" are defensible; "neuron-specific" and bare "cell-targeted" are not, absent cell-specificity data — Reviewer 2 called "cell-targeted therapy" exaggerated on exactly this ground.
   - Sharma 2024 is the only in-hand paper demonstrating activation-dependent uptake with a negative-control dendrimer, so it carries this claim alone. Cite Gusdon 2022 only for the clinical dose-sparing argument, never for the mechanism.
3. A CB2 agonist strategy is only as good as CB2 being a relevant target at the site of insult. The existing literature on CB2 upregulation after injury is fragmentary but not absent, and is not a go/no-go gate for the paper; this paper aims to add its own direct evidence across several systems, strengthening rather than replacing the literature case.
   - Do not word this as already-demonstrated fact: as of the last check, none of the CB2-overexpression stains or blots had been run.
4. Hypothesis: a single dose of GD-CBD, by resolving CBD's solubility limitation and engaging a receptor upregulated at the injury site itself, will produce a more potent and more durable effect than free CBD.
5. Tested in two deliberately distinct acute injury models — flank-incision pain (this paper's own cohorts) and pilocarpine-induced status epilepticus (collaborator data) — as two worked examples of the same mechanism, not two halves of a combined development program.
6. Model selection: say why a flank skin-incision model was chosen — quantifiable mechanical hypersensitivity, a standardized injury, and evoked endpoints suitable for repeated measurement. [build from flank literature — see BLOCKED]
7. Restore the one external dendrimer-analgesia precedent from the June §1.3 as field context for §1.2 — it is the only non-lab precedent the paper has.

**GRANT TEXT TO ADAPT** (v17 Research Strategy; v10 = the March 2026 version)

- Item 1, GD design rationale, p1-2 — **ADAPT**, keeping the GLUT mechanism as a *design rationale* rather than a demonstrated mechanism:
  > "We designed a novel glucose-based dendrimer (GD) to enhance glucose transporter interactions for neuron targeting while maintaining the hydroxyl density and unique physicochemical properties of HD."
  > "We designed GD with 24 surface glucose molecules to drive increased uptake in metabolically active neurons via multivalent surface interactions with glucose transporters (GLUT/SGLUT). Although the dendrimer is made of glucose, GD is not metabolized and does not deliver glucose to the neuron. Instead, it leverages the inherent mechanism of glucose transport to deliver the dendrimer payload (conjugated drug) into cells over a sustained period…"
  - The "24 surface glucose molecules" and the explicit "not metabolized, does not deliver glucose" clarification are both useful and neither is in the outline. Citation: ref 42, the lab's own GD paper (Sharma, *Bioeng Transl Med* e10655).
- Item 1, supporting physiology, p1 — **ADAPT**, one sentence:
  > "Neurons have high metabolic demands, but do not store glucose, requiring a consistent supply in order to function."
- **Item 2 is independently corroborated by the grant's own revision history, and this is worth knowing.** Between March and October the lab itself walked the targeting language back, in six separate places:
  - "GD **specifically** localizes in reactive microglia/macrophages and hyperexcitable neurons" → "GD **preferentially** localizes in…"
  - "GD leverages natural glucose metabolism to drive neuronal cell **targeting and uptake**" → "GD leverages **altered glucose handling** to promote **disease-context-enriched** neuronal uptake"
  - "GDs **exploit dysregulated glucose metabolism to target** injured neurons and microglia" → "GDs exploit **disease-associated metabolic stress to achieve enriched uptake** in"
  - "**cell-specific** reactive immune and neuronal **targeting** with preclinical and clinical validation **of safety and efficacy**" → "**disease-context-enriched delivery** to reactive immune cells and injured neurons with preclinical and clinical validation"
  - "allowing for **direct** engagement of the nociceptor mechanisms" → "enabling **enhanced** engagement"
  - "**Dual cell targeting** for analgesia: HD **targets** reactive microglia" → "**Complementary cell delivery**: HD **preferentially accumulates** in"
  - Read together, that is the authors reaching item 2's conclusion on their own. "Disease-context-enriched" is a usable phrase; it concedes exactly what the data support.
- **Item 3 gets no help from the grant.** Neither version makes any argument that CB2 is upregulated after injury, and neither cites anything for it. CB2 appears only as "CB2-related signaling" and in the 7.8 µM sentence. This remains the paper's own claim to establish.
- **New argument the outline does not make — why neurons are hard to target**, p1. **ADAPT**; it motivates the whole platform in one sentence and answers "why hasn't this been done":
  > neurons' "(a) diverse types and functions in different regions, (b) lack of phagocytic activity compared to reactive glia, and (c) lack of specificity to differentiate injured vs functional neurons"
- **New argument, and the more important one — the only source-backed rationale for a glucose route in *incisional* pain**, p3. **ADAPT**:
  > "Metabolic stress and increased surface expression of neuronal glucose transporters accompany nociceptor sensitization in incisional and neuropathic pain, including in DRG neurons"
  - Cited to refs 73-75 (one is likely Lu 2023), unresolved in the file. **Chase these three references**: they are the difference between the glucose rationale being generic platform talk and being specific to this paper's own model. The outline currently treats this as unsupported.
- **New argument — platform physics**, p1-2. **ADAPT**, hydroxyl-dendrimer-specific so keep the HD/GD distinction explicit:
  > "Selective uptake is driven by the dendrimer's (~4 nm, 14 kDa) ability to cross physiological barriers and diffuse rapidly in diseased tissue for eventual endocytotic uptake by reactive glia."
  - The GD analogue is "maintaining the surface hydroxyl density to enable crossing physical barriers from systemic administration."
- **DO NOT LIFT**, p2 — an inference presented as a finding, and item 2 forbids exactly this:
  > "We found that neurons in epilepsy, traumatic brain injury, and incision models take up GD, indicating dysregulated glucose transport in injured neurons."
  - The uptake observation is fine; "indicating dysregulated glucose transport" is the unsupported step. Also **do not lift** "selectively," "cell-specific" or "cell-targeted" as the grant uses them.
- **DO NOT LIFT** item 4's hypothesis from the grant, p3 — it is aims language and its premise is not this manuscript's:
  > "We hypothesize that cell-targeted delivery of CBD will improve efficacy, durability, and safety vs free CBD, and that cellular localization patterns will predict behavioral outcomes."
  - The localization-predicts-behaviour half was separately and explicitly declared moot, and "safety" is not something this paper tests.
- **DO NOT LIFT** for item 5: the grant has no status-epilepticus content at all, and its "producing significant functional and survival benefits (not shown)" refers to GD uptake, not CBD.
- **DO NOT LIFT** for item 7: the grant's only dendrimer-analgesia precedents are lab-internal and unpublished (HD-Cy5 in CCI, n=3; GD-Cy5 CCI localization, n=3). Neither is external precedent.

**BLOCKED — DON'T DRAFT YET**

- (data) **Item 6's flank justification.** Both of the grant's model justifications are for the **plantar** incision model, not flank — "The Brennan plantar incision (PI) model reliably produces robust mechanical hypersensitivity and pain-related behaviors for several days post-surgery" and "The plantar incision (PI) model is more neuron dependent, characterized by rapid peripheral nociceptor sensitization," both cited to Brennan 2005. This is the **same plantar-for-flank mismatch** the June draft had and that was already caught once. The grant's only flank citation is ref 89, Pogatzki-Zahn 2005, whose title concerns heat hyperalgesia after incision requiring TRPV1 — not obviously a flank-model methods paper. Find a real flank-model reference before drafting item 6.
- (data) **Refs 73-75**, the glucose-transporter-in-incisional-pain citations. Unresolved in the grant file; they unblock the strongest new argument available to this section.
- (PI) **Title/framing**: CB2-first, and the lead-with-pain vs lead-with-platform choice in §4.3.

## 2. Materials and Methods

### 2.0 In Vitro — two cell systems, not one

**DRAFT NOW**

1. Two in-vitro systems, each showing CB2 upregulation after insult and each getting an inflammatory efficacy readout. Do not draft "microglia only" anywhere in Methods or Results — both systems are real content.
   - **Microglia**, LPS-activated, kept over macrophages: "I would not do macrophage and microglia. Pick just one... the microglia would be right."
   - **HT-22 neurons**, glutamate-injured, as a second separate system: "neuron glutamate injury... CB2 expression is going up in both [cell lines]... you could just do inflammatory for both of them."
2. Use **one species** across the in vitro work — "you can just make them both mouse or both human or whatever." This matters most for the cytokine readout, which should be one species on one plate.
3. Name whichever microglial line was actually used, and do not present it as a considered selection: the choice was deliberately left open — "I don't care whether you do HMC3 or— BV2, you can even do BV2, that is fine too."
4. State the concentrations tested. Never describe in vitro efficacy without saying at what concentration.
5. The cytokine panel is **TNF-alpha, IL-6, IL-1beta, IL-10**, with a **viability readout on every plate**, and GD alone and free CBD run on the same plates. Name the four analytes rather than writing "a cytokine panel."
6. CB2-overexpression evidence in both arms (stain or blot) — not yet run as of the last check, so this is a placeholder for an experiment, not for a result.

**GRANT TEXT TO ADAPT**

- **The grant's in vitro design is different from ours in every particular**, and all of it is forward-looking, so **DO NOT LIFT** — but know the differences, because the grant is the document reviewers have already seen: its systems are HMC3, THP-1 and **primary rat DRG neurons**; its neuronal injury is an **NGF/PGE2 cocktail and paclitaxel**, not glutamate; and its concentrations run in **µg/mL up to 200 µg/mL**.
  - The unit difference is worth pausing on. Our outline states a **millimolar** active range; the grant works in µg/mL, and its receptor number is 7.8 µM. Three different unit systems for the same compound's activity is how the §3.0 potency confusion arose — settle on one and give conversions.
- Receptor pharmacology, p9-10 — **DO NOT LIFT**, future work, but it is the plan of record: "equilibrium binding on membrane preparations and by Gi/cAMP inhibition, β-arrestin recruitment, and pERK time course in HEK293 cells."
- Dendrimer-only controls, p9 — this **confirms** §4.2's requirement for them: "We will compare HD-CBD and GD-CBD to free CBD and free HD and GD controls across receptor pharmacology, cell uptake, safety, and interaction risk."

**BLOCKED — DON'T DRAFT YET**

- (data) **The millimolar range itself.** The figures discussed were roughly 0.5-10 mM, with ~1 mg/mL giving usable efficacy, and the framing was "millimolar potency is less exciting, but that is fine, it is what it is." Confirm from the raw assay records before writing any of those numbers.
- (data) **Does any of this in vitro data exist in retrievable form?** The repo's `data/` holds von Frey material only — no CB2 dose-response, no cytokine, no solubility, no release, no DLS/zeta/NMR files. Everything in this section currently rests on meeting records rather than data in hand.

### 2.0a Liver microsomal metabolic stability

**DRAFT NOW**

1. Needs a Methods subsection of its own: liver microsome assay, free CBD vs GD-CBD.
2. Run and report it **in triplicate, all together in one run** — not, in Kannan's words, "a little now and again in six months," with Sujatha's reason being that the piecemeal pattern is what slows papers down. It has been done once and a repeat was planned, so state n and whether the reported data are one run or the pooled triplicate.
3. Frame it as a **stability** question — how fast GD-CBD vs free CBD is metabolized — not a toxicity question. Don't let it drift into the cut toxicity-figure territory.

**BLOCKED — DON'T DRAFT YET**

- (data) **The actual assay protocol**, from whoever ran it (Kavi, per the original plan). Nothing past a placeholder can be written without it.
- (decision) **Where the Results content lives** — likely alongside Figure 1's formulation/stability content rather than Figure 4, and the panel itself has no home yet (Fig 1 item 9).
- Note the grant *does* report a human liver microsome result, n=5, in its Fig 7 — but for **GD-Ket**, not GD-CBD. It is a usable methodological comparator and nothing more. §4.4's claim that "no paper in hand reports a liver-microsome assay" is still true of the *papers*; the grant is not a paper.

### 2.1 Synthesis and Characterization

**DRAFT NOW**

1. Materials and chemical sourcing — reagents, suppliers, dendrimer source and grade. The precedent papers name the dendrimer supplier and grade explicitly; ours should too.
2. State the **dendrimer generation and surface**. Reviewer 2 asked for it directly — "what is the degree of the dendrimer for this specific application, how will this be tested?" — and it is currently absent.
   - **The grant answers this**: "Generation 4 HD and Generation 2 GD." Use that, and note the precedent papers are themselves inconsistent, with OH-89 in one panel and OH-86 in another and "~10" vs "~7" acetylene attachments.
3. The stepwise synthesis as discrete numbered steps with conditions, not one sentence. Retrieve the four numbered steps from September §2.1 — two sub-details are missing.
4. GD-CBD synthesized by CuAAC ("click") conjugation of CBD-PEG4-azide to GD2-acetylene, per the chemist's own real synthesis scheme.
5. CBD loading by 1H NMR: **Batch 4, 11%** [confirmed 2026-11-23]. Not the 10% placeholder, not the 12.5% grant figure. Report loading **both ways**, per Sharma 2024's convention — wt% and molecules-of-drug-per-dendrimer, both from the same NMR integration (their GD2-VPA: "6 wt%... ~7-8 molecules of VPA attached").
   - Say nothing that implies 12.5% was ever this batch. 12.5% sits *above* the grant's own stated spec of "8-12% drug loading," while Batch 4's 11% sits inside it.
   - When reporting a ~7-equivalent, say explicitly whether it is **acetylene handles or drug molecules**. Liyanage 2027 uses "~7" for both in different places, and its figures disagree with each other: Fig 1b has a 96-OH core, ~7 acetylenes, OH89 product; Fig S3 has ~10 acetylenes, OH86 product, ~7 drug plus ~2 Cy5 — each internally consistent, but numbering the same intermediate "(3)".
   - Make the arithmetic reconcilable. The precedents that report both agree internally (Tallon 2022: "~7 molecules of DPTIP ... corresponded to ~13% loading w/w"); the ones that report only one don't let a reader check.
6. Size (DLS), zeta potential, purity (HPLC/MS), once final for Batch 4 — reported as Sharma 2024 does: MALDI-TOF calculated-vs-found mass pairs at **every synthetic intermediate**, not just the final conjugate; HPLC purity % and retention time per compound; DLS/zeta with exact concentrations stated (0.5 mg/mL for size, 0.2 mg/mL in 10 mM NaCl for zeta, triplicate).
   - Also state the **pH for zeta**, the **distribution type for DLS**, and report **PDI**. Sharma 2018's +6.5 mV is a pH 5.6 value, and Uram 2023 is the cautionary case where a number-average size hid conjugate associates of 95-138 nm with PDI >0.1. CBD is hydrophobic, so DLS can read aggregation.
   - Cite it as "following Sharma et al. 2024," **not** as "lab convention" — it is the lab's high-water mark, not a house standard, and a reviewer can check.
7. One dedicated 4-panel characterization figure for the final conjugate (size/zeta/MW/purity), with synthesis-intermediate characterization kept in the synthesis subsections.
8. GD-Cy5 is a **separate compound** from GD-CBD — dendrimer alone, Cy5-labelled, biodistribution only. Keep distinct in text. [identity not yet confirmed — see BLOCKED]
9. Dose: 3 mg/kg CBD-equivalent, IP, immediately post-closure. State that the 10/30 mg/kg arms are out of scope — single dose tested, no dose-response claim.

**GRANT TEXT TO ADAPT**

- Measured characterization values, p5 — **ADAPT as prior-batch context, never as Batch 4's numbers**:
  > "loading of 12.5% w/w CBD, (avg of ~7 CBD molecules per dendrimer (molecular weight of 17.6 kDa)"
  > particle size "6.04 ± 0.8 nm"
  - 6.04 ± 0.8 nm is inside the 5-7 nm spec and is the **only size figure in the written record**, so Batch 4's DLS should be compared against it rather than read as a first measurement.
  - The grant quotes MW two ways — 17.6 kDa in prose, 15.9 kDa in its Table 2 — so cite neither as the GD-CBD MW without the MALDI record. v10's Table 2 additionally gives bare GD at 12.8 kDa, which would imply a drug-plus-linker mass near 3.1 kDa for a 7-arm conjugate.
  - Neither grant version gives a **method** for any of these values.
- Scale-up and CMC, p2 — **ADAPT**, and keep the HD/GD distinction explicit since the GMP experience is HD-NAC's, not GD-CBD's:
  > "The non-toxic, inexpensive building blocks and use of click chemistry provides a simple, high throughput, cost-effective scale-up approach… We have experience translating this click chemistry approach to production under Good Manufacturing Practices (GMP) and into clinical trials."
- Release kinetics — **DO NOT LIFT**, both versions mark it "(not shown)" and they disagree: v10 says "CBD was released in a sustained manner under intracellular conditions over 7 days (not shown)"; v17 says "released in a **linear** manner under intracellular conditions with **70% release over 5 days** (not shown)." The claim got shorter and more specific between March and October with no data shown either time.
  - Linear 70% over 5 days implies roughly 42% at 72 h, which is close to §2.6's "roughly half released by then" but is **not stated in either grant** — so do not cite the grant for the 72 h release rationale.
- Batch reproducibility, p7 — **DO NOT LIFT, and note the contradiction**: "Dendrimer preparation is repeated and confirmed that physicochemical properties are reproduced at least three times prior to testing." Against that, §4.4 records Batch 2 and Batch 3 as having failed in vivo and Batch 4's release curve as not run.

**BLOCKED — DON'T DRAFT YET**

- (PI) **Vehicle composition** — yours and Sujatha's, and the documentary record is now one-sided enough to be worth stating plainly before you decide.
  - GD-CBD in plain sterile saline, no cosolvent (confirmed against the 2025-06 V20 solution-prep request).
  - Free CBD / vehicle-control cosolvent was given **verbally** as 10% DMSO + 2% Tween-80, never backed by a written source.
  - The written record says **ACN in five places and DMSO/Tween in none**: the plan's Risks table; the 2025-06 V20 prep request; the April 2026 grant as quoted back by NIH ("what is the solubility of CBD in saline/5% acetonitrile (in vivo vehicle)?"); v17 twice — "5% acetonitrile (ACN)/saline was used to solubilize free CBD for animal studies; however, this is not clinically viable" and "a single IP dose of vehicle (1 mL saline/5% ACN)"; and **v10, with the same sentence in its own wording** — "a single IP dose of vehicle (1 mL saline/5% acetonitrile), free CBD at 3 mg/kg, or GD-CBD at 3 mg/kg (n=6, each)." No Tween, polysorbate, Cremophor or DMSO appears anywhere in either grant version.
  - Note also that neither grant ever says which vehicle **GD-CBD itself** was dissolved in; "vehicle" is a single control, worded as though it covers the free-CBD solution.
  - Two readings remain consistent with all of this: either V25 genuinely changed and no document caught up, or the verbal account describes a different cohort. Useful either way — the lab is already on record that the ACN vehicle "is not clinically viable," which is what §4.4's stale limitation sentence should be rebuilt around once composition is settled.
- (data) **Free CBD's solubility in the actual dosing vehicle**, not only in water, or the "better-delivered" comparison is confounded by how badly the comparator was formulated. Reviewer 2 asked for exactly this — "critical data of increasing solubility is missing," and in Overall Impact, "a lack of specific data quantifying the solubility improvements over standard in vivo vehicles." The grant plans it but has not done it: "The solubility of free CBD, HD-CBD, and GD-CBD will be quantified in saline, PBS, and the free CBD in vivo administration vehicle."
- (data) **Was Batch 4's full multi-day release curve run before the final cohort's surgery?** As of 2026-11-23 it had not been.
- (data) **The Cy5 probe's identity** — GD-Cy5 or Cy5-GD-CBD — which also blocks §2.3. The precedent papers all label the drug conjugate, not the bare dendrimer, so "dendrimer alone" is a departure to state deliberately. The grant supports the bare-dendrimer reading for the flank material ("fluorescently labelled HD or GD") while planning "Cy5-GD-CBD" in Aim 1 — i.e. the grant itself uses both.
- (data) **A synthesis method for the Cy5-labelled dendrimer.** No method for that compound exists in any current document; settling the probe identity and writing its synthesis are the same task.
- (reference, not blocking) **A loading ceiling worth knowing before 11% is presented as freely chosen.** Tallon 2022 reports ~7 DPTIP per G4 (~13% w/w) as a deliberate ceiling "to maintain the overall water solubility of the conjugate due to the hydrophobic nature of DPTIP. Beyond this number, we started to observe aqueous insolubility." Both glucose-dendrimer conjugates in hand (GD-Ket, GD-creatine) sit at ~10 wt%. GD-CBD at 11 wt% with a hydrophobic payload therefore sits just under a documented insolubility threshold for a comparable construct — a point in favour of the formulation story, and the number a reviewer will reach for if higher loading is ever proposed.
- (reference, not blocking) **What the precedent papers actually do**, so item 6's standard is pitched accurately. GD-Ket Theranostics matches the DLS/zeta protocol exactly but reports **no MALDI or MS of any kind**, for any intermediate or the final conjugate, and gives HPLC only qualitatively ("showed evident shifts in retention times") with no purity percentage and no retention time. Liyanage 2027 reports no DLS, no zeta and no MALDI anywhere in its main text; its characterization is a six-row supplement table (size 4.2 nm, zeta -0.41 mV, 7 attachments, ~10% loading, HPLC purity >99%, MW 16,690 Da) with no units column, no concentration, no buffer, no n, no error bars, and the MW's method unstated. Tallon 2022 used 0.1 mg/mL for both DLS and zeta. Sharma 2018's stronger practice is worth copying outright: loading cross-validated three ways (1H NMR, MALDI-TOF, TCEP-reduction HPLC) agreeing at 22 ± 3 per dendrimer.
  - Note the grant gives GD at "4.4 nm" where Liyanage's supplement gives 4.2 nm. Different measurements, not necessarily a contradiction — but say which one the paper uses.

### 2.2 Flank Incision Model

**DRAFT NOW**

1. Animals: rat, Sprague Dawley, **female**, 250-350 g at surgery depending on cohort.
   - Not male. V12, V13 and V25 are all documented female; the September outline says male, and that is a real correction, not a preference.
2. Housing, facility and the IACUC protocol number and approval date — the real values, which the September outline gives, not a pointer to "standard." Also animal age at surgery, supplier and housing density.
3. Surgical procedure, from the September outline's eleven bullets, which are the authoritative description: 2% isoflurane by inhalation; heated surgical platform for normothermia; left flank shaved and disinfected with povidone-iodine and 70% ethanol; 2 cm longitudinal incision along the flank from near the dorsal iliac crest extending anteriorly; skin only incised, underlying muscle and connective tissue preserved; wound closed immediately with simple interrupted 3-0 nylon sutures at 2-3 mm intervals, 5-7 sutures total; postoperative monitoring to full recovery; daily evaluation for health, wound integrity and signs of distress or infection.
4. Structured habituation prior to testing, to reduce stress and baseline variability — retrieve the September outline's ten bullets verbatim before drafting.
   - It matters beyond completeness: habituation quality is one of the standard explanations a reviewer reaches for when von Frey baselines are variable, and §2.6's success criterion is sensitive to exactly that.
5. Treatment groups: three arms, one dose (3 mg/kg CBD-equivalent) — GD-CBD, free CBD, vehicle.
6. Final cohort (V25) split: GD-CBD n=4, vehicle n=3, free CBD n=2, reconfirmed the day before V25's surgery. [free-CBD n disputed — see BLOCKED]
7. Pooling: GD-CBD and vehicle pool across V12, V13, V25 — **three cohorts, two preparations**, not three. Batch 1 (Cayman CBD) produced both V12 and V13; V25 is the first independent material.
   - So the replication claim is "replicated with an independent preparation," singular, and the Methods sentence is "GD-CBD was prepared from Cayman CBD in independent syntheses (preparation labels to be confirmed)."
   - The unit of replication is the **cohort**, not the rat: three cohorts are three tests, not 20 rats.
   - Free CBD pools across V12, V20 and V25 — V13 had no free-CBD arm, and V20's inclusion is a specific, named exception to an otherwise-excluded set of historical cohorts.
8. Blinding and randomization — four mechanics, all four in Methods: treatment chemist-coded; randomization **stratified by cage**; testers never see the key and stay blinded through data collection; wound photos scored blind; and the **analysis script frozen before unblinding**.
   - The last is load-bearing: it is the defence for the one-sided primary test, so state it rather than assume it.
9. Von Frey up-down method, medial and lateral sites 3-4 mm from the incision.
10. Define a **positive response**: brisk withdrawal, flinching or vocalization. The draft specifies the method, the sites and the 50%-threshold calculation but never what counts as a response, which is the one definition another lab must have to reproduce the measurement.
11. Timepoints, exact per cohort, not approximated:
    - V12 at 2.5, 4.5, 23.5, 48.5, 73.5, 100, 124, 146, 169 h.
    - V13 at 2, 4.5, 22, 45, 68, 92, 116, 140, 163.5 h.
    - V25 at 2, 7.5, 23, 46.5, 70.5, 118.5, 142.5, 168.5, 175, 190.5, 191, 215, 218.5 h.
    - **No 6 h reading in any cohort.** V25 runs 13 timepoints to ~218 h while V12/V13 run 9 to ~165-169 h, and V25 carries a mid-study redose at 168.5 h — so the pooled AUC window cannot extend past the shortest cohort.
12. Baseline is **three pre-surgery readings**, at -73.5, -49.5 and -25.5 h relative to surgery (V25 raw thresholds), and it is the **average of those readings, not the maximum** — a deliberate choice: "average will be better... the max might just give us a false value." State it that way explicitly, not implicitly.
    - Both the September outline and the publication plan say "two days pre-surgery," and so does the grant. The raw data says three, and the raw data governs.
13. 50% threshold via `bioapps.shinyapps.io/von_frey_app`, "Exact" delta setting — calibrated against this cohort's own computed values, zero mismatches across 95 check points.
14. Ropivacaine 0.25%, 200 µL per side, injected on both sides of the incision (400 µL total). The "200 vs 400" conflict was per-side dose vs total volume, not a disagreement.
15. Tissue collection: euthanasia by CO2 inhalation per AVMA guidelines followed by cervical dislocation; skin excised, fixed in 10% NBF, currently in 70% ethanol long-term storage (as of 2026-12-07); paraffin-embedded, sectioned at **10 µm**, H&E.
16. Sex and estrous phase (untracked) named as a limitation here and revisited in Discussion.
17. Duration caveat for any sentence describing how long the effect lasts: say **~120 h**, not 168. The read of the existing data is "it doesn't last up to 168, it lasts up to 120 hours is probably what we're going to have to say." The AUC window stays 24-168 h because it was prespecified; the *description* of duration does not follow the window.

**GRANT TEXT TO ADAPT**

- Rigor language, p7 — **ADAPT**, worth having since it is the framing reviewers expect: the grant commits to ARRIVE/STAIR reporting, "computer generated block randomization scheme," and "Appropriate positive and negative controls."
- **Four places the grant conflicts with what was actually done.** None is a drafting choice — the conduct governs — but each is a discrepancy a reviewer holding both documents could find:
  - **Randomization:** grant says "Randomization will be stratified by **sex**"; we stratified by **cage**, in an all-female cohort.
  - **Sex:** "**All studies include both sexes.**" Verbatim in both v10 and v17, unchanged. Our cohorts are all female. This is a design-vs-conduct gap, and it is the grant's own commitment, so §4.4's limitation should be worded knowing the reviewers have read that sentence.
  - **Histology:** grant plans "4% paraformaldehyde" and "cryosectioned at 8 µm"; we used 10% NBF and 10 µm.
  - **n:** grant reports "(n=6)" for each of vehicle, free CBD and GD-CBD, and does not identify which cohort that was. Our realized arms are 4/3/2 in V25, pooled across cohorts.
- **DO NOT LIFT**, p6 — the grant asserts an observation this paper cannot support: "GD-CBD caused no observable changes in behavior or sedation during the study period." No locomotor or sedation measure was assessed (§4.4), and the open-field arm was cut. Do not restate it.
- **DO NOT LIFT**, p6 — "vehicle and free CBD produce **no** change from incision alone." v10 said "little or no change," so this **strengthened** between March and October, and the grant's own Fig 6 shows free CBD above operated control at 4.5 h. Free CBD is a real comparator in this paper; "no change" overstates it in the direction a reviewer would check.

**BLOCKED — DON'T DRAFT YET**

- (PI) **IHC injury marker.** Suggestion offered: **CD68 (pan-macrophage)**, which directly tests the paper's own existing claim of reduced inflammatory profiles in the GD-CBD group, and is a routine antibody. Alternates: Iba1, closer to the CB2-overexpression panels elsewhere; or MPO, if an early neutrophil-specific window is wanted instead of the broader macrophage signal. Needs the PI's actual choice.
- (data) **Free-CBD arm n, and whether V20 belongs in the pool.** Three documents disagree: this outline says V25 free CBD n=2 and pools V12/V20/V25, while the cohort record gives free CBD n=3 for both V12 and the new cohort and lists **no V20 at all**; the pooled slope panel was built as GD-CBD n=6, CBD n=3, vehicle n=4, again with no V20. Read it off the cohort record and the raw files.
- (data) **Suture count and incision length**, checked against the surgical record — these are the numbers a reader reproduces from.
- (data) **The September outline's eleven surgical and ten habituation bullets**, retrieved verbatim, plus the real IACUC and housing values.
- (action) **The tissue-collection table.** It is a lab deliverable, not a question for the PI: Sujatha asked Preeti and Spencer to produce it — "provide a table of what was collected," "what is the status? Has it been sectioned? Where is it?" Build it from the collection record, then apply her selection rule: "among that we will pick a few, keep the rest available in case a reviewer comes up with a question," plus "we need some negative controls, maybe." This also unblocks §2.3.

### 2.3 Biodistribution — rebuilt, not the September design

**DRAFT NOW**

1. The real design: existing GD-Cy5 material from the flank-incision cohort, representative cryosections, n=3 target plus one no-dendrimer negative control.
2. **Qualitative localization only** — DRG neurons and glia. No quantification, no IVIS.
3. Whatever this subsection says must claim **localization only, never selectivity or targeting**, and the limitation must name the absent whole-body comparison explicitly rather than leaving it as "qualitative only."
   - This is the most-penalized weakness in the R01 review, and the current design is what was penalized. Reviewer 1: "The preliminary data on HD and GD are limited to fluorescent images of cells of interest but lack quantitative tissue/cell accumulation data." Reviewer 2: "without the whole body biodistribution study, it is not clear if the dendrimers accumulate similarly in all tissues." Elevated to the committee summary as "limited clarity on its biodistribution and clearance."
   - Injury-site images show accumulation *at* the site, not preferential accumulation there *versus elsewhere*. That is the whole distinction.
4. Suggested wording for the literature gap: no published DRG or peripheral-nerve biodistribution for glucose dendrimers, with the only published spinal-cord datum a single 4 h intranasal timepoint in one organ panel, reported without a value.
5. September's design — Cy5-GD-CBD, 4 h/24 h/7 d kinetics, DRG and spinal-cord quantification, colocalization — was explicitly rejected: "No, no. Never" to a 21-animal biodistribution study. Say nothing that implies it happened.

**BLOCKED — DON'T DRAFT YET**

- (data, blocks the whole subsection) **Do the n=3 sections and the negative control physically exist, and where is the tissue?** Unconfirmed as of the last check. Unblocked by §2.2's tissue table.
- (data) **The probe's identity** — GD-Cy5 or Cy5-GD-CBD. If the material in hand is actually Cy5-GD-CBD, both §2.1 and this subsection are wrong.
  - The precedent papers all label the drug conjugate, not the bare dendrimer: Theranostics uses GD-Ket-Cy5 throughout; the Nano Today supplement's scheme shows a dual-labelled construct carrying ~2 Cy5 and ~7 norketamine per dendrimer; Kale 2026's probe is Cy5-GD-Creatine, used for both in vitro uptake and in vivo imaging, with no bare-dendrimer tracer and no dendrimer-only arm anywhere. (Theranostics' Fig 3c caption says "GD-Cy5" where its text says GD-Ket-Cy5 — a caption error, not a second compound.)
  - So "dendrimer alone" is a departure from precedent rather than a continuation. If true, state it as a deliberate choice.
- (PI) **Which tissue is the subject**, which also gates the figure.
- (decision) **Three sub-comparisons from the October plan are gone with no cut recorded**: periwound area ipsilateral vs contralateral; spinal cord; peripheral nerves. The November settlement narrowed this to DRG, qualitative, n=3, and the posture "this is done, so I don't want to add to it" covers the spirit of that — but the ipsi-vs-contra periwound comparison was the cheapest internal control in the design and the one that uses tissue already collected. Record the decision either way.

**REFERENCE — context that shapes the wording, not content to draft**

- **Do not widen the work on the strength of what follows.** The scope was closed twice: "I think we should just keep this heavily phenotypic-based," and "this is done, so that's why I don't want to add to it and make this more complicated," with "we don't need to show everything for everybody." Items 1-3 stand.
- There may be more imaging material than this subsection assumes. The Merkin PNNR seed-grant outline (2026-07-14) lists under Preliminary Results "Imaging showing the GD and HD presence at the site of sciatic nerve injury and within DRG neurons and macrophages after the controlled crushed injury model and surgical pain model" — two dendrimers, two models, cell-type resolution. If any of that exists it is a **reviewer-response reserve**, not a figure for this paper.
- **Do not cite the Merkin outline as evidence of anything.** It has no reference list, no citations, no n, no quantification and never names the probe, yet states "This demonstrates the targeted delivery" — while its own Aim 2 proposes confocal work "confirming the preliminary findings," conceding the data is not confirmatory. It does not contradict the finding that there is no published DRG biodistribution for glucose dendrimers; it is unpublished internal material. The live risk runs the other way: if any manuscript sentence leans on lab-internal DRG localization as established, this document is its provenance and it supplies nothing quantitative to stand on.
- **The comparison a reviewer will make.** The lab's immediately preceding paper in the same model did this quantitatively. GD-Ket Theranostics is IVIS-based, quantified, n=5, with statistics against healthy controls: imaging at 3, 6, 12, 24, 48 and 72 h; "Quantification of average radiant efficiency" plus "ex vivo average radiant efficiency of the micro-dissected brain regions"; "mean ± SD; n = 5/group. ****p < 0.0001 WT/GD-Ket-Cy5 versus Pilo/GD-Ket-Cy5"; a second independent route converting tissue fluorescence to dendrimer concentration via "batch-specific calibration curves"; and an HPLC check "to confirm the stability of the conjugates in vivo." Its healthy-animal comparator is a quantitative null — "Average radiant efficiency is not measurable in the brain regions of healthy animals at this point; no signal was detected" — which is a cheap, strong way to state a negative control and worth copying. A qualitative n=3 design with no IVIS will read as a step back from this.
- **On the spinal-cord datum in item 4.** Spinal cord is not absent from the literature — Liyanage 2027 Fig 6b is a published ex vivo organ panel for Cy5-GD-Ket (single 0.3 mg/kg intranasal dose, 4 h, n=5 seizing mice) whose organ list includes spinal cord — but the number does not exist in retrievable form: the organ list is readable only off the figure bitmap, "spinal" appears nowhere in the text of the article or supplement, there is no source-data file, and the spinal-cord bar carries no printed value (only 5 of 9 bars are labelled). **Cite the panel's existence, never a spinal-cord figure.** Three further cautions on that paper: its only text-sourced numbers are "low concentrations measured in the liver (0.46%) and kidneys (0.25%)" and "Overall, 0.043% of the administered dose was detected in the brains of pilocarpine-treated mice," but in the figure the 0.043% label sits over the Lungs bar, so cite the text sentence and expect a careful reader to notice; the figure says quantification was by HPLC while Methods describe fluorescence spectrofluorometry with HPLC only as an in vivo stability check; and Methods name only brain, spleen, liver, lungs, kidneys and blood, so spinal cord and intestine appear in the figure but never in Methods.
- The grant's own clearance claims, if §4.4 needs them: "Liver and kidney extracts from mice (intranasal) and rabbits (IV) administered with GD and conjugates showed intact GD at 4 and 24 h post administration, showing it does not degrade in vivo, clears intact and has relatively minimal uptake in the liver," and "In healthy mice, Cy5-GD is rapidly cleared after IP dosing, with most signal lost in ~12 hours, consistent with renal elimination of intact dendrimer (not shown)." **ADAPT with care**: the second is "not shown," and the first's citation resolves to Shukla 2024, a glaucoma drug-induced-liver-injury paper, which looks like a mis-citation. Neither addresses a 10-day retention, which is what the reviewers actually asked about.
- Grant Fig 4's DRG cell labels are "TUJ1-stained neurons and Iba1-positive macrophages," against this outline's "DRG neurons and glia." If the figure is reused as reserve material, the cell-type labels need to match.

### 2.x Status Epilepticus / Seizure Model (collaborator's data)

**This subsection is drafted *with* the collaborator, not reconstructed independently** — it is their model, their cohort and their protocol. Everything below is either a question for them or context for asking it well.

**DRAFT NOW**

1. Model: pilocarpine-induced status epilepticus (mecp2 background), per the collaborator's CRS 2025 conference data.
2. Dosing and recording timeline: methyl scopolamine pretreatment, pilocarpine 30 min later, then saline / free CBD / GD-CBD 15 min after that, 120 min video recording and scoring.
3. Say why the **15-minute post-induction group** is the one in the figure: it was selected because it has the **largest N**, with the delayed-therapy groups at 3-4 animals and high mortality. §3.6 discloses that the delayed groups were excluded; this is the reason, and by that item's own standard the reason belongs in the text alongside the exclusion.
4. **FLAG explicitly in text**: the epilepsy dose is 30 mg/kg IP, 10x the 3 mg/kg pain dose. This needs a sentence of real pharmacological justification, not silence — see BLOCKED, because the lab's own precedent runs the other way.
5. Groups and n as of now: Pilo/Saline n=11-13, Pilo/CBD n=5, Pilo/GD-CBD n=7. State plainly that this is not the final n — more data is coming.
6. Readouts: % time seizing, % time in generalized seizure, 15-min-binned severity over 120 min, stage-6 seizure duration, and 48 h survival with Kaplan-Meier [survival conditional — see BLOCKED].
7. Attribute this data and its analysis to the collaborator explicitly in text.
8. Unit trap to police on every pass: "120" in this literature means **minutes** of seizure scoring, while this paper's "~120 h" duration claim is **hours**. Spell out "120 hours (5 days)" every time the two could sit near each other.

**BLOCKED — ASK THE COLLABORATOR**

- **Which pilocarpine protocol are they running?** There are two in-lab protocols, not one, and the difference changes the Methods text.
  - Sharma 2024 (GD2-VPA, this same lab) uses scopolamine methyl nitrate 2 mg/kg IP, pilocarpine 280-300 mg/kg IP 30 min later, treatment 15 min after that, the full Racine 0-6 scale reproduced verbatim in their Methods 2.5.3, 180 min recording, blinded scoring. **If it is the same protocol, cite Sharma 2024 directly** instead of reconstructing from figure captions, and match their Racine description verbatim rather than redescribing it.
  - GD-Ket Theranostics gives scopolamine 2 mg/kg IP 30 min before pilocarpine 280 mg/kg IP; treatment either at a fixed "15 mins after SE induction" (Results) or on confirmation of "at least unceasing stage 4 or higher for 5 minutes or more on the Racine scale" (Methods) — the paper is internally inconsistent, so don't inherit the ambiguity. Also: a modified Racine scale to stage 6 [Racine 1972; Borges 2003]; scoring of "the first 120 minutes post-therapy administration" with only animals surviving the full 120 min included; continuous observation 3-5 h for survival; 48 h as the primary survival endpoint (44.4% saline, 53.8% free ketamine, 77.3% GD-Ket) by Fisher exact; and diazepam 10 mg/kg IP as ethical rescue.
  - That second one is a **mouse** protocol (6-8-week-old male C57BL/6), so its 280 mg/kg pilocarpine and 2 mg/kg scopolamine cannot be carried into a rat cohort.
- **The definition of "generalized."** Their own slide says **stages 3-4**, in both the 120-min and whole-period panels; this outline has been carrying **stages 3-6**. Both cannot be right in one figure. Theirs governs — but ask, rather than silently adopting either.
- **Is survival reportable?** Sujatha's instruction was conditional: report it **only if the N supports it**. The outline lists 48 h survival and the KM unconditionally while also saying n is not final. At Pilo/CBD n=5 a KM curve may not be reportable. Carry the condition visibly so the decision gets made on the final n rather than by inertia.
- **What sex are their animals?** Unrecorded here, and a conflict to raise rather than paper over. Theranostics excluded females from the pilocarpine SE model with a cited rationale — "Since male mice are more susceptible to severe pilocarpine induced seizures and the development of refractory SE... than the age-matched females, we evaluated the efficacy of the therapy in the more severe phenotype in males," plus "females are typically less prone to developing SE or severe seizures with pilocarpine." This paper's pain cohorts are female. If the SE cohort is also female, the manuscript presents a model its own lab has argued *in print* is milder in females — which needs either a documented sex-specific dose-response or an explicit acknowledgement, and which cuts against a neuroprotection claim if left unaddressed.
- **The 30 mg/kg justification**, which has to do more work than "10x the pain dose." Theranostics ran a 0.3 / 3 / 30 mg/kg ladder, found "similar anti-seizure responses" across all three in the first 120 min, and deliberately "selected the lowest efficacious dose (0.3 mg/kg IP)," framing the result as dose-sparing — effective "at doses ~30-80 times lower than those typically reported for ketamine in this model." So 30 mg/kg is the **top** of the lab's own ladder and 100x the dose the lab chose for the same model.

**GRANT TEXT TO ADAPT**

- **Neither grant version contains any status-epilepticus content**, so there is nothing to lift for this section. The only adjacent sentences are "neurons in epilepsy, traumatic brain injury, and incision models take up GD" and "producing significant functional and survival benefits (not shown)" — and the second refers to **GD uptake, not CBD**, and is marked not shown. **DO NOT LIFT** either as epilepsy evidence.

### 2.6 Statistical Analysis

**DRAFT NOW** — in this order; square brackets are values to read off raw data, never off a summary.

1. Software and data availability: analyses in Prism 10 and Python, with the raw data and the notebook linked.
   - Both statements are required by most journals, and the precedent papers name their Prism versions. The draft has neither.
2. Primary endpoint: per-animal AUC over 24-168 h, expressed as % of baseline, computed by trapezoidal integration. Baseline is the average of the three pre-surgery readings (§2.2), not the maximum.
3. Primary test: exact, one-sided, rank-based test, GD-CBD vs vehicle, within cohort and pooled across cohorts with cohort as a stratum.
   - Say why one-sided, in Methods, rather than letting it pass without comment. The lab's own stated convention is two-sided — "all tests were two-sided" appears verbatim in GD-Ket Theranostics §5.10 and §5.10.2 and in Liyanage 2027, in the latter specifically in the *in vivo* statistics paragraph, which is where our primary endpoint lives. The defence is prespecification, so the prespecification has to be visible: the analysis script was frozen before unblinding (§2.2).
   - Say why cohort is a stratum rather than a nesting factor. Nesting on formulation was requested and reversed inside the same exchange — "this is one batch, so I don't think we need to do batch variability," then "okay, then maybe we won't nest." The reason given was about the plotted data being a single batch, which does not straightforwardly cover a pooled set of three cohorts and two preparations. Defensible, but argue it.
   - Rank-based is the one genuine point of contact with the lab's precedent: Theranostics used Kruskal-Wallis with Tukey-Kramer for seizure severity and Fisher exact for survival. What has no precedent in any paper in hand is the AUC-as-%-of-baseline endpoint, the pooling with cohort as a stratum, and the slope secondary — those are this plan's own constructions and need their own justification here.
4. Replication/success criterion: GD-CBD/vehicle AUC ratio >=2 with exact-test p<=0.05 one-sided. State what that means at this n: at 4 GD-CBD vs 3 vehicle, every GD-CBD animal must outperform every vehicle animal.
5. Exclusion rule — transcribe it verbatim with its date, 2026-11-03, and do not reword it: an animal may be excluded only for a reason unrelated to its von Frey outcome (failed or complicated surgery, illness, death, or a documented technical failure of the up-down testing protocol, e.g. an aborted or clearly invalid session); never for being a weak or non-responsive animal in its arm, since "pick the ones that look most responsive" is selection on outcome and would invalidate the test.
   - The date is the whole of its value, so give it. The "documented technical failure" clause is also what covers dropping individual up-down screens, which answers the question raised in the room without any new rule.
   - Then state whether any exclusion was actually taken, and if none, say so explicitly.
6. Secondary: per-animal recovery slope to ~72 h, prespecified before V25 unblinded. Give the reason 72 h was chosen — roughly half the conjugated drug has released by then and the behavioral time course plateaus 48-96 h — so it cannot read as a post-hoc endpoint swap. [method still open: see BLOCKED]
7. Further secondaries, all four prespecified: per-time-point comparisons with multiple-comparison correction; the 2-6 h window reported separately from the 24-168 h primary; a responder analysis, "at least 50% of baseline recovered at 3 or more consecutive time points"; and absolute grams as a backup readout alongside the %-of-baseline primary.
8. Sensitivity analyses: a mixed model on log-transformed thresholds; censoring at the filament ceiling; and leave-one-cohort-out, which is the natural check on item 3's pooling.
   - The ceiling constant differs by era — 447 in the 2024-2025 cohorts, 282 in the 2026 cohorts — so use a cohort-specific value. V25's own thresholds top out at 282, with two animals at the ceiling at 2 h. One global constant would be wrong in one direction or the other. Not yet run.
9. If a parametric model (LMM/ANOVA) is kept, label it explicitly secondary/exploratory, not equal-standing with the prespecified primary.
10. Report normality of residuals via Q-Q plots, and report effect size (Cohen's d) with the primary comparison at peak effect.
    - At 4 vs 3 a p-value alone carries very little; the magnitude is what a reader can actually judge.
11. State the power/sample-size basis, or state plainly that the sample size was not predetermined.
    - The lab does both, recently: Theranostics §5.10.2 gives an a priori G*Power calculation (alpha 0.05, power 0.95, allocation ratio 1, effect size 1.95, "the sample size was calculated to be 8 in each group") and explains unequal realized groups by expected mortality; Liyanage 2027 gives no power analysis and no sample-size justification at all, with an unexplained n=8 vs n=21 imbalance; Sah 2023 states the sample size was not predetermined. The G*Power paragraph is the model to copy, and this wording bears on §4.4's small-n limitation.
12. Dispersion: pick one convention per experiment type and say which. [choice open: see BLOCKED]
    - There is no single lab answer to inherit. GD-Ket Theranostics uses mean ± SD throughout, with SEM nowhere; Liyanage 2027 uses SEM for in vitro and SD for in vivo; Sah 2023 used SEM.
13. Guardrail to state explicitly, because it sits in tension with item 3's pooling: historical vehicle animals are a reference band only and do not replace the concurrent vehicle. Item 3 pools vehicle across V12/V13/V25 with cohort as a stratum, which is the prespecified primary; the guardrail governs any vehicle animal from outside those three cohorts. Say which set is the comparator and which is the band.

**BLOCKED — DON'T DRAFT YET**

- (PI) **Slope method: two-point vs regression.** The records conflict. The plan prespecifies two-point, "baseline to the nearest reading to 72 h," and Sujatha described the same: "if we did a slope from baseline to 72 hours, and we compared the slope per animal." A regression across early timepoints would be more robust to single-point noise, but switching after seeing the data is an endpoint change after the fact — exactly what the prespecification date exists to prevent. Whichever is chosen, Methods must name it and say when it was chosen. Her framing of the panel: "We'll still show this, but we'll add that as an extra" — an addition, not a replacement.
- (PI) **Dispersion convention** for this paper's plots. SEM was noted as defensible since "the stats are not going to change anyway."
- (PI) **The two documented V25 confounds** — A3 at 2 h ("pooped") and A4 at 46.5 h ("so many turns"). Both are candidates for the technical-failure clause, so each needs a decision recorded under the rule, in writing, before the prespecification is cited. A silent keep is as much a decision as a drop.
- (data) **Was the AUC computed per animal, or as the area of the group mean?** Read it from the Prism file itself, not from any summary, and have Preeti cross-check the data file. Item 2 asserts per-animal as settled; nobody in the room was certain which had been computed, and the agreed remedy dropped out of the open-items list.
- (data) **Confirm the 24-168 h window** is what was actually used for V25's analysis, rather than September's "0-168 h excluding -24 h baseline."
- (action, blocking every number in this section) **The V25 workbook's dragged `Calc Imp` formula silently dropped A7, A8 and A9** — so everything computed downstream ran on 6 of 9 animals. A7 and A9 are GD-CBD, half that arm; A8 is vehicle, a third of it. Per-animal thresholds were recomputed outside the workbook on 2026-12-01 and that recomputation is the source to use. The source-workbook typo is still unfixed. **No reported figure or statistic may trace to the workbook's own computed cells.**

---

## 3. Results

### 3.0 In Vitro Results

**DRAFT NOW**

1. CB2 expression rises with insult in **both** cell systems — LPS-stimulated microglia and glutamate-injured HT-22 — which is the "the target is there and we're going after the target" throughline.
2. GD-CBD's inflammatory efficacy readout in each system, against free CBD at matched concentration, **with the concentration stated**.
3. The cytokine panel result, one species, one plate: **TNF-alpha, IL-6, IL-1beta, IL-10**, with a viability readout on every plate, and GD alone and free CBD on the same plates.
4. Cellular uptake of GD-CBD vs free CBD. [also listed under §3.1 — decide which subsection it lives in]
5. Keep CB2 expression and the efficacy readout **strictly separate**. CB2 level is not an efficacy endpoint — "it's not going to do anything to the BV2 levels. That's not an efficacy endpoint."

**BLOCKED — DON'T DRAFT YET**

- (data, blocks item 2 and §3.1's potency sentence) **Were the extra CB2 concentration points actually run?** §3.1 states "more concentration points added since the first pass" as fact and nothing in the repo confirms it happened — the 2026-11-02 record has it as a task for the following week ("Is this enough number of points? No, no. We need to do more"). With the headline number's basis also unverified, the curve behind the paper's central in vitro claim is **doubly unconfirmed**.
- (data) **Does any of this data exist in retrievable form?** No CB2 dose-response, cytokine, solubility, release or DLS/zeta/NMR file exists anywhere in the repo. Nobody has searched the lab's drives for it.
- (PI) **Item 3 has no figure panel.** Fig 2's panels are CB2 dose-response in two cell systems, binding-vs-functional, and uptake — no efficacy or cytokine panel at all. Cutting the old Fig 5 was justified by folding cytokines into the in vitro figure, and the fold never happened. Either add the panel or cut the Results item.

### 3.1 Characterization of GD-CBD Conjugate

**DRAFT NOW**

1. Batch 4's confirmed properties: **11% CBD loading** by 1H NMR, plus size, zeta and purity once those specific Batch 4 numbers are final. Do not carry an older batch's numbers as if they were Batch 4's.
2. CB2 functional potency: GD-CBD ~6-fold more potent than free CBD on a drug-equivalent basis. [basis unverified, and the grant says the opposite — see BLOCKED]
3. Two in vitro systems, both reporting CB2 upregulation plus an inflammatory efficacy readout: LPS-activated microglia, and glutamate-injured HT-22 neurons.
4. **Measured aqueous solubility of GD-CBD vs free CBD**, with the method stated — temperature, medium, saturation criterion, filtration, quantitation — and the basis named, conjugate mass or CBD-equivalent.
   - Free CBD's solubility must be measured in the **actual dosing vehicle**, not only in water, or the comparison is confounded by how badly the comparator was formulated.
5. **Stability in solution at room temperature over time**, free CBD vs GD-CBD. This is the second half of the formulation claim and a different measurement from both release kinetics and liver microsomes.
6. Stability of the conjugate in the **dosing vehicle** specifically — September's "stability in vehicle (saline + 5% ACN)." Gated on the open vehicle-composition item.
7. Release kinetics, reported once confirmed the full multi-day curve was actually run on Batch 4.
8. Liver microsomal stability, free CBD vs GD-CBD, as a **passive metabolic stability comparison**.
   - Do not borrow hepatocyte-targeting language from Porterfield/Sharma 2023: that paper has no microsomal stability assay at all, and its liver story is active ASGPR receptor-mediated hepatocyte targeting via galactose, a mechanism the glucose-dendrimer platform does not share.
9. Correlation between in vitro release duration and in vivo efficacy duration — distinct from the biodistribution-behaviour correlation, which was separately and explicitly declared moot.
10. State the **dendrimer generation and surface** (grant: "Generation 4 HD and Generation 2 GD") and a contingency if particle size proves unsuitable. Reviewer 2 counted "an underdeveloped Aim 1 and 2 that lacks contingency plans" against the application.

**GRANT TEXT TO ADAPT**

- See §2.1 for the measured characterization values (12.5% loading, 6.04 ± 0.8 nm, the two MW figures) and why each is prior-batch context rather than a Batch 4 number.
- **DO NOT LIFT**, p2 — for GD-CBD there are no therapeutic-index data of any kind:
  > "We have demonstrated that dendrimer conjugation enhances drug solubility, targeting, retention, and therapeutic index, which uniquely addresses the limitations of CBD…"

**BLOCKED — DON'T DRAFT YET**

- (PI, the first thing to raise) **Does a measured solubility value exist?** The formulation half of the paper's own claim currently has no Results content and no figure. The one-sentence summary of the paper is "we have a GD-CBD compound which is a better CB2 agonist than free CBD. **Better formulation, it's more soluble**, it can be used in multiple models." Items 1-3 and 7-8 cover loading, size/zeta/purity, potency, release and liver stability — and nothing covers solubility or solution stability. The only solubility number in the paper is a grant specification with no method. Either a measured value exists and belongs at items 4-5, or the second pillar of the claim has no data behind it.
- (data) **The potency basis, and a flat contradiction with the grant.** v17 and v10 both say "GD-CBD retains comparable CB2 EC50 activity (7.8 μM) to free CBD" — equivalence, not a 6-fold gain — and 7.8 µM is the only CB2 number in either, with no assay, comparator or free-CBD EC50 given. Resolve the basis (conjugate vs drug-equivalent) before item 2 is drafted either way.
- (data) **Was Batch 4's release curve run before the final cohort's surgery?** As of 2026-11-23 it had not been. Reviewer 1 pre-attacked both the mechanism and the quantification, so this cannot be elided:
  - On mechanism: "CBD release is critical for drug activity. Solely relying on ester cleavage may not be sufficient if modulating drug release on a defined schedule."
  - On quantification: "the quantification of dendrimer-CBD over the treatment period requires further consideration, as CBD is released gradually and the dendrimer-CBD complex may undergo structural changes over time. HPLC-based quantification may not adequately capture these dynamics."
  - Two consequences: dosing the in vivo batch without its own release curve is directly exposed, so Batch 4's curve status needs stating rather than eliding; and if loading or release is reported from HPLC alone, say so plainly and state the limitation.
- (data) **The microsome assay protocol and data**, from whoever ran it.

### 3.2 Validation of the Flank-Incision Model

**DRAFT NOW**

1. The vehicle group's own time course: peak mechanical sensitivity at 48 h with gradual resolution over more than 7 days. This is the finding that makes §3.2 a validation section rather than a formality.
2. Baseline thresholds across V12, V13 and V25 — report the actual values per cohort with n.
   - **Do not write that they were consistent.** V13's baselines run materially lower than V12's and V25's. Since the primary endpoint is expressed as % of baseline, a lower baseline is not a neutral difference: it changes what a given % recovery means. That is an argument for cohort as a stratum, so make it in Methods rather than smoothing it over here.
3. Ropivacaine (0.25%, 200 µL/side, 400 µL total) confirms ongoing sensitization at the final test — settled protocol detail.

**BLOCKED — DON'T DRAFT YET**

- (data) **Confirm item 1's peak and resolution window against the raw data**, not against the September text.

### 3.3 GD-CBD Efficacy — the paper's central result

**DRAFT NOW**

1. Report as a **two-stage claim**, and do not let the first stand in for the second.
   - Exploratory look, done: V25's % of baseline time course shows GD-CBD separating from vehicle and free CBD, shape consistent with V12/V13.
   - Real analysis, **not yet done**: per-animal AUC, 24-168 h, exact one-sided rank-based test, pooled with cohort as a stratum.
2. The replication/success criterion once the real test runs: AUC ratio >=2, p<=0.05 one-sided — and at 4 GD-CBD vs 3 vehicle, every GD-CBD animal must beat every vehicle animal.
3. Responder analysis: the percentage of animals returning to baseline threshold, with the prespecified definition ("at least 50% of baseline recovered at 3 or more consecutive time points"). At 4 vs 3 this is arguably more legible than the AUC comparison and is the natural companion to item 2.
4. Secondary slope. [method open — §2.6]
5. Duration: **~120 h is the real window**, not the full 168 h AUC window.
6. Free-CBD comparator pooled across V12, V20 (one arm only) and V25 — state explicitly; V13 never had a free-CBD arm. [n and V20's inclusion disputed — §2.2]

**GRANT TEXT TO ADAPT**

- The grant's own efficacy figure is **prior data that corroborates item 5**, and is worth knowing because reviewers have seen it. Its Fig 6 plots 50% withdrawal threshold 0-200 g against time, with GD-CBD at roughly 105-115 g from 24-120 h, then falling to about 65 g at 144 h and about 42 g at 168 h, while free CBD and operated control sit at roughly 10-35 g throughout; baseline is about 80 g for all arms.
  - So the grant's own plot shows the effect **decaying after 120 h**, which is exactly item 5's caveat.
- **DO NOT LIFT**, and note the grant is internally inconsistent here: its text says improvement was "sustained across the study period" with "*p<0.05 at days 3-7", while its Approach says GD-CBD "restores baseline sensitivity for **5 days** after a single post-operative dose." The 5-day version agrees with item 5; the "sustained" version does not. Asterisks at 144 and 168 h annotate GD-CBD vs operated control even as GD-CBD is falling.
  - v10 said "restores baseline sensitivity for five days after a **low**, single post-operative dose"; v17 dropped "low." If the dose-sparing argument is made, make it from the Redmond/Genaro sentence, not from the word "low."

**BLOCKED — DON'T DRAFT YET**

- (data) **Nothing in this subsection may trace to the V25 workbook's computed cells** — its dragged `Calc Imp` formula dropped A7, A8 and A9. Use the 2026-12-01 recomputation. See §2.6.
- (decision) **Forest plot of effect sizes across cohorts.** The status map keeps it — "the forest-plot framing from September is directly usable, update with V25's real numbers once statistics are settled" — while it is absent from both this subsection and the figure list. Either build it or record the cut.
- (reference) **A durability claim draws a metabolic-fate question**, so know what is coming. Reviewer 2 praised the retention data and then asked what the carrier is doing meanwhile: "Data demonstrating retention for 10 days in figure 3 is impressive," followed by "How does the dendrimer get metabolized if it is retained for 10 days in the injury site?", scored in Overall Impact as "a failure to characterize the metabolism of the dendrimer during its 10-day retention."
  - The microsomal assay does **not** answer this — that tests how fast CBD/GD-CBD is metabolized in vitro, while the reviewers asked about the dendrimer's in vivo fate and clearance at the injury site. Do not present one as answering the other.
  - The grant's nearest answers are its renal-clearance claims, and both are weak: one is "(not shown)" and the other's citation appears to be wrong. Neither addresses a 10-day retention. See §2.3.

### 3.4 Biodistribution

**DRAFT NOW**

1. GD-Cy5 qualitative localization, DRG neurons and glia, no quantification.

**BLOCKED** — hold the entire subsection until tissue existence and probe identity are confirmed (§2.3).

### 3.5 Histological Assessment

**DRAFT NOW**

1. H&E across arms — morphology, inflammatory infiltration, suture-site response.

**BLOCKED — DON'T DRAFT YET**

- (PI) **IHC quantification**, once the marker is chosen and stained (CD68 suggested; alternates Iba1, MPO).
  - Reconcile with the deliberate low-effort ceiling set for the CB2-overexpression showing — "don't like try to quantify or do too much, just show like an image and say it's more, it's less, that's good enough." That ceiling was set for CB2 specifically, so "IHC quantification" here needs squaring with it rather than quietly contradicting it.
- (decision) **The wound-healing panels have no cut recorded**: periwound histology with injury quantification, and gross images, both from the October plan, both absent from the figure list, with the framing line "reduced hypersensitivity without affecting wound healing" absent too. The work was described as in progress and nearly complete. See Fig 4.

### 3.6 Epilepsy (collaborator's data)

**DRAFT NOW**

1. The collaborator's 8-panel dataset: seizure duration and severity reduction, improved 48 h survival, with n stated as not final.
2. Keep the **30 vs 3 mg/kg** dose difference visible in Results, not only in Methods.
3. Disclose that a partially-working batch was deliberately excluded — it was asked and answered directly ("Do we want to add the one that partially worked?"), so it is a decision, not an omission, and it should read as one.
4. State that the 15-minute group was selected on **N grounds**, with the delayed groups excluded for small n and high mortality (§2.x).

**BLOCKED — DON'T DRAFT YET**

- (PI) **Is the condition Sujatha set on including this data at all satisfied?** Her condition was that "GDCBD is CB2 receptor in the brain, which is going to be..." — i.e. the CB2 throughline has to hold in the brain for the epilepsy arm to belong in this paper. None of the CB2 stains or blots had been run as of the last check, so the condition is currently unmet rather than met.
- (collaborator) Final n; the stages 3-4 vs 3-6 definition; whether survival is reportable at this n; animal sex (§2.x).

## 4. Discussion

### 4.1 Summary of Main Findings

**DRAFT NOW**

1. Lead with the **CB2 and formulation** claim, not a pain claim.
2. State the pain result's real strength — once the actual exact-rank-test result is in, not before.

### 4.2 Mechanism Insights

**DRAFT NOW**

1. Say **why a CB2 agonist should help**, not only that CB2 is present: CB2 engagement triggers ionic current changes that shift the cell toward hyperpolarization, decreasing neuronal excitability, so an agonist supports what is essentially a protective mechanism.
   - This is the sentence that connects the CB2-overexpression finding to an analgesic effect. Without it the mechanism section asserts a target and never says what engaging it does. Nothing in either grant version supplies it.
2. Lead with CB2 overexpression after insult — **hedged as this paper's own supporting evidence, not settled literature fact** — together with the solubility and formulation story.
3. Frame the potency claim as **potency gain via targeted local bioavailability**: conjugation concentrates CBD where CB2 is upregulated, which is why less drug produces more effect. Not as the dendrimer changing what CBD does.
   - Benchmark against **equimolar** free CBD. Sah 2023's phrasing is a direct template: "more potent and efficacious when compared to the equivalent amount of the free drug."
   - The grant's own best support for this is the Redmond/Genaro dose-sparing sentence (§1.2), which argues exposure rather than intrinsic potency — and which sits comfortably here precisely because it does.
4. Do **not** write an absolute "the dendrimer is not independently bioactive." The defensible version is that **this study cannot separate carrier from payload**, which is already the §4.4 limitation.

**GRANT TEXT TO ADAPT**

- p2 — **ADAPT** as hedged mechanism background, in the same register as §1.3's wording constraints: "GD leverages altered glucose handling to promote disease-context-enriched neuronal uptake."
- p9 — this **confirms** item 4's reading rather than contradicting it: the grant plans "free HD and GD controls" across receptor pharmacology, cell uptake, safety and interaction risk. So within the lab's own written plan, dendrimer bioactivity is a hypothesis to be tested, not a settled premise.
- p3 — **DO NOT LIFT**: the grant drifts the other way once, describing unconjugated GDs as "producing significant functional and survival benefits (not shown)." Do not cite it for anything, but know that an absolute no-bioactivity sentence here could be contradicted by the lab's own grant language.

**REFERENCE — why item 4 is worded that way, and what presses on it**

4a. Do not write an absolute "not independent dendrimer bioactivity" — it is an unnecessary hostage, since this paper has no in vivo dendrimer-only arm with which to defend it. The defensible version is that **this study cannot separate the two**, which is already the §4.4 limitation. The study section's own premise is a bioactive carrier: the committee resume calls prior work with "Hydroxyl and Glucose dendrimers **as bioactive drug carriers**" rigorous, Reviewer 1 writes "The HD and GD dendrimers have shown desired bioactives as drug carriers," and Reviewer 2 probes the carrier's own effect on bystander cells ("what happens to the stromal cells at the injury site because of the presence of the dendrimer?"). The house framing — dendrimer as targeting/delivery vehicle, benchmarked against equimolar free drug — is still intact as a way of attributing the gain. No reviewer demanded a dendrimer-only control, so the named-limitation approach is not contradicted by the record.
4d. The grant treats the dendrimer-only question as open and plans to test it: v17 proposes "free HD and GD controls" as part of its own design, so within the lab's current written plan "the dendrimer is never independently bioactive" is a hypothesis to be tested, not a settled premise. v17 also drifts the other way once, describing unconjugated GDs as "producing significant functional and survival benefits (not shown)" — do not cite that for anything, but know that an absolute no-bioactivity sentence here could be contradicted by the lab's own grant language.
4b. The accurate statement is: vehicle-only is the lab's **published** convention; a stronger "chemistry dictates mechanism" framing exists in an unpublished draft, is internally unsettled, and has no dendrimer-alone control behind it. Do not cite that draft as licence for a stronger GD-CBD claim, and do not describe vehicle-only as uncontested either. The Rett perspective draft argues close to the opposite of vehicle-only in its thesis sentences — "the chemical composition, surface chemistry and intrinsic properties of the dendrimer platform **dictate the cell-specific uptake, mechanism and subsequent therapeutic profile of the conjugated drug molecules**," and "HD and GD conjugates serve as two **pharmacologically distinct** nanotherapeutic platforms" — with five of ten candidate titles using "dictates"; but its own first author flagged that claim as unverified in a comment still unresolved at the last save, and the softer running title ("through distinct cell-specific mechanisms") is the one selected. The reconcilable reading, and the only one the controls support: dendrimer chemistry determines **which cell** the drug reaches, and because the cell types differ biologically the operative mechanism and outcome differ — the drug's own pharmacology is never claimed to change.
4c. Two external pressures on the same seam, neither citable as quantitative evidence.
 (i) EP4577246A1 reports, in a figure legend, "an NMD AR 1A/2B antagonist assay for glucose dendrimer-ketamine (IC50 = 4.54 [uM]), hydroxyl dendrimer-ketamine (IC50 >100), and norketamine (IC50 = 6.96 [uM])." The payload is **norketamine**, not ketamine (the patent's own synthesis figures say so; its assay text misnames it); the hydroxyl value is an unbounded ">100" printed with no units, so no fold-ratio can be stated from it — use the patent's own qualitative wording, "HD-ketamine does not demonstrate NMD AR 1A/2B ion channel blockage while GD-ketamine does." It is not a surface difference: "Both hydroxyl and GD dendrimers have OH surface groups," with the divergence attributed speculatively to interior architecture ("The drug may fold into the hydrophobic core of the hydroxyl dendrimer but may open outwards in the hydrophilic interior of the glucose dendrimer"). That strengthens the §4.2 seam — same payload, same surface chemistry, same linker, different scaffold interior, different receptor-level activity, a difference neither biodistribution nor surface targeting explains — but do not cite it for that. The assay has no documented protocol anywhere (no cell line, no ion-flux or patch-clamp method), no n, no replicate, no error and no statistic in the entire patent, no MALDI/DLS/zeta of any kind, no purity figure for any conjugate, no dendrimer-only arm in any assay, plus visible internal errors (identical EC50 pairs legended for two different receptors; 13.07 vs 13.08 and 4.3 vs 4.263 for the same datapoint; an opioid-kappa "~7 fold better" that is arithmetically backwards). Treat the patent as adequate evidence that the lab made these conjugates and what it claims qualitatively, and inadequate for any quantitative citation.
 (ii) Liyanage 2027's thesis is explicitly architecture-driven pharmacology, hedged with "may": conjugation "fundamentally alters the temporal and spatial context of NMDAR engagement," the "dendrimer architecture constrains widespread surface NMDA receptor engagement, thereby spatially restricting receptor interaction," and the conjugate "may preferentially influence intracellular or endosomal NMDAR pools." But there is no drug-free dendrimer arm anywhere in it, in vivo or in vitro — the in vivo design is two arms, pilocarpine+ketamine and pilocarpine+GD-Ket; the in vitro groups are control/ketamine/GD-Ket, PBS/media/GD-Ket/ketamine, and ketamine/GD-Ket/saline; "vehicle," "dendrimer alone" and "unconjugated" appear nowhere. So every GD-Ket-vs-ketamine delta it reports is attributable to the dendrimer rather than to the drug and the paper cannot distinguish them — the §4.4 problem, in the lab's flagship platform paper. It is therefore not a precedent that licenses a stronger GD-CBD claim; it is the clearest demonstration that one cheap missing arm separates a mechanism claim from an association. The defensible position stays the one in 4a: attribute the gain to targeted local bioavailability, and state plainly that this study cannot separate carrier from payload.

### 4.3 Clinical Translation Potential

**DRAFT NOW**

1. Situate the compound against the one approved product: **the only FDA-approved CBD is Epidiolex**, approved for roughly three narrow indications; the argument is access to many more. Epidiolex is also the standard of care that makes the oral route the comparator — and the draft currently builds this whole subsection from an internal target product profile without naming it once.
2. Make the **affirmative safety argument from platform precedent** — this is the Discussion content that was meant to stand in place of the cut toxicity figure, not merely a note that toxicity data is absent. Conjugates on this platform have generally been safe; **cite the GD-Ket paper**; argue that the dendrimer gives a higher therapeutic index, so CBD's own dose-related liabilities can be reduced at an effective dose.
   - Keep it an argument from precedent and from the lower effective dose, **never** a safety claim about GD-CBD itself, which has no safety data.
   - "Therapeutic index" appears nowhere in the outline at present, and it is the grant's own term for this argument.
3. The drug-drug-interaction argument, which is stronger in clinical framing than as a panel description: CBD inhibits major metabolic enzymes and transporters, and that matters specifically for **peri-operative polypharmacy**. Then the DDI panels geared to pain standard-of-care (duloxetine, pregabalin, TCAs, tramadol, opioids), and preclinical CPP/locomotor work for abuse liability.
   - The plan's own "no drug-drug interactions" claim is orphaned — do not repeat it without a source.
4. The target product profile, used to shape the subsection but held at the strength the data supports: oral capsule or tablet, once daily, a 30-50% pain-responder rate, improved sleep and function, opioid-sparing as a supportive rather than primary claim, liver-safe with routine monitoring. The responder rate in particular is an **aspiration, not a result**.
5. CMC and release specifications, named as translational requirements rather than results: MW distribution, residual solvents, a free-CBD release spec, ICH stability conditions, photostability.
   - The grant's own spec table carries more than the outline had credited: endotoxin <0.25 EU/mL, osmolality 250-350 mOsm/kg, storage-stability specs and MW, with residual free CBD as "≤2%."
6. A scale-up argument, which the outline makes nowhere: non-toxic inexpensive building blocks, click chemistry, and existing GMP translation experience on this platform.
7. Constrain everything to what is already public — the 2025 CRS abstract and the filed patent.
8. State only the advantages actually shown: solubility, potency, and (pending) duration.

**GRANT TEXT TO ADAPT**

- Platform clinical precedent, p2 — **ADAPT for item 2**, and keep the HD/GD distinction explicit, because all of this is **hydroxyl**-dendrimer data, not glucose-dendrimer data:
  > "We showed that HDs are nontoxic, even at 500+ mg/kg in preclinical models and are cleared intact through the kidney (conjugates are not metabolized), including in humans in several Phase I trials. … Our first clinical dendrimer conjugate, HD-n-acetylcysteine (HD-NAC or OP-101) significantly improved outcomes in preclinical models and hospitalized severe COVID-19 patients in a Phase 2a trial following a single intravenous dose. HD-NAC reduced mortality by 40% compared to standard of care, decreased brain injury biomarkers to healthy control levels, and was the only drug to address neurological injury in COVID. A self-administered, subcutaneous, once-a-month dendrimer-sunitinib analog treatment for wet AMD and DME recently completed a Phase 2a trial demonstrating bilateral treatment of retinal disease without adverse events…"
  - **Check the mortality number before using it.** The grant words the same result two ways: "reduced mortality by 40%" on p2 and "improved survival (82% vs 43% for standard of care)" on p3. Those are not the same statistic.
  - Note the outline wants the **GD-Ket** paper cited for item 2; these HD results are additional precedent, not a substitute.
- Epidiolex liabilities, p1 — **ADAPT for items 1 and 3**, and this is the citable version of §1.2's off-target barrier:
  > "Epidiolex has been associated with somnolence, diarrhea, decreased appetite, and DDIs, and carries an antiepileptic-class warning for suicidal ideation, all of which necessitate monitoring and complicate broader pain use."
- Scale-up, p2 — **ADAPT for item 6**, keeping the experience attributed to HD-NAC:
  > "The non-toxic, inexpensive building blocks and use of click chemistry provides a simple, high throughput, cost-effective scale-up approach… We have experience translating this click chemistry approach to production under Good Manufacturing Practices (GMP) and into clinical trials."
- Route, p2 — **ADAPT**, and note it is **broader than item 4's oral-only profile**: "Potential to achieve analgesia via convenient systemic administration modalities (e.g., oral, subcutaneous)." If subcutaneous is a real option it strengthens the formulation argument; if the profile is oral-only, the two documents should not disagree.
- **DO NOT LIFT** — significance inflation, and the first contains a claim this paper cannot support at all:
  > "We have demonstrated that dendrimer conjugation enhances drug solubility, targeting, retention, and therapeutic index, which uniquely addresses the limitations of CBD…"
  > "advance a development-ready durable, non-addictive analgesic towards clinical translation as an alternative to opioids."
  > "Durable, non-addictive analgesia with dose sparing compared to free CBD and potential to significantly reduce peri-operative and chronic opioid use…"
  > "Safe, effective, and convenient cell-targeted therapy with potential to become best-in-class, frontline therapy."
  - "Development-ready" in particular works directly against §4.5's instruction to soften "IND-enabling."
- **DO NOT LIFT** the DDI plan itself, p9 — future work only: "evaluate metabolism and DDI potential using human liver microsomes and inhibition panels for CYP (CYP3A4, 2C19, 2C9, 2D6) and UGT enzymes (UGT1A9, 2B7)." The outline's own DDI targets do not appear anywhere in the grant.

**BLOCKED — DON'T DRAFT YET**

- (PI) **Framing choice, yours and Sujatha's.** Option A: lead with post-op pain — opioid-sparing framing, large population. Option B: lead with the platform — CB2-agonist delivery, with pain and seizures as two proofs of concept. B is more consistent with the "CB2 paper, not pain paper" reframing.

### 4.4 Study Limitations

**DRAFT NOW**

1. Small n, with **one** independent new preparation as the replication test — not three (§2.2).
2. Say that the PI asked for more animals and the request was declined. The list currently says "small n" without that context, and the context is what makes the next two items land.
3. No in vivo dendrimer-only control — so the claim is narrowed to "GD-CBD vs vehicle and free CBD," never "CBD is the active component."
4. Single sex (female), estrous phase untracked.
5. Single dose (3 mg/kg); 10 and 30 mg/kg out of scope.
6. Hepatotoxicity, hemocompatibility/complement, and locomotor/sedation — none assessed. Hepatotoxicity stays unassessed as a **settled scope decision**, not an open question, and should be worded with the reason attached: "We are not going to be able to show toxicity with CBD because CBD itself is not that toxic. All of its toxicity are chronic toxicity and so we're not going to be able to show that." The ALT/AST panels were cut from Fig 4 on exactly that basis. Do not propose locating banked terminal serum and running it.
7. Cross-species markers (epilepsy tissue mouse, pain tissue rat) wherever a comparison is drawn.
8. Batch-history disclosure is partial **by deliberate choice** (V12/V13/V20-partial/V25 only) — a decision, not an oversight.
9. Oxidation state (HU-331) not fully analytically resolved.
10. The dendrimer's in vivo metabolic fate during multi-day retention — distinct from the microsomal assay, and the thing the reviewers actually asked about.
11. The absent whole-body biodistribution comparison, named explicitly rather than left as "qualitative only" (§2.3).
12. Solubility improvement not quantified against the real in vivo vehicle (§2.1).
13. Neuron-specificity of GLUT-mediated uptake not demonstrated (§1.3).
14. **Batch dependence** — see the dedicated item below; this is the one the current list is missing most.
15. A contingency paragraph, which the outline has nowhere and which Reviewer 2 counted against the application: "an underdeveloped Aim 1 and 2 that lacks contingency plans." The grant's own contingencies are alternative linker chemistry and reducing payload if solubility fails.

**GRANT TEXT TO ADAPT**

- **DO NOT LIFT**, p12 — the grant plans a single-dose acute toxicity study, future only, and at a dose far from this paper's anchors: "evaluate single-dose acute toxicity for free CBD, HD-CBD, and GD-CBD at a dose equivalent of 250 mg/kg administered IP." Item 6's scope decision governs; 250 mg/kg IP is also a long way from the ~700 mg/kg oral hepatotoxicity anchor in §1.2.
- **DO NOT RESTATE**, p6 — "GD-CBD caused no observable changes in behavior or sedation during the study period." Item 6 says sedation was never assessed. The grant asserts the observation; this paper cannot.
- v10 contained ion-channel and hERG safety work that **v17 deleted entirely** — Nav1.7/Nav1.8 automated patch clamp and hERG screening. Yet v17's Innovation bullet still claims the conjugate "preserv[es] CB2, PPARγ, adenosine, TRP, and **Nav** activity." With the Nav assays gone, that claim is unsupported in the grant's own plan. Do not inherit it.

**REFERENCE — structure, precedent and what a panel actually said**

0. Structure decision, not mine. Option A: keep a dedicated Limitations heading (more conventional for a pain-journal audience). Option B: interleave with no heading of any kind, which is what this lab's own papers do — none has a Limitations heading and none has a "challenges and future directions" heading either; limitations are fused into Discussion prose a clause at a time, each paired with the work that would resolve it. GD-Ket Theranostics is the clearest model and puts two of its three caveats in unusual places: one inside Methods ("Behavioral scoring using the Racine scale show the control of behavioral seizures, and we do not confirm electrographic seizure termination. Future studies using the EEG monitoring are necessary..."), one inside Results (explaining a comparator it chose not to run), and one at the end of the Discussion (no chronic/spontaneous-seizure follow-up; no females, with the rationale). Liyanage 2027 contains no instance of the word "limitation" at all and handles its sex limitation inline in Methods.
9a. Two more limitations, both well-precedented as field-wide gaps. (i) **Endotoxin.** If GD-CBD reports it, naming the LAL format and the inhibition/enhancement control is a genuine differentiator; if it doesn't, that is a second named limitation. Dobrovolskaia 2010 does not fill the gap — it is an endotoxin/LAL assay-validity and rabbit-pyrogen paper with no hemolysis, complement, CARPA or platelet work — but it does show that carboxy-terminated G5 PAMAM invalidated the kinetic chromogenic LAL format and that two "valid" formats disagreed by >25% on another polymer. Treat this as an optional addition, not a requirement: it was requested by nobody (see the panel-coverage note below). (ii) **Dendrimer in vivo metabolic fate**, per the R01 reviewers (see the panel list below), distinct from the microsomal assay.
9b. Microsomal stability has no in-lab template — no paper in hand reports a liver-microsome or hepatocyte stability assay. The closest analogues are Tallon 2022's two-compartment release design (1 mg/mL conjugate in PBS pH 7.4 vs citrate pH 5.5 plus esterase, 37 C with shaking, duplicate 200 uL aliquots, methanol quench, free drug by HPLC against a standard curve), closest for an ester-linked conjugate though it never states the esterase species, source or concentration, which should not be replicated; and Sharma 2018's integrity/shelf-stability design (TCEP reduction plus 6 months at 4 C and 25 C, reading purity, retention-time shift and free-drug release). Do not copy GD-Ket Theranostics' overreach here — that conjugation "prevents hepatic enzymatic degradation, **and subsequent toxic effects of the metabolites**" is a toxicity claim no microsome experiment supports. Keep the stability-not-toxicity framing.
10. Single sex (female), estrous phase untracked. Name it plainly, with the resolving work attached (see the structure note above). v17's "All studies include both sexes" with sex-stratified randomization is prospective grant design for future work, not a description of the completed cohorts, which are documented female — a design-vs-conduct gap, not a contradiction, and it should not be written up as one. What it does mean is that the limitation will be read against a grant promising both sexes. Liyanage 2027's structure is reusable: a Methods mini-heading "Sex as biological variable," a mechanistic reason with three citations, the decision stated plainly ("we conducted our biodistribution and efficacy studies using male mice"), and a forward commitment ("We will include both males and females in further studies"). Both in-lab precedents are single-sex **male** for mechanistic reasons while ours is single-sex **female**, so only the structure transfers, not the rationale — and in both the sex statement never resurfaces in the Discussion, reading as policy compliance rather than a limitation. With a dedicated heading, ours will be more candid than either.
17. Which of these limitations an actual review panel raised, in descending weight: (a) quantitative biodistribution and clearance, including the absent whole-body study; (b) the dendrimer's metabolic fate during multi-day retention; (c) CBD's absolute receptor potency and its suitability as the payload; (d) release control via linker chemistry and the trustworthiness of HPLC quantification over time; (e) solubility improvement not quantified against the real in vivo vehicle; (f) neuron-specificity of GLUT-mediated uptake; (g) dendrimer generation/size and contingency planning; (h) one sample-size remark, "It is unclear how many animals were tested in figure 7, reducing the robustness of the data." Items (a), (b), (e) and (f) have no counterpart in the current limitations list and are the gaps most likely to be raised again.
17a. State that the PI asked for more animals and the request was declined — the list currently says "small n" without that context. She said "one way to think about it is actually you just need to add 2 more animals per group. The others look fine," and accepted unequal arms ("Fine, just do it then"). The decision on 2026-11-03 was to stay at 4/3/2, reconfirmed 2026-11-23. The draft states 4/3/2 accurately; what is missing is that an explicit instruction was turned down. It matters because those two animals were the cushion for dropping a weird animal, and §2.6 records that no exclusion rule exists either — the two gaps compound.
17c. The program already has a documented answer to the linker attack and the draft records only the attack. §3.1 logs Reviewer 1's criticism that relying on ester cleavage may not control release on a defined schedule; the preclinical development plan's linker strategy is the answer — "primary plan = non-enzymatic slow-release or activity-while-bound; keep a backup esterase-cleavable linker if PD requires partial release." This also bears on §4.2: "activity-while-bound" is a deliberate design intent, a different claim from the vehicle-only framing, and should be reconciled with it rather than asserted alongside it.
18. What the panel did not raise is weak reassurance, not strong. Nothing was said about single sex or estrous phase (all three reviewers recorded "Sex: Not Applicable," the human-subjects inclusion field, so animal sex drew no scientific comment at all), the statistical plan, prespecification, multiplicity, AUC endpoints, slope analysis, blinding, randomization, strain, batch-to-batch consistency, hepatotoxicity, hemocompatibility/complement, or locomotor/sedation — and CB2 is never mentioned by any reviewer, appearing only in the applicant's own description. But this was a biomaterials/nanoscience/drug-delivery special emphasis panel (ZRG1 BBBT-T), which attacked chemistry, biodistribution, metabolism, targeting and payload choice and left behavioral-pharmacology rigor and statistics almost untouched. A pain or pharmacology journal's reviewers would not share that blind spot, so these items stay on the limitations list as drafter-identified risks.
19. For the "what's already public" constraint in §1.2: as of the Merkin seed-grant outline (2026-07-14), **GD-Ketorolac** was the lab's named conjugate for the pain program, and the in-hand efficacy precedent there is **paw edema** (carrageenan/CFA/formalin, Hargreaves and von Frey) — the model this paper cut. GD-CBD appears in that document only as an open question in a margin comment ("Include GD-CBD in flank incision as well?"). So if any sentence invokes prior lab efficacy precedent for a dendrimer-drug conjugate in pain, the underlying data is GD-Ketorolac in paw edema, not GD-CBD in incision — don't let the two blur. That outline also contains no characterization data at all, so it is not a source for any physicochemical number.

19a. **Batch dependence is the paper's central scientific risk and the outline has no sentence on it.** Three independent records say the same thing. The batch history: Batch 1 (Cayman) "fully characterized, looks good; worked in vivo"; Batch 2 (Dalton) "failed in vivo"; Batch 3 (Cayman vial #1) "failed in vivo," with the note "made oxidized, but not at the time of reaction, leads to HU-331"; Batch 4 (Cayman vial #2) is the current material. The internal framing of the program is "discovery cohort worked; later cohorts didn't reproduce it; **batch-dependence is the open problem**." And the PI's own reading of why — "I think it is the conjugate" — points at the material rather than the model or the method. Two drafting consequences. First, the paper's replication claim rests on one independent preparation (§2.2) against a documented history of preparations that failed, so the limitation paragraph has to say what varied and what is controlled for it, not just "n is small." Second, the mechanism is identified and testable: **HU-331, the oxidation product, is indistinguishable from CBD by NMR** because of a resonance form (the same applies to THC), so NMR purity alone cannot establish that a batch is good — and HU-331 is known to form during storage, not only at synthesis. That is why starting-material LC-MS matters (no dendrimer present at that step) and why the QC claim in Methods must name the method that can actually see HU-331, with the honest caveat that vial #1 has aged since use, so a positive result on it is suggestive rather than proof. Analytical status, stated plainly: mass, NMR and HPLC have been tried; HPLC "may work," and the recorded result was peaks not resolving.
19b. Whether to disclose the failed batches, and at what level of detail, is a framing decision — the kind of thing a reviewer rewards and a scoop-conscious lab may not want in print. It is also the question nobody has a prepared answer to: if asked whether other batches or doses were tested, there is no answer written into any plan. Table S1's batch history is where it would live. Flagging, not deciding.

### 4.5 Future Directions

**DRAFT NOW**

1. Name the specific seizure models — temporal lobe epilepsy, or a Dravet-type model — rather than leaving the epilepsy half generic. The delayed-therapy groups already in hand are destined for that work.
2. Chronic pain modalities, other indications for the platform, mechanistic follow-up (HT-22/microglia as a bridge), and dose-response.
3. **Drop or soften "IND-enabling path."** The ceiling on forward claims is explicit: "We have provided the justification that we have a compound that works well. That's all we can do now." An IND-enabling claim is larger than that supports, and it is the kind of sentence a reviewer reads as overreach.

**GRANT TEXT TO ADAPT**

- The grant's Aim 3 plans are the nearest content and are all forward-looking, so **ADAPT as one-line directions only**: a chronic constriction-injury arm with "Mechanical allodynia will be assessed over 28 days," and a "dose response study (3, 15, 45 mg/kg) in acute PI."
- Its framing word is "development-ready," which works against item 3. Take the content, not the register.

---

## 5. Conclusions

**DRAFT NOW**

1. One paragraph, three beats: GD-CBD overcomes CBD's two real limitations (solubility, modest CB2 potency) in one conjugate; demonstrated in two independent acute-injury models; and the novel contribution is a **CB2-targeted delivery platform**, not a pain-specific claim.

**Nothing in either grant version is reusable here** — its closing claims are all significance inflation.

## References
19. 30-50 refs typical. Populate from the literature-check findings on file (free-CBD dose-response inverted-U; estrous-phase dependence; no published dendrimer-CBD pain paper; no published DRG biodistribution for glucose dendrimers) plus the comparator papers in hand (Sharma 2024, Sah 2023, Gusdon 2022, Porterfield/Sharma 2023, all in `literature/comparator_papers/`) and whatever else gets sent.

---

## Figures and Tables

Existing figure numbers are preserved deliberately — not renumbered, because Fig 3 is the collaborator's own 8-panel and Fig 5 is a recorded cut. Each panel below is a placeholder: what it plots, against what, with which groups, and what it may not be used to claim. Square brackets mark a value that must come from the raw data.

**One ordering decision, flagged not taken:** as numbered, epilepsy (Fig 3) precedes the pain efficacy result (Fig 4), which inverts the paper's own emphasis — §3.3 is the central result and the epilepsy data is a second worked example. Either renumber so pain efficacy is Fig 3, or keep the order and let the Results text carry the emphasis.

Existing figure numbers are preserved deliberately — not renumbered — because Fig 3 is the collaborator's own 8-panel and Fig 5 is a recorded cut. The standing instruction is to leave numbering alone until the figure set stops changing.

### Fig 1 — Synthesis and characterization of GD-CBD

**PANELS**

- **a** — the real CuAAC synthesis scheme, GD2-acetylene + CBD-PEG4-azide to GD-CBD, drawn with the acetylation chemistry as the chemist actually ran it.
- **b** — 1H NMR of the final conjugate with the integration pair used for loading, annotated so [11 wt%] is readable off the panel.
- **c** — analytical HPLC trace, purity [%] and retention time [min] printed on the panel.
- **d** — MALDI-TOF of the final conjugate, calculated-vs-found masses printed. This is the element both GD precedent papers omit, so it is a cheap differentiator.
- **e** — CUT (recorded decision, kept here so the lettering is not silently reused).
- **f** — DLS size distribution with PDI, stating the distribution type and the measurement concentration.
- **g** — zeta potential, with concentration, medium and pH on the panel.
- **h** — release kinetics over the full multi-day window. Conditional on the Batch 4 curve existing (§3.1).

**DECIDE**

- **Microsomal stability has no home yet** — either a panel i here or a panel in Fig 2. Decide once the assay exists (§2.0a).

### Fig 2 — In vitro: CB2 engagement and cellular uptake, two cell systems

**PANELS**

- **a** — CB2 dose-response, GD-CBD vs free CBD, in [microglia]. The x-axis label must state the basis, conjugate or CBD-equivalent, because that is the claim, not a detail (§1.2).
- **b** — the same in [HT-22], since §2.0 commits to two systems rather than one.
- **c** — binding and functional readouts plotted as **separate panels or separate axes, never merged**. Liyanage 2027 reported a functional potency gain as a binding-affinity gain, which is the exact error available to us (§1.2).
- **d** — cellular uptake, GD-CBD vs free CBD, with a non-glucosylated or vehicle-dendrimer comparator if one exists. If none does, say so in the caption rather than letting the panel imply specificity.
- **unnumbered, provisional** — the CB2-overexpression cross-model panel. As of the last check none of those stains or blots had been run, so this is a placeholder for an experiment, not for a result (§1.3).

**CONSTRAINT ON THE CB2 PANEL**

- It has a deliberate low-effort ceiling: images plus a more/less statement are sufficient — "don't like try to quantify or do too much, just show like an image and say it's more, it's less, that's good enough." That ceiling was set for CB2 overexpression specifically, so §3.5's IHC-quantification plan needs reconciling with it rather than quietly contradicting it.

**DECIDE**

- **The in vitro efficacy / cytokine readout has no panel here at all.** Cutting the old Fig 5 was justified by folding cytokines into this figure, and the fold never happened, so a Results item has no figure home (§3.0). Add the panel or cut the Results item.
- Whether uptake is shown in the three named cell types the October plan had (healthy and injured neurons, microglia) or collapsed into the single generic panel d. The healthy-vs-injured neuron comparison has no counterpart now and no recorded cut.

### Fig 3 — Status epilepticus (collaborator's data, their 8-panel as supplied)

**PANELS**

- Keep the collaborator's panel structure and lettering intact; do not re-cut their figure.

**CAPTION REQUIREMENTS**

- Species and sex explicitly — their protocol is mouse while the pain work is rat, and §4.4 already flags the cross-species read (§2.x).
- Real per-group n before submission, not a range. n is not final.
- The definition of "generalized" must match theirs — stages 3-4 on their own slide, against the stages 3-6 this outline had carried (§2.x).

### Fig 4 — GD-CBD efficacy in flank incision (the paper's central result)

**PANELS**

- **a** — von Frey threshold over the full timecourse, GD-CBD vs vehicle vs free CBD, [n per group], baseline at left.
- **b** — the primary endpoint itself: per-animal AUC [24-168 h] as % of baseline, plotted as individual points with the group summary, never as bars alone.
- **c** — the replication cohort as its own stratum, so the pooled result and the per-cohort results are both visible (§2.6).
- **d** — ropivacaine positive control, establishing assay sensitivity.
- **g** — per-animal recovery slope. Method still open (§2.6), so this is a placeholder whose shape depends on that decision; do not design it further until the method is fixed.

**CAPTION REQUIREMENTS**

- State the test, the sidedness and the n. Plot individual animals throughout: at [4 vs 3], individual points are the honest presentation and a bar chart is not.
- The caption may claim a difference from vehicle. It may **not** claim dose-response, since a single dose was tested (§2.1).
- No number in this figure may trace to the V25 workbook's computed cells (§2.6).

**DECIDE**

- **Two October panels are missing with no cut recorded anywhere** — unlike Fig 1e and Fig 5, which carry explicit cut markers: **periwound histology (H&E with injury quantification)** and **gross wound images**. The H&E survives only as Results prose in §3.5; gross images appear nowhere in the outline. They carried a framing line that is also absent — **"reduced hypersensitivity without affecting wound healing"** — which is a safety-of-healing claim, not an efficacy claim, and is the one thing those panels are for. The work was described as in progress and nearly complete. Restore them with that framing, or record the cut; silent attrition is the outcome to avoid, since the caption requirement above never mentions healing at all.
- **Forest plot of effect sizes across cohorts** — the status map calls the September framing "directly usable," while it is absent from both §3.3 and this list. Build it or record the cut.

### Fig F — Formulation (DECIDED IN OCTOBER, NEVER BUILT)

**WHY THIS FIGURE EXISTS**

- It was decided explicitly and by two people: formulation (solubility and stability) is the lead value of the paper and gets **its own figure and its own section**. The instructions were emphatic — "dendrimer conjugation significantly improves the formulation," "do not underplay," "we often don't do this for other drugs," "get out the words that conjugation improves solubility" — and Sujatha's reason was audience: the medical community will be most excited by this, so play it up. Nothing since has overturned it, and the November framing reinforced it ("better formulated and more soluble"). It is absent from the figure list entirely.

**PANELS**

- **1** — amount that dissolves in water and in saline, free CBD vs GD-CBD, with the method and the basis stated on the panel (§3.1).
- **2** — stability in solution at room temperature over time, free CBD vs GD-CBD. The message the figure must carry: **saline-soluble and stable in solution, where CBD itself is neither.** Proposed as new work, described as simple, nobody assigned.

**DECIDE**

- **Does a measured value exist?** If not, this figure cannot be built and the paper's second pillar rests on a grant specification (§1.2, §3.1). **This is the first thing to put in front of Sujatha, ahead of everything else in this outline.**
- Figure number. The Fig 5 slot is vacant (recorded cut) and a formulation figure would sit naturally after Fig 1's characterization — but do not renumber the whole set to place it.

### Fig 6 — Biodistribution (ON HOLD)

**PANELS**

- Representative cryosections, qualitative, no quantification: target tissue and no-dendrimer negative control side by side, at matched exposure, with the probe named in the caption.

**CAPTION REQUIREMENTS**

- **Localization only, never selectivity or targeting** (§2.3). No whole-body comparison exists, so no comparative word may appear.
- The probe named explicitly, whichever it is. Three precedent papers all labelled the drug conjugate rather than bare dendrimer (§2.3).

**BLOCKED**

- Whether the n=3 sections and the no-dendrimer control physically exist (§2.3).
- Which tissue is the subject.
- The probe's identity — GD-Cy5 or Cy5-GD-CBD.
- Three October sub-comparisons gone with no cut recorded: periwound ipsilateral vs contralateral, spinal cord, peripheral nerves (§2.3).

### Table 1 — Physicochemical characterization of GD-CBD

- One row per property: loading (both wt% and molecules per dendrimer), size, PDI, zeta, purity, MW, generation and surface.
- Carry the columns the precedent papers all omit, which is precisely why ours should have them: units, measurement concentration, medium, pH, n, dispersion, and method per row.
- State the MW method explicitly. The precedent tables leave it unstated, and one of them prints two different MWs for the same conjugate (§2.1).

### Table S1 — Batch history

- V12 / V13 / V20-partial / V25, with the partial-disclosure scope stated as a deliberate decision rather than left to look like completeness.
- V13 has no free-CBD arm — the table must make that visible rather than letting a reader assume a uniform three-arm design.
- **DECIDE**: whether the failed batches appear here. Batch 2 and Batch 3 both failed in vivo, and this table is where that history would live (§4.4).

### Figure-wide conventions

34a. Figure quality is an explicit standard with a named exemplar: "those graphs are ugly, okay? You're not going to make those," and "We need to have good-looking images," with **Lin Peng's papers** as the exemplar, chosen purely for presentation ("it's only to see how the pictures are going to look"). Pull two or three of those figures and match their conventions before building any panel.
34b. Ask whether Gokul's computational modeling of how CBD binds the receptor intracellularly exists and can be included: "Gokul had done a modeling to show how the CBD will intracellularly bind to the receptor... we can maybe put that in, I can ask him." It is the only planned answer to the obvious reviewer question about how an internalized conjugate reaches a cytoplasmic-side binding site. If included, carry the ceiling on it: "this is also not direct evidence, this is simulation, that is it."
34c. Figure 2 in the September numbering was an **experimental timeline schematic** — surgery, treatment and assessment schedule. That slot was reassigned to in vitro and the schematic needs a home. Given that §2.2 describes an irregular, cohort-varying timepoint grid, this is the figure a reader will most want.
34d. Three further table/figure items currently absent with no cut recorded: Fig 1's key physicochemical properties table (largely covered by the new Table 1 — confirm nothing is lost), **Table: Animal Demographics and Baseline Data**, and **Table: Statistical Summary of Treatment Effects**. Decide each explicitly rather than letting them stay absent by default.
34e. Retrieve the September outline's **Supplementary Materials** list and decide what carries over. Also **keywords**: September gives cannabidiol, dendrimer, postoperative pain; June adds nanoparticle drug delivery. Under a CB2-first reframing the keyword list is a substantive choice, not boilerplate.
## Open items

Items marked (PI) are hers, or hers and the author's; items marked (data) are answerable from records that exist.

- (PI) **Formulation figure and section** — decided in October, never built, no measured value known to exist. If none exists, the paper's lead value proposition has no data behind it. Fig F, §3.1. **This is now the first item to raise**, ahead of the others.
- (PI) **The in vitro efficacy/cytokine panel has no figure home.** Cutting the old Fig 5 was justified by folding cytokines into the in vitro figure; the fold never happened. Either add the panel or cut the Results item. §3.0.
- (PI) **Disclosure of the failed batches** — whether Batch 2 and Batch 3's in vivo failures appear in Table S1 and the limitations, and in what detail. §4.4.
- (PI) **The "generalized seizure" definition** — stages 3-4 per the collaborator's own slide, stages 3-6 as this outline has carried it. Theirs governs; ask. §2.x.
- (NOT OPEN, action instead) ~~The exclusion rule~~ — it exists, prespecified and dated 2026-11-03, in the publication plan. It needs transcribing into Methods with its date, plus a statement of whether any exclusion was actually taken. §2.6.
- (PI) **Does a measured solubility value exist?** If not, the formulation pillar of the paper's claim has no data. §3.1.
- (PI) **Is the seizure conditional satisfied?** §3.6.
- (PI) **Gokul's modeling figure** — offered, no outcome recorded. Figures item 34b.
- (PI) Secondary slope method: two-point vs regression. §2.6.
- (PI) Dispersion convention for this paper's plots. §2.6.
- (PI) Vehicle composition (free CBD/vehicle). §2.1, 6-note.
- (PI) IHC injury marker — CD68 suggested, alternates Iba1 and MPO. §2.2.
- (PI) Biodistribution tissue. §2.3, Figures item 25.
- (PI) Title/framing: CB2-first, and the §4.3 lead-with-pain vs lead-with-platform choice.
- (data) **Was the AUC computed per animal or as the area of the group mean?** Read it from the Prism file. §2.6.
- (data) **Were the extra CB2 concentration points actually run?** Both outline documents report this as done; nothing confirms it. §3.0.
- (SETTLED from raw data) ~~Baseline window: 2 days or 3?~~ — **three** pre-surgery readings, at -73.5, -49.5 and -25.5 h. Both the September outline and the plan say two days; the raw V25 thresholds say three. §2.2.
- (data) **Free-CBD arm n, and whether V20 belongs in the pool.** Three documents disagree: this outline says V25 free CBD n=2 and pools V12/V20/V25, while the cohort record gives free CBD n=3 for both V12 and the new cohort and lists **no V20 at all**; the pooled slope panel was built as GD-CBD n=6, CBD n=3, vehicle n=4, again with no V20. Read it off the cohort record and the raw files, not off any summary. §2.2, §3.3.
- (data) **Does any GD-CBD in vitro data exist in retrievable form?** The repo's `data/` holds von Frey material only — no CB2 dose-response, no cytokine, no solubility, no release, no DLS/zeta/NMR files anywhere. Everything in §2.0, §3.0 and §3.1 is currently sourced from meeting records rather than from data in hand. Nobody has searched the lab's own drives for it.
- (data) **The cohort-specific von Frey ceiling** for the censoring sensitivity analysis — 447 in the 2024-2025 cohorts, 282 in the 2026 cohorts. Not one global constant. §2.6.
- (lab) **Why has the CB2 binding not been "perfect"?** Sujatha's question, assigned to Narendra in October, never recorded as answered. The November narrowing to CB2-only and to more concentration points on the existing functional curve is a practical response but not an answer. §3.1.
- (lab) **Preeti's flash-frozen brains** — a targeted 48 h microdissected inflammation readout was called "not a bad idea" and left unassigned. The outline carries no trace of the assay. Decide in or out; it is the only remaining use for that tissue.
- (data) Whether Javier's saline animals are shared across papers. Bears on §2.2's pooling and on the vehicle arm's provenance.
- (data) The tissue-collection table, which settles §2.3. §2.2.
- Resolved: ropivacaine dose (200 uL/side, 400 uL total — §2.2).
- Outstanding instruction with no home in any plan: "We could probably dump all of this data into the grant. If you can give me whatever is there or give it to Kunal... I think this will strengthen the grant."

## Housekeeping

- **Conflict-of-interest and funding wording must match the platform's other papers.** The Rett draft and GD-Ket Theranostics carry extensive Samata Therapeutics disclosures naming royalty entitlement, equity and co-founder status for RMK/SK/KSP, plus "funded in part by Samata Therapeutics through a joint research agreement with Johns Hopkins University." The published papers go wider: Kale 2026 discloses that "R.K. and S.K. are co-founders with financial interests in Ashvattha Therapeutics, Samata Therapeutics, and Avatar Precision Therapeutics LLC" — three entities, not one. Whatever GD-CBD's own situation is, the disclosure cannot be thinner than the companion papers' without looking odd. Get the current language from whoever maintains it.
- **Lock this paper's figure callouts against its captions before submission** rather than inheriting the precedent papers' habit (GD-Ket Theranostics §2.1 cites fig. 1e/f/g for size-zeta/IC50/release while its caption lettering runs e=zeta, f=size, g=NMDAR, h=release; Fig 5 has the same drift).
- **Two source files in hand are web print-outs, not documents.** `Kale_glucose-dendrimer-creatine-neuronal-delivery_2026.pdf` is a Springer paywall landing page (abstract and references only, no Methods/Results/figures). `EP4577246A1_dendrimer-antidepressant-conjugates.pdf` is a Google Patents HTML print-out in which every table is empty — heading only, zero rows, not captured as images either (Tables 1-5: GD2 physicochemical properties, per-conjugate loading, per-conjugate solubility, and the full binding panel) — and which dropped the "Example 3" heading, so body content is missing too. Both were previously cited for values they do not contain. To close them: the official EPO/Espacenet PDF of EP4577246A1 (or its US family member), and JHU access or a PMC deposit for doi 10.1007/s40883-025-00500-2 (NIH-funded under R01NS093416, so a public-access manuscript should appear).
- **Still needing a direct read at resolution:** Liyanage 2027's Fig 6b and Table S1 (spinal-cord value; characterization absent from its main text).
- **`sources/cbd_pain_r01_proposal.md` is not a faithful conversion of v17 and should stop being treated as one.** It is a lossy paraphrase of an intermediate draft and omits both of v17's load-bearing factual statements — the "5% acetonitrile (ACN)/saline" vehicle sentence (§2.1) and the "All studies include both sexes" design statement (§4.4). It is already being used in this repo as a source for background numbers, which is how an omitted vehicle sentence becomes a drafted Methods error. Either re-derive it from the v17 PDF or annotate it as unversioned paraphrase; until then cite the PDF, not the markdown. The repo also has the v17 .docx with EndNote fields if a citation list is needed.

---

Also published as a Claude Docs artifact: https://claude.ai/artifact/XEWsyztW9w3DjpdUH3wUgq

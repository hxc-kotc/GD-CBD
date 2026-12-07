# Dedup manifest — `~/Downloads/Dendrimer papers` — 2026-12-07

21 files. Deduped **before** any reading, by filename *and* md5, and cross-checked against
(a) `literature/comparator_papers/` (the four already read) and (b) the GD-nori knowledge base's
dendrimer library, which is **not** on this machine as a local folder — it is the private repo
`hxc-kotc/GD-nori-KB`, cloned here to `../gd-nori-kb` for this check. Its
`30_SOURCES/papers/{glucose_dendrimer_background,dendrimer_conjugate_solubility,hydroxyl_platform_background}`
hold 20 dendrimer papers, each with a `_DIGEST.md` alongside.

Content hashes and page/text comparisons are recorded so this does not have to be redone.

**Scope note:** this folder is not purely dendrimer literature. 11 of the 21 files are this
project's own documents (grant versions, the manuscript draft, the Sept outline, a review
summary statement) rather than external papers. They are classified below too, because several
duplicate material already in `sources/`.

---

## KEEP — 7 documents, none previously read

| File | Why keep |
|---|---|
| `GD-Ket_Theranostics_SE_manuscript.pdf` | **Distinct study, not in the KB and not a GD-Ket duplicate.** Vyas & Liyanage et al., "Cell-targeted Dendrimer-Norketamine Nanomedicine for Neuroprotection in Experimental Status Epilepticus" (Theranostics). Same lab, SE model, dendrimer-norketamine. Nearest precedent for the epilepsy half of this paper. |
| `GD-Ket_NanoToday_supplement.pdf` | Supplementary information for the published Liyanage 2027 Nano Today paper. The KB holds the main text (digested) but **not** this supplement, which is where the platform's characterization tables live. |
| `Rett_perspective_draft_2026-03-30.docx` | Unpublished lab draft: glucose *vs.* hydroxyl dendrimer-ketamine in Rett. Argues dendrimer chemistry dictates cell targeting and mechanism — potentially in tension with the "vehicle only" house convention this paper relies on. Also carries live author/reviewer comments (`word/comments.xml`). Distinct from the KB's `Vyas_hydroxyl-D-TTM020-Rett-mice_2026.pdf`. |
| `Merkin_PNNR_Seed_Grant_Outline_Pain_KP_2026-07-14.docx` | Lab seed-grant outline on dendrimer targeting to injured peripheral nerve and **DRG**. Bears directly on the biodistribution subsection and on the standing "no published DRG biodistribution for glucose dendrimers" finding. Not in `sources/`. |
| `NIH_Summary_Statement_1R01AT013922-01_NCCIH_CBD_dendrimer_2026-05-13.pdf` | Study-section critique of *this* research program. Best available preview of what reviewers will attack in the manuscript. Not in `sources/`. |
| `Pain_R01_v17_CBD_pain_R01_ResearchStrategy_2026-10-15.pdf` | Current (Oct 2026) grant version. `sources/cbd_pain_r01_proposal.md` is a markdown conversion of *an* R01 whose version is unrecorded — reconciling the two is a live task, not a formality, since the markdown is already being used as a source for background numbers. |
| `Pain R01_v17 (1).docx` | Same v17, full Word version *with* EndNote reference fields the research-strategy PDF lacks. Keep for citations only; do not read as a second copy of the text. |

---

## DUPLICATE-OF — 9 files

| File | Duplicate of | Evidence |
|---|---|---|
| `Rett perspective_draft 3 30 2026.docx` | `Rett_perspective_draft_2026-03-30.docx` | Byte-identical, md5 `a0c3834a…`. Same file, two names. |
| `Sharma_GD2-hyperexcitable-neurons_2024.pdf` | `literature/comparator_papers/Sharma_2024_GD2-VPA-seizure-pilocarpine_BTM.pdf` — **already read** | See correction below. Also byte-identical (md5 `3d5fc473…`) to the KB's `glucose_dendrimer_background/Sharma_GD2-hyperexcitable-neurons_2024.pdf`, which has a digest. |
| `Almodiel_dendrimer-tesaglitazar-obesity-atherosclerosis_2025.pdf` | KB `glucose_dendrimer_background/` copy — **has a digest** | Byte-identical, md5 `c2ffd1ab…` |
| `Kale_glucose-dendrimer-creatine-neuronal-delivery_2026.pdf` | KB copy — **has a digest** | Byte-identical, md5 `c152d385…` |
| `Liyanage_GD-ketamine-neuromodulation_2027.pdf` | KB copy — **has a digest** | Byte-identical, md5 `6150022…` |
| `Shi_glucose-dendrimer-NAC-intracerebral-hemorrhage_2025.pdf` | KB copy — **has a digest** | Byte-identical, md5 `8b92e0e7…` |
| `2026-09_GD-nori_grant_aims_excerpt.md` | KB `30_SOURCES/internal/grant_materials/` copy — **has a digest** | Byte-identical, md5 `3910a5f7…`. GD-nori project material; out of scope here. |
| `GD-CBD_Paper_Draft_06-11-2026_manuscript.docx` | `sources/GD-CBD Paper Draft_06-11-2026.docx.md` | Same document, already converted into the repo. |
| `GD-CBD_Pain_Paper_Outline_b_manuscript_outline.docx` | `sources/GD-CBD Pain Paper Outline_SS_23Sept (1)_b.docx.md` | The Sept 23 outline — already the reconciliation base. |
| `Preclinical_development_plan_pain_GD-Ket_and_GD-CBD_2026-06-08.docx` | `sources/Preclinical development plan for pain_GD-Ket and GD-CBD.docx.md` | Same document, already in the repo. |

`GD-Ket Manuscript_15th Anniversary Special Issue of Theranostics.docx` is the Word version of
the kept `GD-Ket_Theranostics_SE_manuscript.pdf` — same title, same author list, same equal-contribution
footnote. No tracked changes (`w:ins`/`w:del` counts both zero) and no comments part, so it carries
nothing the PDF lacks. Read the PDF.

---

## SUPERSEDED-BY — 3 files

| File | Superseded by | Reason |
|---|---|---|
| `GD-Ket_NanoToday_manuscript.pdf` | `Liyanage_GD-ketamine-neuromodulation_2027.pdf` (KB, digested) | Pre-publication manuscript version of the same study. The KB copy is the typeset published article: *Nano Today* 72 (2027) 103193, doi 10.1016/j.nantod.2026.103193, received 11 Mar 2026 / accepted 14 Sep 2026. Affiliations differ (the published version adds a 10th, Physiology/Pharmacology & Therapeutics), confirming it is the later version. |
| `Manuscript_GD-Ket_Nano Today.docx` | same | Word version of that same superseded manuscript. No tracked changes, no comments. |
| `Pain_R01_v10_no_references_2026-03-13.pdf` | `Pain_R01_v17_…_2026-10-15.pdf` | v10 (March) → v17 (October), seven revisions apart. Retained only as a dating reference for the version-reconciliation task above. |

---

## Correction to the handoff, §4 — 2026-12-07

The handoff records the two Sharma 2024 files as "the same study but a **different file** (different
md5 — likely preprint vs published)" and tells the next session to "expect more of this pattern."

**The preprint-vs-published inference is wrong, and the pattern it predicts does not exist here.**
Verified directly: both files are the *same published Wiley article* (`btm2.10655`, vol. 2024 issue 5),
both 18 pages, and `pdftotext` output is **byte-identical at 76,612 characters except for the Wiley
download stamp** — `Downloaded … on [23/09/2026]` in the Downloads copy vs `[14/10/2026]` in the
comparator copy. The md5 differs only because Wiley embeds the download date in each PDF it serves.

Consequences:
- The Downloads copy is a plain duplicate of an already-read paper. Nothing to re-read, and no
  preprint-vs-published reconciliation to do.
- Treat an md5 mismatch between two publisher-downloaded PDFs as *unexplained*, not as evidence of
  different versions. The cheap check is a `pdftotext` diff, which also catches the opposite error —
  two genuinely different versions that happen to be the same size.
- Of the 21 files here, the only real version-supersession is the GD-Ket Nano Today manuscript→published
  pair and the R01 v10→v17 pair, both identifiable from their filenames and confirmed from content.

---

## What this means for reading effort

- 5 of the 10 external-paper files were already read or already digested elsewhere; 2 more are
  superseded versions of one of those. Net new external literature: **2 PDFs** (Theranostics SE
  manuscript, Nano Today supplement) plus **1 lab draft** (Rett perspective).
- The KB's 20 dendrimer digests were written for the noribogaine project and have **never** been
  mined for this manuscript. Four of them cover the four comparators already read; the other ~16 are
  unmined and cheap to read as digests rather than PDFs.
- The remaining 4 keeps are this project's own documents, and the R01 version question is a real
  open item, not bookkeeping.

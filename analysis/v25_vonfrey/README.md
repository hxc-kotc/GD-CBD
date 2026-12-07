# V25 von Frey threshold computation — 2026-12-01

Why this folder exists: the V25 workbook's own analysis pipeline silently dropped three of the nine animals, and the thresholds for those three existed nowhere until they were computed here. This is the durable record of that.

## The problem found

`V25_Nov_2026_GD-CBD_3_mg.kg.xlsx` (user-supplied, not in this repo) carries all nine animals' raw up-down data in its `Record` tab, and A7/A8/A9's cleanly exported rows in `Med Exp` / `Lat Exp`. But its `Calc Imp` tab — where the 50% thresholds are actually computed — contains **zero rows for A7, A8, A9**. Everything downstream (`Cleaned`, `Stats`) therefore ran on 6 of 9 animals.

That is not a data-collection gap. It is a dragged-formula/range bug in the workbook: A7-A9 have complete raw data at every timepoint, same density as A1-A6.

Dropped animals by arm (per the workbook's own `Dosing` tab randomization): **A7 and A9 are GD-CBD** (half that arm), **A8 is vehicle** (a third of that arm).

## How the thresholds were computed

Not by reimplementing Dixon's formula from memory — that was tried and abandoned as unreliable. Instead, the lab's own calculator was driven directly:

- Tool: `https://bioapps.shinyapps.io/von_frey_app/` (the URL hyperlinked in the workbook's own `Calc Imp` tab A1). It cites Christensen et al. 2020, *Eur J Pain* 24(4):783-790, doi 10.1002/ejp.1528. The paper's methods are paywalled and DTU's repository copy returns 403, so the exact formula could not be read — hence driving the app rather than reimplementing it.
- Settings determined by **calibration, not assumption**: the app offers three delta variants (Exact / Flexible / Constant) plus Force-vs-Handle-number input and a filament-series choice. All of A1-A6's 95 existing pattern/filament pairs were run through every delta setting and compared against the workbook's own already-computed thresholds.
- **Result: "Exact" delta, Handle number input, Semmes Weinstein monofilament series reproduced all 95 known values with zero mismatches.** Constant and Flexible both diverged. A7-A9 were then run under those same calibrated settings.

## One data-entry correction

`A9 (120.5) M` carried the pattern `ooooo0oxxoox` — a digit `0` where a letter `o` belongs, in both the raw `Record` tab and the exported sheets. That single malformed row caused the whole CSV batch to fail in the app. The user confirmed it is a typo for `o`; with `oooooooxxoox` the threshold computes to **80.73**. The typo is still present in the source workbook and should be fixed there.

## Files

- `v25_per_animal_thresholds.json` — per-animal, per-timepoint thresholds for all nine animals. A1-A6 taken from the workbook's own `Cleaned`/Average block; A7-A9 computed here (medial and lateral averaged, matching the workbook's own convention). Hours are relative to surgery; negative = pre-surgery baseline readings.
- `calculator_runs/` — the full audit trail: input CSVs, the app's returned results under all three delta settings, the ground-truth comparison set, and the Playwright scripts used to drive the app.
- `plots/` — exploratory figures only, generated after behavioral testing closed. See the caveat below.

## Caveats that matter

- **The plots are exploratory, not the prespecified analysis.** They are group means ± SEM of % baseline. The frozen primary endpoint is per-animal AUC 24-168h with an exact one-sided rank-based test, pooled with cohort as a stratum. **That analysis has not been run.** Do not let these figures stand in for it.
- Ceiling values (`>281.84`) are treated as the numeric ceiling when averaging, which matches how the workbook's own `Cleaned` tab already handles them (it shows `282`).
- `v25_trimmed_vs_full.png` drops two readings (A3 at 2h, A4 at 46.5h) that have documented behavioral confounds in the `Record` tab's own notes ("pooped", "so many turns"). That was a sensitivity check run out of curiosity, **not** an adopted exclusion — and with vehicle at n=3, dropping one animal from a timepoint leaves that mean resting on two animals. Any real exclusion rule has to be written down before looking at what it does to the result.
- Raw-gram plots are not comparable across cohorts: V13's baselines run much lower than V12's or V25's, so raw comparisons mix baseline differences into any apparent drug effect. Percent-of-baseline is the like-for-like view.

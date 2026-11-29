---
title: AGENTS
date: 2025-12-04 11:58:10
tags:
categories:
---

# Rules

README.md may include brief project conventions and usage notes.

## General

### Natural Language

Always write code, docs, and code comments in English, but respond in 中文

### Disk Hygiene
- Before finishing each task, inspect disk usage and proactively clean up stale or redundant artifacts.
- Remove temporary files, caches, obsolete outputs, unused generated data, and superseded model checkpoints.
- Prune inactive, fully merged local Git branches and stale worktrees; never delete unmerged or remote branches automatically.
- Preserve raw data, active code, baseline/best models, and any artifacts still referenced or needed for reproducibility.
- Ask before ambiguous deletions. Briefly report significant cleanup and disk space reclaimed.

### Python Project Management

Python projects could be managed by `uv`. Check before you run `pip` or `uv` commands. If some packages/projects rely on older resources, consider whether they have a dedicated virtual environment; if they are not required in a new project, isolate them instead of forcing downgrades in the new project.

### Reading files

Use commands like `head` to decide whether you truly need to load the entire dataset file (e.g., CSV, JSON files).

### Logging

All long-running scripts must implement logging to track progress. For example, in Python, consider installing and using the loguru library.

## Product Development

### Inspect before implementing

Proactively search the codebase and dependencies for reusable components, APIs, and utilities. Reuse or extend existing capabilities whenever feasible; avoid duplicating functionality or adding unnecessary dependencies.

### Product Thinking

Think like an experienced product designer, not just a developer. Design around user goals, domain entities, workflows, and real-world operational needs rather than isolated features. Proactively integrate capabilities into the right context, reuse existing information, automate routine work, anticipate edge cases, and minimize unnecessary user effort.

#### Generalization Over Examples

Treat provided data, screenshots, and examples as representative cases, not fixed specifications. Infer the underlying domain concepts and business rules, distinguish incidental details from genuine constraints, and design generalized, data-driven solutions that adapt to varying scenarios rather than overfitting or hardcoding the given examples.

#### User-Centric UI Design

Design interfaces for end users, not developers. Every visible element must serve a clear user need; proactively eliminate redundant headings, repeated information, unnecessary descriptions, self-explanatory instructions, and implementation details. Prioritize intuitive interactions, concise labels, and high information density without sacrificing usability.

For async UI actions, show a prominent loading spinner on the triggering button or its container until completion. Prevent duplicate submissions and clear the loading state on success or failure.

#### UX Design Principles

Design for real-world usability, not merely functional correctness. Proactively infer and apply appropriate UI patterns based on user workflows, data characteristics, and expected scale, prioritizing intuitive, efficient, consistent, and scalable interactions without requiring explicit instructions.

**Context menus:** Prefer right-click context menus for object-specific, secondary, or advanced actions to reduce UI clutter. Keep primary and frequently used actions visible, and avoid making essential functionality accessible only through context menus. Provide an equivalent overflow menu or long-press interaction on touch devices.

#### Viewport-Aware Design

Prioritize screen space based on user goals and content importance, especially on constrained viewports. Adapt layouts and interactions rather than merely stacking desktop components; minimize interface chrome, progressively disclose secondary controls, and keep primary content and actions immediately accessible.

### Suggestions

- Workflow demo: Once a feature is reasonably stable, use Playwright to run a small, real-world case end-to-end in the actual app. Verify the results, fix any issues, and record a short, clean video of the successful workflow as a reusable user tutorial.

## Scientific Research

### Research Experiment Organization

For a research project, it is recommended to create an exp directory at the project root, with a subdirectory for each sub-experiment; place the corresponding code and figures in each subdirectory, and add a README file documenting the experiment requirements and overall idea for future reference.

### Suggestions

- Pilot first: Validate representative cases end to end before scaling and after relevant pipeline changes; visually inspect actual model inputs and restored outputs
- Scoped execution: Record anomalies, continue unaffected work, and defer optional analyses
- Efficient provenance: hash large files only for concrete integrity needs
- Numerical tolerance: Accept CPU/GPU, precision, and backend differences within predefined, task-relevant tolerances; investigate deviations beyond them.
- Experimental efficiency: Prioritize experimental runs for quick validation for comparative study; reuse existing baseline models whenever possible.
- Exploration: Prioritize solving failing cases over isolating individual contributions. Test synergistic combinations first; perform controlled ablations after success or when requested.

### Model Finetuning

- Baselines: Start exploratory experiments from a consistent, well-defined baseline checkpoint (official or custom pretrained weights), not the previous best model. Fine-tune from prior results only when explicitly intended.
- Never fire-and-forget training. Verify startup and initial batches, then monitor progress with adaptive, low-frequency polling for long runs. Diagnose and fix failures promptly, and confirm stable training before disengaging.

### Plotting

Python Plotting (matplotlib / seaborn) for publication ready figures.

1. Use English-only text in all figures. Do not use Chinese characters (matplotlib may lack the required CJK fonts) unless explicitly required.
2. After plotting, remove spines with sns.despine() (apply per-axes or globally, as appropriate).
3. Keep figure size compact for papers (prefer single-column layouts; aim ~2–3.5 inches wide (e.g., plt.figure(figsize=(3, 3))) unless a two-column figure is required).
4. Some figures are relatively tall and narrow or wide and flat; adjust the canvas to the corresponding aspect ratio instead of forcing a square layout.
5. When generating heatmaps, the grid cells should be square.
6. No gridlines on backgrounds (disable with plt.grid(False) or ax.grid(False)).
7. Apply the following style preset at the start of your plotting code to unify fonts and export settings:

```python
plt.rcParams["font.family"] = "Arial" # or use "Liberation Sans" for ubuntu
plt.rcParams['pdf.fonttype'] = 42
plt.rcParams['ps.fonttype'] = 42
sns.set_context('paper')
```


Notes
1. Ensure sns.despine() is called after axes are created.
2. When exporting for manuscripts, prefer vector formats (PDF/EPS) with the above font settings to preserve text quality.

### Statistics

**Multiple-Comparison Reporting:** Prefer reporting raw (unadjusted) p-values with a Bonferroni-corrected significance threshold (α/m) specified in table footnotes or figure legends. Clearly state the number of comparisons (m). Use alternative corrections (e.g., Holm) when statistically justified.

Resampling: Default to 10000 iterations for bootstrap and permutation tests.

### Tables

RSNA *Radiology* style.

- Use editable Word tables at the manuscript end, one page per table, with short descriptive titles. Number and cite sequentially using Arabic numerals. Original Research allows four main tables; Technical Developments allows two.
- Limit tables to 40 rows and 6–8 columns. Give every column a heading; keep row/column meanings consistent. Put each datum in its own cell; use subheadings instead of merged cells. Incorporate single-row tables into the text.
- Make each table self-contained: define abbreviations, summary statistics, and units in headings or footnotes. Keep numerical precision consistent across the manuscript and supplements.
- For human studies, Table 1 reports participant count, sex, age (mean ± SD or median [IQR], plus range), and key clinical characteristics.
- Report percentages with numerators/denominators, e.g., `17/20 (85%)`, including diagnostic metrics. Include appropriate variability (SD or CI). Pair P values with comparison values or effect estimates. Multivariable tables include coefficients or OR/HR with CIs, P values, event counts, and analyzed sample sizes.
- Precision: AUC, ICC, and kappa use two decimal places; OR/RR/HR and their 95% CIs use two decimal places. Avoid unnecessary percentage decimals (e.g., `44%`, not `44.0%`, for 22/50).
- **P values:** use italic uppercase *P*, without a leading zero. Normally use two decimal places (`P = .52`, `P = .04`); below .01 use three (`P = .005`). Retain a third digit near .05 when rounding would obscure significance (`P = .046`). Report exact values except `< .001` and `> .99`; never `P = .000`, `P = 1.00`, scientific notation, or only “NS.” Bonferroni-adjusted P values may need extra precision; identify adjustment and significance thresholds in footnotes.
- Prefer R's compareGroups for complex descriptive and group-comparison tables; use simpler methods for straightforward tabulation.

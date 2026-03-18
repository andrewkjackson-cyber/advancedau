export interface Article {
  slug: string;
  title: string;
  category: "Compound" | "Guide" | "Science";
  date: string;
  excerpt: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "what-is-retatrutide",
    title: "What is Retatrutide?",
    category: "Compound",
    date: "2026-03-10",
    excerpt:
      "An overview of Retatrutide, a novel triple-agonist peptide targeting GIP, GLP-1, and glucagon receptors for metabolic research.",
    content: `## Overview

Retatrutide (LY3437943) is a novel investigational triple-agonist peptide that simultaneously targets three key metabolic receptors: glucose-dependent insulinotropic polypeptide (GIP), glucagon-like peptide-1 (GLP-1), and glucagon receptors.

## Mechanism of Action

Unlike single or dual-agonist compounds, Retatrutide's triple-receptor activity allows researchers to study the synergistic effects of activating all three pathways simultaneously. The GIP and GLP-1 receptor activation promotes insulin secretion and satiety signalling, while glucagon receptor agonism contributes to increased energy expenditure and hepatic lipid metabolism.

## Research Applications

Preclinical and clinical studies have explored Retatrutide's effects on:

- **Metabolic regulation** – glucose homeostasis and insulin sensitivity
- **Body composition** – changes in adipose tissue distribution
- **Hepatic lipid content** – potential effects on liver fat reduction
- **Energy expenditure** – thermogenic pathways via glucagon signalling

## Molecular Profile

| Property | Detail |
|---|---|
| Sequence length | 39 amino acids |
| Receptor targets | GIP, GLP-1, Glucagon |
| Administration | Subcutaneous (research) |
| Molecular class | Synthetic peptide |

## References

1. Coskun T, et al. "LY3437943, a novel triple GIP/GLP-1/glucagon receptor agonist." *Cell Metabolism*, 2022.
2. Jastreboff AM, et al. "Triple–hormone-receptor agonist retatrutide for obesity." *NEJM*, 2023.`,
  },
  {
    slug: "what-is-tirzepatide",
    title: "What is Tirzepatide?",
    category: "Compound",
    date: "2026-02-20",
    excerpt:
      "A deep dive into Tirzepatide, a dual GIP/GLP-1 receptor agonist being studied for its effects on glucose metabolism.",
    content: `## Overview

Tirzepatide is a synthetic dual-agonist peptide that targets both glucose-dependent insulinotropic polypeptide (GIP) and glucagon-like peptide-1 (GLP-1) receptors. It represents a significant advancement in peptide research for metabolic studies.

## Mechanism of Action

Tirzepatide integrates the activity of two incretin hormones into a single molecule. By activating both GIP and GLP-1 receptors, it enhances insulin secretion in a glucose-dependent manner while simultaneously reducing glucagon release and slowing gastric emptying.

## Research Applications

Key areas of investigation include:

- **Glycaemic control** – effects on blood glucose regulation
- **Insulin sensitivity** – improvements in peripheral insulin action
- **Body composition** – redistribution of adipose tissue
- **Cardiovascular markers** – effects on lipid profiles and blood pressure

## Molecular Profile

| Property | Detail |
|---|---|
| Sequence length | 39 amino acids |
| Receptor targets | GIP, GLP-1 |
| Half-life | ~5 days |
| Molecular class | Synthetic peptide |

## References

1. Frías JP, et al. "Tirzepatide versus semaglutide once weekly in patients with type 2 diabetes." *NEJM*, 2021.
2. Jastreboff AM, et al. "Tirzepatide once weekly for the treatment of obesity." *NEJM*, 2022.`,
  },
  {
    slug: "peptide-storage-guide",
    title: "Peptide Storage Guide",
    category: "Guide",
    date: "2026-02-05",
    excerpt:
      "Best practices for storing lyophilised and reconstituted peptides to maintain potency and stability.",
    content: `## Why Proper Storage Matters

Peptides are sensitive molecules that can degrade through hydrolysis, oxidation, and microbial contamination. Proper storage is essential to maintain compound integrity for reliable research outcomes.

## Lyophilised (Freeze-Dried) Peptides

Lyophilised peptides are the most stable form and should be stored as follows:

- **Short-term (< 1 month):** Room temperature in a dry, dark location
- **Medium-term (1–6 months):** Refrigerate at 2–8°C
- **Long-term (> 6 months):** Store at −20°C or below

Always keep vials sealed and away from moisture. Allow vials to reach room temperature before opening to prevent condensation.

## Reconstituted Peptides

Once reconstituted with bacteriostatic water:

- Store at **2–8°C** (refrigerator)
- Use within **21–28 days** for optimal stability
- Never refreeze reconstituted solutions
- Use sterile technique when withdrawing from vials

## General Best Practices

1. **Avoid repeated freeze-thaw cycles** – aliquot into single-use portions if possible
2. **Protect from light** – UV radiation accelerates degradation
3. **Use appropriate solvents** – bacteriostatic water (0.9% benzyl alcohol) is recommended
4. **Label everything** – include reconstitution date, concentration, and storage temperature

## Storage Quick Reference

| Form | Temperature | Duration |
|---|---|---|
| Lyophilised | −20°C | 12+ months |
| Lyophilised | 2–8°C | 6 months |
| Reconstituted | 2–8°C | 21–28 days |`,
  },
  {
    slug: "understanding-hplc-testing",
    title: "Understanding HPLC Testing",
    category: "Science",
    date: "2026-01-15",
    excerpt:
      "How HPLC works and why it's the gold standard for verifying peptide purity in research applications.",
    content: `## What is HPLC?

High-Performance Liquid Chromatography (HPLC) is an analytical technique used to separate, identify, and quantify components in a mixture. It is the gold standard for assessing peptide purity in research settings.

## How It Works

HPLC operates by passing a liquid sample through a column packed with solid adsorbent material under high pressure. Different molecules interact with the column material at different rates, causing them to elute (exit) at different times.

### Key Components

- **Mobile phase** – the solvent carrying the sample through the column
- **Stationary phase** – the column packing material (typically C18 for peptides)
- **Detector** – usually UV absorbance at 214 nm or 280 nm
- **Data system** – records chromatograms for analysis

## Reading an HPLC Chromatogram

The resulting chromatogram shows peaks corresponding to each component:

- **Main peak** – represents the target peptide
- **Peak area** – proportional to the quantity of that component
- **Purity calculation** – (target peak area ÷ total peak area) × 100

A purity of ≥99% indicates that at least 99% of the sample is the intended compound.

## Why It Matters for Research

- **Reproducibility** – ensures consistent results across experiments
- **Contamination detection** – identifies synthesis by-products or degradation
- **Quality verification** – confirms the compound matches specifications

## Complementary Methods

| Method | Purpose |
|---|---|
| Mass Spectrometry (MS) | Confirms molecular weight / identity |
| HPLC | Quantifies purity |
| Endotoxin testing | Ensures absence of bacterial contamination |`,
  },
  {
    slug: "what-is-bpc-157",
    title: "What is BPC-157?",
    category: "Compound",
    date: "2025-12-20",
    excerpt:
      "An introduction to BPC-157, a synthetic pentadecapeptide derived from human gastric juice proteins, studied for tissue repair mechanisms.",
    content: `## Overview

BPC-157 (Body Protection Compound-157) is a synthetic pentadecapeptide consisting of 15 amino acids. It is derived from a partial sequence of a protective protein found in human gastric juice.

## Mechanism of Action

BPC-157 has been observed in preclinical studies to interact with several biological pathways:

- **Nitric oxide (NO) system** – modulation of NO synthase activity
- **Growth factor expression** – upregulation of growth hormone receptors and VEGF
- **FAK-paxillin pathway** – involvement in cellular migration and adhesion
- **Dopaminergic system** – interaction with dopamine receptors

## Research Applications

Preclinical research has investigated BPC-157 in the context of:

- **Soft tissue repair** – tendon, ligament, and muscle studies
- **Gastrointestinal models** – mucosal protection and ulcer models
- **Neuroprotection** – dopaminergic and serotonergic pathway studies
- **Vascular function** – angiogenesis and blood vessel formation

## Molecular Profile

| Property | Detail |
|---|---|
| Sequence | GEPPPGKPADDAGLV |
| Length | 15 amino acids |
| Molecular weight | ~1419 Da |
| Stability | Stable in gastric juice |

## References

1. Sikiric P, et al. "Brain-gut Axis and Pentadecapeptide BPC 157." *Current Neuropharmacology*, 2016.
2. Seiwerth S, et al. "BPC 157 and Standard Angiogenic Growth Factors." *Life Sciences*, 2018.`,
  },
  {
    slug: "reconstitution-guide",
    title: "How to Reconstitute Peptides",
    category: "Guide",
    date: "2025-11-10",
    excerpt:
      "A step-by-step guide to safely reconstituting lyophilised peptides with bacteriostatic water for research use.",
    content: `## Before You Begin

Ensure you have the following:

- Lyophilised peptide vial
- Bacteriostatic water (BAC water)
- Sterile insulin syringes
- Alcohol swabs
- Clean workspace

## Step-by-Step Process

### 1. Prepare Your Workspace
Clean your work surface and wash hands thoroughly. This minimises contamination risk.

### 2. Clean the Vial Stoppers
Wipe the rubber stoppers of both the peptide vial and BAC water vial with alcohol swabs. Allow to air dry.

### 3. Withdraw BAC Water
Using a sterile syringe, withdraw the desired volume of bacteriostatic water. Common volumes are 1 mL or 2 mL depending on desired concentration.

### 4. Add Water to Peptide Vial
Insert the needle into the peptide vial and **slowly** allow the water to trickle down the inside wall of the vial. Do **not** inject directly onto the lyophilised powder, as this can damage the peptide.

### 5. Allow to Dissolve
Gently swirl the vial in a circular motion. Do not shake vigorously. Most peptides dissolve within 1–2 minutes. Some may take up to 10 minutes.

### 6. Verify Dissolution
The solution should be clear and free of visible particles. If particles remain, allow more time or gently swirl again.

## Calculating Concentration

Use this formula:

**Concentration (mg/mL) = Peptide amount (mg) ÷ Water volume (mL)**

Example: 10 mg peptide + 2 mL BAC water = 5 mg/mL

## Storage After Reconstitution

- Refrigerate at 2–8°C immediately
- Use within 21–28 days
- Never refreeze
- Record the reconstitution date on the vial`,
  },
];

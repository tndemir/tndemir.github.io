---
title: "Harmonic Spheres with Spherical Harmonics — Multi-Objective Optimization of a Passive Subwoofer"
slug: harmonic-spheres
detailTitle: Harmonic Spheres
detailSubtitle: Multi-Objective Optimization of a Passive Subwoofer
category: research
filterTopics: ["Computational Design","Material Systems"]
year: 2026
institution: "University of Stuttgart · ICD/CA"
featured: true
order: 3
keywords:
  - "Computational Design"
  - "Machine Learning"
  - "Multi-Objective Optimization"
  - "Surrogate Modelling"
  - "Feature Selection"
  - "Acoustic Design"
  - "Spherical Harmonics"
tools:
  - "Rhino/Grasshopper"
  - "Python"
  - "Ovenbird"
  - "Spherical Harmonics"
  - "Latin Hypercube Sampling"
  - "Scikit-learn"
  - "PCA"
  - "PLS"
  - "LASSO"
  - "Elastic Net"
  - "XGBoost"
  - "MLP"
  - "CMA-ES"
  - "Bayesian Optimization"
  - "RBFOpt"
  - "RBFMOPT"
  - "NSGA-II"
  - "NSPSO"
cover:
  file: cover.webp
  alt: Optimized spherical harmonic geometry in blue, red and yellow
description: "A machine learning-assisted computational design framework exploring high-dimensional spherical harmonic geometries through supervised feature selection, surrogate modelling and multi-objective optimization for acoustic performance and additive manufacturability."
contribution: "Development of computational performance evaluation and optimization workflows, including objective formulation, single- and multi-objective optimization, algorithm benchmarking, convergence and robustness analysis, Pareto front evaluation and performance-driven final design selection."
collaborators:
  - "Janna Fahmy"
  - "Orion Strayer"
credits:
  - "Project team — Janna Fahmy, Tuğçe Naz Demir and Orion Strayer."
  - "Research inspiration and reference materials: Philip Beesley and Living Architecture Systems Group (LASG)."
media:
  - items:
      - type: image
        file: opening.webp
        alt: Harmonic Spheres with Spherical Harmonics, with a render of the optimized geometry
  - items:
      - type: image
        file: final-ai-render.webp
        alt: AI-assisted concept visualisation of a proposed ribbed subwoofer enclosure
        caption: AI-assisted concept visualisation
  - findings:
      - label: Feature selection
        value: "960 → 18"
        description: Geometric design variables
        scale: 960
        bars:
          - { label: Initial, value: 960, display: "960" }
          - { label: Selected, value: 18, display: "18" }
      - label: Refined dataset
        value: "6,000"
        description: Sampled geometries in the reduced design space
      - label: Surrogate performance
        value: "R² = 0.80"
        description: Driver fitting prediction with an MLP surrogate
        scale: 1
        bars:
          - { label: Coefficient of determination, value: 0.80, display: "0.80 / 1" }
      - label: Acoustic entropy
        value: "+24%"
        description: Compared with the reference sphere
        scale: 1
        bars:
          - { label: Reference sphere, value: 0.45, display: "0.45" }
          - { label: Optimized geometry, value: 0.56, display: "0.56" }
    source: "Source: CompEx Final Report, pp. 9, 16 and 21."
  - items:
      - type: image
        file: context-3.webp
        alt: "Spherical harmonic basis and geometric representation"
        caption: "Spherical harmonic basis and geometric representation"
  - items:
      - type: image
        file: parametric-model-setup.webp
        alt: "Parametric model with 960 spherical harmonic coefficients"
        caption: "Parametric design space exploration"
  - items:
      - type: image
        file: worklow-2.webp
        alt: "Simulation, sampling and evaluation workflow"
        caption: "Simulation, sampling and evaluation workflow"
  - slideshow: true
    slideshowTitle: "Feature selection: 960 to 18 variables"
    items:
      - type: image
        file: chapter-2-9.webp
        alt: "Comparison of the 960-variable and 18-variable representations"
        caption: "Comparison of the 960-variable and 18-variable representations"
      - type: image
        file: chapter-2-4.webp
        alt: "Coefficient selection using Elastic Net and LASSO"
        caption: "Coefficient selection using Elastic Net and LASSO"
  - items:
      - type: image
        file: chapter-3-5.webp
        alt: "Distributions of the simulated objectives"
        caption: "Distributions of the simulated objectives"
  - slideshow: true
    slideshowTitle: "Surrogate modelling — driver fitting"
    items:
      - type: image
        file: chapter-4-8.webp
        alt: "Driver intersection length model comparison"
        caption: "Driver intersection length model comparison"
      - type: image
        file: chapter-4-10.webp
        alt: "Driver intersection length prediction performance"
        caption: "Driver intersection length prediction performance"
  - items:
      - type: image
        file: chapter-5-2.webp
        alt: "Comparison of single-objective convergence and robustness for the entropy score"
        caption: "Single-objective optimization and convergence"
  - items:
      - type: image
        file: chapter-5-3.webp
        alt: "Hypervolume convergence and variation across multi-objective optimizers"
        caption: "Multi-objective optimization and hypervolume analysis"
  - items:
      - type: image
        file: chapter-5-5.webp
        alt: "Pareto trade-off between print path length and acoustic entropy"
        caption: "Pareto trade-off between print path length and acoustic entropy"
  - items:
      - type: image
        file: chapter-6-2.webp
        alt: "Three candidate geometries and their performance criteria"
        caption: "Final design candidates"
  - items:
      - type: image
        file: chapter-6-3.webp
        alt: "Reference and optimized geometry compared across the three objectives"
        caption: "Reference and optimized geometry compared across the three objectives"
---

## Course

Computational Explorations in Architecture (CompEx)

## Supervisors

Prof. Thomas Wortmann, Ph.D.  
Max Zorn  
Luisa Claus

## Project objective

To investigate machine learning-assisted exploration of high-dimensional geometric design spaces through spherical harmonic representations, optimizing a passive subwoofer enclosure for acoustic performance, additive manufacturability and driver compatibility.

## Methodology

An initial parametric design space of 960 spherical harmonic coefficients was explored through Latin Hypercube Sampling. Supervised feature selection using LASSO and Elastic Net reduced the representation to 18 variables, followed by resampling with 6,000 design candidates. Multiple surrogate models and single- and multi-objective optimization algorithms were evaluated to identify performance trade-offs between acoustic entropy, printing path length and driver fitting.

## Results

Feature selection reduced the design space from 960 to 18 dimensions, while an MLP surrogate achieved an R² of 0.80 for driver fitting prediction. RBFMOPT demonstrated the strongest multi-objective optimization performance among the tested algorithms. Compared with the reference sphere, the selected geometry improved acoustic entropy by approximately 24% and reduced driver intersection length from 187 mm to 184 mm, at the expense of an approximately threefold increase in printing path length.

The results are computationally evaluated. Physical fabrication and experimental acoustic validation remain future developments.

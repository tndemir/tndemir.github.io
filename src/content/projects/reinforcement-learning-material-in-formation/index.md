---
title: "Training an RL Agent to Predict Material In-Formation"
slug: "reinforcement-learning-material-in-formation"
category: "research"
filterTopics: ["Material Systems","Computational Design"]
year: 2026
institution: "University of Stuttgart"
featured: false
order: 52
description: "A simulation study testing whether a learned policy can adjust an agent-based timber model to improve predictions of moisture-driven curvature."
collaborators: ["Ali Mzannar","Yuxing Liu"]
keywords: ["Reinforcement Learning","PPO","Agent-Based Modelling","Hygromorphic Timber","Curvature Prediction"]
cover: {"file":"simulation-cover.webp","alt":"Perspective and front views of a curved timber bilayer in the project simulation"}
media:
  - items:
      - type: image
        file: cover.webp
        alt: "AI-generated concept image of a self-shaping timber bilayer"
        caption: "AI-generated concept image of a self-shaping timber bilayer"
  - items:
      - type: image
        file: slide-12.webp
        alt: "PPO training strategy and feedback loop"
        caption: "PPO training strategy and feedback loop"
  - items:
      - type: image
        file: slide-13.webp
        alt: "Diffusion-only and multi-parameter training strategies"
        caption: "Diffusion-only and multi-parameter training strategies"
  - items:
      - type: image
        file: slide-16.webp
        alt: "Diffusion-only results for European beech"
        caption: "Diffusion-only results for European beech"
  - items:
      - type: image
        file: slide-23.webp
        alt: "Multi-parameter results for European beech"
        caption: "Multi-parameter results for European beech"
  - items:
      - type: image
        file: slide-26.webp
        alt: "Multi-parameter results for Norway spruce"
        caption: "Multi-parameter results for Norway spruce"
  - items:
      - type: image
        file: slide-30.webp
        alt: "Learned policy compared with the heuristic baseline"
        caption: "Learned policy compared with the heuristic baseline"
---

## Research question

> Can adaptive parameter control improve the moisture diffusion and curvature predictions of the ABxM model?

## Course

Behavioral Fabrication

## Supervisors

Prof. Achim Menges  
Dr.-Ing. Tobias Schwinn  
Fabian Kannenberg  
Samuel Slezak  
Ekin Sila Sahin  
Xiliu Yang  
Lasath Siriwardena

## Methodology

A specimen-level PPO policy adjusts parameters in the agent-based simulation of self-shaping timber bilayers. The study compares diffusion-only control with joint adjustment of diffusion, boundary surface transfer and directional shrinkage.

## Results

Diffusion-only control changed little relative to the heuristic baseline. Multi-parameter control reduced curvature error, with smaller improvements in moisture prediction. Evaluation covers training specimens, so generalisation remains untested.

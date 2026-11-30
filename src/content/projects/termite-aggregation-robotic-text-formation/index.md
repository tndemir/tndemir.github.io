---
title: "From Termite Aggregation to Robotic Text Formation"
slug: "termite-aggregation-robotic-text-formation"
category: "research"
filterTopics: ["Interactive Systems","Robotics","Computational Design"]
year: 2026
institution: "University of Stuttgart"
featured: false
order: 51
description: "An agent-based simulation that adapts termite-inspired aggregation rules to rearrange discrete material units into user-defined text."
collaborators: ["Yuxing Liu"]
keywords: ["Agent-Based Modelling","Emergence","Grasshopper","Text Formation","LLM-Assisted Coding"]
cover: {"file":"cover.webp","alt":"Conceptual illustration of collective motion","treatment":"diagram"}
media:
  - items:
      - type: image
        file: cover.webp
        alt: "Conceptual illustration of collective motion"
        caption: "Conceptual illustration of collective motion"
  - items:
      - type: image
        file: slide-5.webp
        alt: "Original termite aggregation model"
        caption: "Original termite aggregation model"
  - items:
      - type: image
        file: termite-reference.gif
        alt: "NetLogo termite aggregation reference"
        caption: "NetLogo termite aggregation reference"
        still: termite-reference-still.webp
  - items:
      - type: image
        file: aggregation-simulation.gif
        alt: "Agent-based aggregation simulation"
        caption: "Agent-based aggregation simulation"
        still: aggregation-simulation-still.webp
  - items:
      - type: image
        file: slide-17.webp
        alt: "Agent model for text formation"
        caption: "Agent model for text formation"
  - items:
      - type: image
        file: text-targets.gif
        alt: "Target cells and available material units for text formation"
        caption: "Target cells and available material units for text formation"
        still: text-targets-still.webp
  - items:
      - type: image
        file: slide-18.webp
        alt: "Activity diagram for moving material to vacant targets"
        caption: "Activity diagram for moving material to vacant targets"
  - items:
      - type: image
        file: slide-24.webp
        alt: "Baseline comparison across five trials"
        caption: "Baseline comparison across five trials"
  - items:
      - type: image
        file: revised-run-preview.gif
        alt: "Simulation preview from the revised Grasshopper run"
        caption: "Simulation preview from the revised Grasshopper run"
        still: revised-run-preview-still.webp
  - items:
      - type: image
        file: slide-35.webp
        alt: "Example output from an updated Grasshopper run"
        caption: "Example output from an updated Grasshopper run"
  - items:
      - type: image
        file: text-formation-run.gif
        alt: "Animated result from the updated text formation run"
        caption: "Animated result from the updated text formation run"
        still: text-formation-run-still.webp
---

## Research question

> How can local termite-inspired aggregation rules be adapted to form user-defined text?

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

The simulation maps the input text to target cells and counts the required material units. Mobile agents collect displaced units and deposit them in vacant text cells. The team compared baseline and revised LLM-assisted Grasshopper editing runs using simulation metrics and execution traces.

## Results

The presentation reports that all four tested runs formed the target text in all five benchmark trials. Execution traces exposed differences in editing failures and workflow behaviour that the success count alone did not capture.

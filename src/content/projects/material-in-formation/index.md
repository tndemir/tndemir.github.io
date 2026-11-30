---
title: "Material In-Formation — A Study of Curvature Prediction in Self-Shaping Cross-Laminated Timber Bilayers Using an Agent-Based Modelling Approach"
slug: material-in-formation
detailTitle: Material In-Formation
detailSubtitle: Predicting Curvature in Self-Shaping Timber Bilayers with Agent-Based Modelling
category: research
filterTopics: ["Material Systems","Computational Design"]
year: 2026
institution: "University of Stuttgart · ICD"
featured: true
order: 4
keywords:
  - "Agent-Based Modelling"
  - "Material Programming"
  - "Material Intelligence"
  - "Hygromorphic Timber"
  - "Emergent Behaviour"
  - "Hierarchical Systems"
  - "Curvature Prediction"
tools:
  - "Rhino/Grasshopper"
  - "ABxM / ABxM.Core"
  - "Hierarchical Agent-Based Modelling"
  - "Cartesian Agent Systems"
  - "Voxel-Based Material Representation"
  - "Orthotropic Material Modelling"
  - "Hygro-Mechanical Simulation"
  - "Newton Relaxation"
  - "UML"
cover:
  file: cover.webp
  alt: Curved timber bilayer transitioning into a grid of voxel agents and shared nodes
description: "A hierarchical agent-based modelling framework investigating how local moisture transport, material anisotropy and mechanical interactions generate emergent curvature in self-shaping timber bilayers."
contribution: "Collaborative development of the overall research methodology, with a primary focus on designing and implementing the complete hierarchical agent-based modelling system. Responsibilities included computational system architecture, agent and subagent definitions, material behaviour implementation, coupled simulation logic, solver integration, and the visualisation and evaluation of evolving material states."
collaborators:
  - "Yuxing Liu"
credits:
  - "Computational models, diagrams, simulation visualisations and animations: Tuğçe Naz Demir and Yuxing Liu."
  - "Cover image: AI-generated conceptual visualisation by the project team."
  - "Experimental reference data: Grönquist et al. (2019), Analysis of hygroscopic self-shaping wood at large scale for curved mass timber structures."
media:
  - items:
      - type: image
        file: cover.webp
        alt: "Conceptual image of a curved timber bilayer transitioning into a grid of voxel agents"
        caption: "AI-generated conceptual visualisation by the project team"
  - findings:
      - label: Hierarchical material representation
        value: "7,200"
        description: Voxel agents in the 15 mm configuration
      - label: Shared-node architecture
        value: "10,164"
        description: Corner subagents in the 15 mm configuration
      - label: Curvature agreement
        value: "0.02–0.05 m⁻¹"
        description: Root mean square error against experimental reference data
        scale: 0.05
        bars:
          - { label: Lower bound, value: 0.02, display: "0.02 m⁻¹" }
          - { label: Upper bound, value: 0.05, display: "0.05 m⁻¹" }
      - label: Material exploration
        value: "4"
        description: Reference timber configurations across European beech and Norway spruce
    source: "Sources: Project presentation, slide 18, and final report, p. 2."
  -
    items:
      - type: image
        file: agent-system-2.webp
        alt: "Bilayer study and Cartesian material directions"
        caption: "Mapping material directions to a Cartesian agent system"
  -
    items:
      - type: image
        file: model-of-the-system-2.webp
        alt: "Hierarchical agents, their behaviours and interactions with the environment"
        caption: "Agent attributes, behaviour and environmental interactions"
  - items:
      - type: image
        file: class-diagram.webp
        alt: "UML class diagram showing the hierarchical agent system, shared voxel nodes and material behaviour classes"
        caption: "Agent system and UML class diagram"
  - items:
      - type: image
        file: visualization.gif
        alt: "Animated bilayer deformation with views of active and passive layers, moisture distribution, tension and compression"
        caption: "Moisture-driven deformation and material states"
        frame: presentation
        still: visualization-still.webp
  - items:
      - type: image
        file: validation-comparison-2.webp
        alt: "European beech moisture and curvature plots from the solver and the published benchmark"
        caption: "European beech: deviation: 3.1% (configuration 1), 1.7% (configuration 2)"
  - items:
      - type: image
        file: validation-comparison-3.webp
        alt: "Norway spruce moisture content and curvature compared with the experimental reference"
        caption: "Norway spruce: deviation: 4.3% (configuration 1), 2.3% (configuration 2)"
  - items:
      - type: image
        file: parameters.gif
        alt: "Animated comparisons of the influence of grain lay-up angle, layer count, humidity, timber species and thickness"
        caption: "Parametric exploration of grain orientation, thickness and humidity"
        frame: presentation
        still: parameters-still.webp
  - items:
      - type: image
        file: validation-comparison-4.webp
        alt: "Sensitivity plots showing how model parameters affect curvature and shaping speed in European beech"
        caption: "European beech: sensitivity of curvature and shaping speed"
  - items:
      - type: image
        file: validation-comparison-5.webp
        alt: "Sensitivity plots showing how model parameters affect curvature and shaping speed in Norway spruce"
        caption: "Norway spruce: sensitivity of curvature and shaping speed"
---

## Course

Agent-Based Modelling (ABxM) Workshop

## Supervisors

Tobias Schwinn  
Fabian Kannenberg

## Project objective

To develop a bottom-up computational framework for simulating moisture-driven deformation in self-shaping timber bilayers, investigating how local material properties, grain orientation, environmental conditions and agent interactions generate global curvature.

## Methodology

A hierarchical agent-based system represents timber as volumetric voxel agents connected through shared corner subagents. Four coupled behaviours simulate environmental changes, moisture transport, directional shrinkage and mechanical equilibrium. Global curvature emerges from local material interactions rather than predefined geometric targets. The model was calibrated and evaluated against published experimental data for European beech and Norway spruce under different material configurations and humidity conditions.

## Results

The model achieved curvature RMSE values ranging from 0.02 to 0.05 m⁻¹ across four timber configurations when compared with reference experimental data. The simulations reproduced the relationship between material thickness and curvature, with doubling the bilayer thickness approximately halving the resulting curvature. The framework enables further exploration of timber species, grain orientation, layer proportions and environmental history.

The presented results demonstrate agreement with experimental reference data used during model development. Independent experimental validation and the integration of time-dependent material behaviour remain future research directions.

## Experimental reference

[Grönquist et al. (2019), *Analysis of hygroscopic self-shaping wood at large scale for curved mass timber structures*](https://doi.org/10.1126/sciadv.aax1311).

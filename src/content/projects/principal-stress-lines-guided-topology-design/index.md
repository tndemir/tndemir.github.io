---
title: "Principal Stress Lines-Guided Topology Design"
slug: "principal-stress-lines-guided-topology-design"
category: "research"
filterTopics: ["Computational Design","Fabrication"]
year: 2026
institution: "University of Stuttgart"
featured: true
order: 8
description: "A computational workflow that uses principal stress lines to guide segmentation and material distribution in an additively manufactured concrete shell bridge."
contribution: "Contribution to the development of the stress-informed computational design workflow, including principal stress line interpretation, force-responsive segmentation, structural performance evaluation and the integration of additive manufacturing considerations into the design-to-fabrication strategy."
collaborators: ["Phoebe M. Kleinau","Danica Kostic"]
credits: ["Project team — Tuğçe Naz Demir, Phoebe M. Kleinau, Danica Kostic.","Third-party reference projects: Diamanti Bridge, Polyhedral Structures Laboratory; Striatus Bridge, Zaha Hadid Architects and Block Research Group."]
keywords: ["Computational Structural Design","Principal Stress Lines","Topology Optimization","Funicular Form-Finding","Additive Manufacturing","Force-Responsive Segmentation"]
tools: ["Rhino/Grasshopper","RhinoVault","Karamba3D","tOpos","LevelOpt","Ovenbird","Finite Element Analysis","Principal Stress Line Analysis","Topology Optimization","Cross-Section Optimization","Robotic Concrete Extrusion"]
cover: {"file":"render.webp","alt":"Proposed concrete shell bridge in Copenhagen at dusk"}
media:
  - items:
      - type: "image"
        file: "render.webp"
        alt: "Proposed concrete shell bridge in Copenhagen at dusk"
        caption: "Final bridge render"
  - items:
      - type: image
        file: refined-workflow.png
        alt: "RhinoVault form-finding, Karamba3D structural refinement and Ovenbird fabrication planning"
        caption: "Refined workflow"
  - items:
      - type: image
        file: stress-guided-topology.png
        alt: "Principal stress lines, load-informed openings and cross-section optimization"
        caption: "Stress-guided topology design"
  - items:
      - type: image
        file: shell-comparison.png
        alt: "Continuous shell at approximately 1.2 MPa and segmented shell at approximately 1.4 MPa principal membrane stress"
        caption: "Continuous and segmented shell comparison"
  - items:
      - type: image
        file: printing-proposal.png
        alt: "Ovenbird plug-in screenshots showing toolpath analysis with regioning and region dependencies for a concrete shell segment"
        caption: "Printing proposal"
---

## Research question

> How can principal stress line analysis inform force-responsive segmentation strategies for additively manufactured compression-only shell structures?

## Supervisors

M. Kazmiruk  
E.A. Gonzalez  
F. Eidner  
G. Neubauer  
L. Riedel  
V. Wagner  
Prof. J. Knippers (ITKE)

## Project objective

To investigate how principal stress line analysis can inform force-responsive segmentation and material distribution strategies for additively manufactured, compression-dominated concrete shell structures. The proposal is situated in Copenhagen?s Inner Harbour.

## Methodology

A funicular bridge geometry was generated using RhinoVault and structurally evaluated through Karamba3D. Following comparative studies of conventional topology optimization methods, a stress-guided design workflow was developed to translate principal stress directions into fabrication-aware segmentation, load-informed openings and local cross-section optimization. Additive manufacturing constraints and toolpath dependencies were incorporated into the proposed fabrication strategy.

## Results

The stress-informed segmented shell retained the membrane-dominated structural behaviour of the continuous reference shell, with principal membrane stresses increasing only from approximately 1.2 to 1.4 MPa. The proposed workflow generated a more coherent and structurally legible topology than the conventional topology optimization approaches explored, establishing a basis for fabrication-oriented structural refinement.

## Research scope

The project proposes a fabrication-aware computational design methodology for lightweight concrete shell bridges, shifting from global material removal towards force-informed topology generation. The structural results are computationally evaluated. Physical fabrication, connection behaviour and experimental structural validation remain future development directions.


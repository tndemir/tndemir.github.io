---
title: KG-Based Reasoning Pipeline for Explainable Robotic Disassembly Planning
slug: kg-based-reasoning-pipeline
category: research
filterTopics: ["Robotics","Computational Design"]
year: 2026
institution: University of Stuttgart
featured: true
order: 2
keywords:
  - Knowledge Graphs
  - Robotic Disassembly
  - Explainable Planning
  - Circular Construction
  - Semantic Modelling
tools:
  - IFC
  - RDF
  - SPARQL
  - Rhino/Grasshopper
cover:
  file: cover-pic.webp
  alt: Blue line drawing connecting a layered façade, a robotic arm and a knowledge graph for disassembly and reuse
  treatment: diagram
description: A knowledge graph pipeline that translates building data, dependencies and reuse criteria into explainable robotic disassembly plans.
collaborators:
  - Severino Trotta
  - Bharat Puri
  - Janna Fahmy
media:
  - items:
      - type: image
        file: semantics.webp
        alt: Four semantic layers for physical structure, dependencies, operations and circularity
        caption: Semantic layers
  - items:
      - type: image
        file: motivation.webp
        alt: Construction site and project motivation for reuse-aware deconstruction
        caption: Motivation
  - items:
      - type: image
        file: ontology.webp
        alt: Ontology diagram connecting building and robot knowledge to an ordered removal plan
        caption: Ontology architecture
  - items:
      - type: image
        file: pipeline.webp
        alt: Five steps from building representation to disassembly plan extraction
        caption: Reasoning pipeline
  - slideshow: true
    slideshowTitle: Case study component
    items:
      - type: image
        file: cases-and-methods-1.webp
        alt: Building section and the selected layered timber façade
        caption: "Selected timber façade"
      - type: image
        file: cases-and-methods-2.webp
        alt: Timber cladding, cavity, insulation and gypsum board in the selected wall
        caption: "Material layers"
      - type: image
        file: cases-and-methods-3.webp
        alt: IFC wall elements and layers mapped to knowledge graph data
        caption: "1. Building representation"
      - type: image
        file: cases-and-methods-4.webp
        alt: Reuse and robot tool information added to the wall model
        caption: "2. Domain knowledge integration"
      - type: image
        file: cases-and-methods-5.webp
        alt: Rules used to infer disassembly requirements from semantic layers
        caption: "3. Requirement inference"
      - type: image
        file: cases-and-methods-6.webp
        alt: Example rules for translating wall data into removal tasks
        caption: "4. Task graph materialisation"
      - type: image
        file: cases-and-methods-7.webp
        alt: Task ordering, reuse priorities and tool change considerations
        caption: "5. Plan extraction"
      - type: image
        file: cases-and-methods-8.webp
        alt: Extracted wall layers, inferred reuse decisions and a generated removal plan
        caption: "Result"
  - items:
      - type: image
        file: simulation.gif
        still: simulation-still.webp
        alt: Animation of a robotic disassembly scenario alongside its task data and proposed Grasshopper workflow
        caption: Robotic disassembly simulation
---

## Course

Knowledge Representation for Buildings · Lab Course Artificial Intelligence

## Instructors

Diellza Elshani  
Daniel Hernandez

## Professors

Prof. Dr. Steffen Staab  
Prof. Thomas Wortmann, Ph.D.

## Institutes

Institute for Artificial Intelligence  
Institute for Computational Design and Construction

## Project objective

Use a knowledge graph to generate explainable, reuse-aware robotic disassembly plans from building constraints, task dependencies and circularity information.

## Methodology

The pipeline converts IFC building data into RDF and adds domain knowledge about materials, robot tools and precedence rules. It then infers removal requirements, builds a task graph and extracts an ordered plan.

## Results

The workflow was demonstrated on a layered timber façade. It identified recovery strategies for the wall layers and generated a symbolic removal plan. The simulation illustrates a proposed deployment workflow in Grasshopper.

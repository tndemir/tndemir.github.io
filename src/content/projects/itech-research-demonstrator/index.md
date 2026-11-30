---
title: ITECH Research Demonstrator
slug: itech-research-demonstrator
category: research
filterTopics: ["Robotics","Fabrication"]
year: 2026
institution: University of Stuttgart · ICD / ITKE
featured: true
order: 1
keywords:
  - Robotic Fabrication
  - Cyber-Physical Systems
  - Distributed Control
  - End-Effector Development
  - Communication Architecture
tools:
  - KUKA KR30 HA / KRL
  - Python
  - Rhino/Grasshopper
  - TwiCo
  - Raspberry Pi
  - Dynamixel
  - Pneumatics
cover:
  file: cover.webp
  alt: ITECH Research Demonstrator project cover
description: A cyber-physical robotic fabrication system for variable-geometry rope nets, integrating custom hybrid tooling, distributed extrusion actors and feedback-based task coordination.
contribution: >-
  Robotic programming, mechanical and electronic development of the hybrid end-effector, and hardware–software integration. Development of the communication architecture and feedback-based control protocols connecting the industrial robot, end-effector and distributed extrusion actors within the TwiCo fabrication environment.
collaborators:
  - ITECH Class of 2027
media:
  - items:
      - type: image
        file: result.webp
        frame: featured
        alt: Variable-geometry rope net fabricated for the research demonstrator
        caption: Fabricated rope net
  - items:
      - type: video
        file: fabrication.mp4
        poster: fabrication-poster.webp
        label: Robotic fabrication of the rope net
        caption: Robotic fabrication
  - items:
      - type: image
        file: process.gif
        still: process-still.webp
        alt: Animated overview of the robotic rope-net fabrication process
        caption: Fabrication process
  - items:
      - type: image
        file: setup-diagram.webp
        frame: presentation
        alt: Diagram of the robotic fabrication setup
        caption: Fabrication setup
  - items:
      - type: image
        file: end-effector-01.gif
        frame: presentation
        still: end-effector-01-still.webp
        alt: Animation showing the hybrid robotic end-effector
        caption: Hybrid end-effector
  - items:
      - type: image
        file: end-effector-02.gif
        frame: presentation
        still: end-effector-02-still.webp
        alt: Second animated view of the end-effector
        caption: Hybrid end-effector in motion
  - items:
      - type: image
        file: design-to-fabrication.gif
        frame: presentation
        still: design-to-fabrication-still.webp
        alt: Animated diagram of the design-to-fabrication workflow
        caption: Design-to-fabrication workflow
  - items:
      - type: image
        file: schematic-overview.webp
        frame: presentation
        alt: Diagram relating the fabrication actors, tools and tasks to segments in the net design
        caption: Schematic overview
  - items:
      - type: image
        file: communication-architecture.gif
        frame: presentation
        still: communication-architecture-still.webp
        alt: Animated diagram of communication between fabrication actors
        caption: Communication architecture
  - items:
      - type: image
        file: sequence-diagram.webp
        frame: presentation
        alt: Sequence diagram of feedback between TwiCo, the extrusion actors, the KUKA robot and the end-effector
        caption: Feedback-based sequential control
  - slideshow: true
    slideshowTitle: Fabrication details
    items:
      - type: image
        file: process-still-01.webp
        alt: Industrial robot beside the rope extruder array
      - type: image
        file: process-still-02.webp
        alt: Blue rope mesh forming in front of the extruders
      - type: image
        file: process-still-03.webp
        alt: Close-up of green rope connections in the net
  - items:
      - type: video
        file: human-intervention.mp4
        poster: human-intervention-poster.webp
        label: Human intervention during robotic rope-net fabrication
        caption: Human intervention
---

## Course

ITECH Studio Fabrication Research Group 2026

## Supervisors

**ICD**  
Samuel Leder  
Hana Svatoš-Ražnjević  
Prof. Achim Menges

**ITKE**  
Quentin Chef  
Tzu-Ying Chen  
Prof. Jan Knippers

**IntCDC**  
Distinguished Visiting Prof. Janet Echelman

**Studio collaborator**  
Daniel Alexander Smith

## Project objective

To develop a robotic fabrication system for highly variable rope nets, enabling bidirectional control over mesh size and geometry while overcoming the geometric limitations of conventional industrial net manufacturing.

## Methodology

The fabrication system integrates 56 independently controlled rope extruders, an industrial robotic arm and a custom hybrid end-effector. Computational net geometries are translated into discrete extrusion, travel and crimping tasks, coordinated through a hierarchical, actor-based control architecture using TwiCo. Feedback-based sequential control synchronises the fabrication actors throughout the process.

## Results

The workflow was physically implemented and demonstrated through the fabrication of variable-geometry rope net segments, achieving a fabrication time of approximately 7.5 seconds per connection and 50 minutes per square metre at a 50 mm mesh bar length.


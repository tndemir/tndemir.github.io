---
title: "C.U.R.E. — Collaborative UR–KUKA Resin Extrusion for Metal Bonding"
slug: "cure-collaborative-robotic-fabrication"
category: "research"
filterTopics: ["Robotics","Fabrication"]
year: 2026
institution: "University of Stuttgart · ICD"
featured: true
order: 7
description: "A sensor-informed fabrication system coordinating a UR10 and a KUKA KR30 HA to assemble and bond aluminium components with UV-curable resin."
contribution: "Programming of the UR10 robot, mechanical and electronic development of both custom end-effectors, and hardware–software integration. Design and implementation of the communication protocol connecting heterogeneous robot controllers, sensors and microcontrollers within a unified Grasshopper-based control environment, enabling feedback-based multi-robot task coordination."
collaborators: ["Yuxing Liu","Yunseo Chang","Julia Richard"]
credits: ["Project team — Tuğçe Naz Demir, Yuxing Liu, Yunseo Chang, Julia Richard."]
keywords: ["Multi-Robot Collaboration","Robotic Fabrication","Communication Architecture","Sensor-Informed Fabrication","End-Effector Development","Cyber-Physical Systems"]
tools: ["Universal Robots UR10","KUKA KR30 HA","URScript","KRL","C#","Rhino/Grasshopper","Arduino UNO WiFi","Arduino UNO","TCP/IP","Ethernet","SuperSerial","Robolab","URConnect","KRC Write","Piezoelectric Sensors","Time-of-Flight Sensors","Servo Motors","Stepper Motors","UV Resin Extrusion"]
cover: {"file":"presentation-cover.webp","alt":"Robotic gripper at the aluminium tube assembly"}
detailTitle: "C.U.R.E."
detailSubtitle: "Collaborative UR–KUKA Resin Extrusion for Metal Bonding"
media:
  - items:
      - type: "image"
        file: "presentation-cover.webp"
        alt: "C.U.R.E. presentation cover photograph: the robotic tool at the aluminium assembly"
        caption: "C.U.R.E. presentation cover photograph: the robotic tool at the aluminium assembly"
  - items:
      - type: image
        file: slide-7.png
        alt: "Three stages: material selection, tube manipulation and end-effector design"
        caption: "Tool and material interactions"
  - items:
      - type: image
        file: slide-9.png
        alt: "Parallel UR10 and KUKA task flows coordinated by contact and distance signals"
        caption: "Sensing and actuation logic"
  - items:
      - type: image
        file: slide-11.png
        alt: "Physical workcell photo and digital layout showing the KUKA, UR10, dispenser and substructure"
        caption: "RoboLab workcell setup"
  - items:
      - type: image
        file: slide-13.png
        alt: "Annotated gripper showing the piezo sensor, jaws, rack and pinion, control gear, Dynamixel servo, flange mount and electronics housing"
        caption: "UR10 gripper: mechanical design and component annotations"
  - items:
      - type: image
        file: slide-14.png
        alt: "UR10 gripper electronics and wiring"
        caption: "UR10 gripper electronics"
  - items:
      - type: image
        file: slide-15.png
        alt: "UR10 contact detection and feedback loop"
        caption: "UR10 sensing and actuation"
  - columns: 3
    items:
      - type: "image"
        file: "tube-pickup.gif"
        alt: "1. Grip the aluminium tube"
        caption: "1. Grip the aluminium tube"
        still: "tube-pickup-still.webp"
      - type: "image"
        file: "tube-lift.gif"
        alt: "2. Lift the tube from the dispenser"
        caption: "2. Lift the tube from the dispenser"
        still: "tube-lift-still.webp"
      - type: "image"
        file: "piezo-contact.gif"
        alt: "3. Orient the tube and stop at piezo-detected contact"
        caption: "3. Orient the tube and stop at piezo-detected contact"
        still: "piezo-contact-still.webp"
  - items:
      - type: image
        file: slide-18.png
        alt: "Annotated extruder showing the resin syringe, UV pen, time-of-flight sensor, electronics, coupling, NEMA17 stepper and flange"
        caption: "KUKA resin extruder: mechanical design and component annotations"
  - items:
      - type: image
        file: slide-19.png
        alt: "Extruder electronics, power and stepper control"
        caption: "Extruder electronics, power and stepper control"
  - items:
      - type: image
        file: slide-20.png
        alt: "Time-of-flight sensing, dosing and curing logic"
        caption: "Extruder sensing and actuation"
  - items:
      - type: image
        file: slide-28.png
        alt: "Sequence diagram of the UR10, two Arduino controllers, Grasshopper and KUKA"
        caption: "Implementation sequence"
  - items:
      - type: image
        file: slide-29.png
        alt: "URConnect, SuperSerial, C# Boolean evaluation and KRC Write connect the robot controllers and sensors"
        caption: "Multi-robot communication architecture"
  - items:
      - type: "video"
        file: "robotic-simulation.mp4"
        label: "Robotic path planning and implementation simulation"
        caption: "Robotic path planning and implementation simulation"
        poster: "robotic-simulation-still.webp"
  - items:
      - type: "video"
        file: "resin-motion.mp4"
        label: "Resin extrusion and UV curing tooling demonstration"
        caption: "Resin extrusion and UV curing tooling demonstration"
        poster: "resin-motion-still.webp"
  - items:
      - type: "video"
        file: "first-sequence.mp4"
        label: "First physical robotic sequence"
        caption: "First physical robotic sequence"
        poster: "first-sequence-still.webp"
  - items:
      - type: "video"
        file: "final-sequence.mp4"
        label: "Complete collaborative robotic assembly sequence"
        caption: "Complete collaborative robotic assembly sequence"
        poster: "final-sequence-still.webp"
  - items:
      - type: "image"
        file: "bonded-assembly.webp"
        alt: "Final bonded aluminium assembly"
        caption: "Final bonded aluminium assembly"
---

## Research question

> Can multi-robot collaboration provide a repeatable and operator-free fabrication method that ensures precise, clean, and high-strength metal bonding in construction processes?

## Course

Computational Design and Digital Fabrication (CDDF)

## Supervisors

H. Hildebrandt  
R. Duque Estrada  
N. Opgenorth  
T. Schwinn  
T. Stark  
X. Yang  
Prof. A. Menges (ICD)

## Project objective

To develop a sensor-informed multi-robot fabrication system for automated metal component assembly and bonding, investigating cross-platform robotic coordination, heterogeneous robotic capabilities and feedback-based task execution.

## Methodology

A collaborative robotic system integrates a UR10 for aluminium tube positioning and a KUKA KR30 HA for resin deposition and UV curing. Two custom end-effectors incorporate piezoelectric contact sensing, Time-of-Flight distance sensing and electronically controlled actuation. A centralised Grasshopper-based communication architecture synchronises robot controllers and microcontrollers through TCP/IP and serial communication, enabling sensor-triggered transitions between interdependent fabrication tasks.

## Results

The system successfully demonstrated an automated collaborative assembly and bonding sequence through physical robotic execution. Sensor-based contact detection enabled precise component positioning, while calibrated resin deposition and a 30-second UV-curing cycle produced stable joints. The demonstrator established the feasibility of cross-platform robotic coordination through shared communication and sensing infrastructure.

## Research scope

UV-curable resin was used as an experimental abstraction of conventional metal welding to investigate robotic coordination and automated joining. Publication status: Unpublished collaborative course research abstract.


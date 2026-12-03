# Selected engineering work

## Technical areas

- Photonics & Electro-Optics. Electromagnetic simulation, guided-wave devices, resonator physics, optical characterization and experimental systems.
- VLSI & ASIC Physical Design – Transistor-level CMOS IC design and layout, including an inverter and a seven-stage ring oscillator.
- Quantum & Computational Research. Quantum information, quantum-circuit reliability, metrology, numerical modeling and machine learning.
- AI & Systems Engineering. LLM applications, retrieval, agentic systems, software architecture, integration and evaluation.

## Photonics & Electro-Optics

### [Integrated Silicon Photonics: Electromagnetic Modeling and Device Analysis](https://yuvalzalicha.github.io/projects/#phy-01)

Academic engineering project | 2026

I modeled how silicon waveguide geometry controls light confinement and transfer between neighboring guides.

Modeled silicon photonic structures using eigenmode analysis, finite-difference time-domain simulation and analytical models. Investigated modal confinement, polarization dependence, higher-order-mode cutoffs and evanescent coupling across strip and slot waveguides, directional couplers and optical resonators.

The directional-coupler analysis connected symmetric and antisymmetric supermode splitting to coupling length and verified the predicted transfer behavior with FDTD. At the selected output plane, the coupled guide carried about 99.9% of the modal power captured across both outputs. Ring and Fabry-Perot models complemented the electromagnetic analysis through spectral response, phase, FSR, linewidth, finesse and Q-factor calculations.

Technical areas: silicon photonics, electromagnetic modeling, Tidy3D, eigenmode analysis, FDTD, Python, optical resonators.

- [Effective index versus waveguide width](https://yuvalzalicha.github.io/assets/evidence/effective-index-sweep.webp). As the silicon guide widens, the fundamental mode’s effective index rises. Higher-order modes separate from the cladding index at different widths, marking the onset of guidance. Yuval Zalicha, silicon photonics project, waveguide-width sweep.
- [Field confinement in the slot](https://yuvalzalicha.github.io/assets/evidence/slot-mode-intensity.png). The squared electric-field magnitude of the fundamental TE-like mode peaks in the low-index gap between the silicon rails. The x and y axes give position in micrometers. Yuval Zalicha, silicon photonics project, slot-waveguide eigenmode.
- [Field transfer between two guides](https://yuvalzalicha.github.io/assets/evidence/fdtd-propagation-field.webp). The signed field alternates along the coupled guides. A separate modal-power calculation at the selected output plane put 99.9% of the combined captured power in the coupled guide. Yuval Zalicha, silicon photonics project, directional-coupler simulation.
- [Loss and resonance depth](https://yuvalzalicha.github.io/assets/evidence/ring-resonator-transmission.webp). Varying the round-trip amplitude factor at fixed coupling changes the depth of the transmission dip. The deepest dip occurs when the round-trip amplitude matches the self-coupling amplitude. Yuval Zalicha, silicon photonics project, analytical ring model.

### [Experimental Electro-Optics and Optical Characterization](https://yuvalzalicha.github.io/projects/#lab-01)

Laboratory engineering | 2025-2026

We measured how temperature affects a laser diode’s threshold and how long light takes to travel through an optical fiber.

Hands-on optical experimentation spanning semiconductor and gas lasers, electro-optical modulation, fiber coupling, interferometry and phase-sensitive measurement. Characterized laser diode behavior through current and temperature sweeps, threshold extraction, beam profiling, polarization and spectral analysis. Across five temperature settings, the fitted lasing threshold rose from 17.7 mA at 5 °C to 22.5 mA at 25 °C. We also characterized the acousto-optic modulator and estimated propagation delay through an optical fiber from calibrated measurements of the phase shift at three modulation frequencies.

HeNe laser characterization connected measured intermode RF beat frequencies to cavity free spectral range, providing an experimental view of longitudinal mode structure and gain-cavity interactions. Additional laboratory work covered Nd:YAG lasers, quantum-optical measurements and optical alignment.

Technical areas: laser characterization, optical instrumentation, spectroscopy, RF measurements, modulation, fiber optics, Python, uncertainty analysis.

- [Lasing threshold versus temperature](https://yuvalzalicha.github.io/assets/evidence/diode-threshold.webp). The current-axis intercept of each light–current fit gives the lasing threshold. Across the five temperature settings, the fitted threshold rose by about 1.2 mA per 5 °C. Quantum Optics Laboratory, Laser Diodes, section 4.1, threshold-current chart.
- [Phase accumulated in an optical fiber](https://yuvalzalicha.github.io/assets/evidence/fiber-phase.webp). The phase difference before and after the fiber increased with modulation frequency. Its slope gives an estimate of propagation delay from three lock-in measurements. Acousto-Optic Modulator, joint laboratory report, fiber-length analysis.

## Quantum & Computational Research

### [Quantum-Circuit Reliability and Error Sensitivity](https://yuvalzalicha.github.io/projects/#qnt-01)

Fourth-year B.Sc. Engineering Capstone (93) | 2026 | Collaborative research

Our GRAVITAS capstone examined how the location of a fault changes a quantum circuit’s output.

Co-authored a computational study of location-dependent quantum error sensitivity across quantum phase estimation, Deutsch-Jozsa and repetition-code architectures. The research compared the effects of deterministic and stochastic Pauli faults on information-bearing subsystems, using density-matrix simulation, reduced-state analysis and complementary similarity measures.

Examined how circuit structure, fault location and state preparation change the interpretation of error impact, including the behavior of fidelity and Hilbert-Schmidt overlap for mixed states. The study connects numerical experimentation with analytical reasoning about reliability and weighted quantum error correction. For our GRAVITAS report, “Location-Dependent Quantum Error Sensitivity for Weighted Quantum Error Correction”, I validated the QPE simulations, analyzed injected faults and compared fidelity with Hilbert–Schmidt overlap. Detuning the target state reduced the fidelity loss from a phase flip on the middle phase qubit during phase accumulation.

Technical areas: quantum information, fault injection, density matrices, quantum channels, numerical simulation, Python, Qiskit, metric evaluation.

- [Bit flips before phase accumulation](https://yuvalzalicha.github.io/assets/evidence/qpe-x.webp). Each cell is one qubit at one gate boundary. Color gives one minus the reduced-state fidelity, from 0 to 1. A bit flip before a phase qubit’s first Hadamard can give maximal loss. GRAVITAS, joint engineering capstone report, Fig. 5.2.
- [Phase flips with an eigenstate target](https://yuvalzalicha.github.io/assets/evidence/qpe-z.webp). With the target in an eigenstate, a phase flip has no effect on an unprepared phase qubit. After its Hadamard gate, the same fault reaches a fidelity loss of 1 during phase accumulation. GRAVITAS, joint engineering capstone report, Fig. 5.3.
- [Phase flips with a detuned target](https://yuvalzalicha.github.io/assets/evidence/qpe-z-detuned.webp). At π/8, the fault-free phase register has a purity of about 0.763. The middle phase qubit shows less fidelity loss during phase accumulation than it does with an eigenstate target. GRAVITAS, joint engineering capstone report, Fig. 5.6.

### [Quantum Metrology: Fisher Information and Precision Bounds](https://yuvalzalicha.github.io/projects/#qnt-02)

Individual final research project | 2026

I compared how precisely independent and entangled probes can estimate a frequency under dephasing.

Developed a quantitative analysis of classical and quantum Fisher information in parameter estimation and quantum sensing. Compared product and GHZ probe architectures, derived precision bounds under independent dephasing and examined interrogation-time optimization under a fixed total sensing-time budget.

Connected measurement accessibility, coherence, entanglement and resource allocation to the achievable sensitivity of quantum sensors. The analysis extends to atomic-clock and magnetometry applications and examines the conditions under which quantum error correction can preserve parameter information. I wrote “Classical and Quantum Fisher Information: Precision Bounds, Sensing Performance, and Applications in Quantum Metrology” as my individual final project. In the ten-probe calculation, GHZ probes reached the same peak information as product probes with an interrogation time ten times shorter.

Technical areas: quantum metrology, parameter estimation, quantum Fisher information, Cramer-Rao bounds, noise models, sensing, analytical modeling.

- [Phase information per probe](https://yuvalzalicha.github.io/assets/evidence/fisher-phase.webp). At coherence factor 0.95, entangling all probes falls below the product-state benchmark at 36 probes. Optimized blocks of about ten retain an advantage in this model. Yuval Zalicha, Classical and Quantum Fisher Information, Fig. 1.
- [Equal peaks at different sensing times](https://yuvalzalicha.github.io/assets/evidence/fisher-time.webp). For ten probes and a fixed total sensing time, both calculated curves peak at 1/(2e) in the plotted normalization. The optimal run is ten times shorter for GHZ probes (γt = 0.05) than for product probes (γt = 0.5). Yuval Zalicha, Classical and Quantum Fisher Information, Fig. 3.

### [Variational Quantum Machine Learning: Encoding Geometry and Trainability](https://yuvalzalicha.github.io/projects/#qnt-03)

Collaborative final research project | 2026 | Course grade: 99

We studied how encoding classical data as quantum states affects a classifier’s ability to learn.

Co-authored an investigation of data-encoding geometry and its relationship to gradient concentration, optimization and finite-size trainability in variational quantum classifiers. Contributed to research framing, literature analysis, experimental-design review and interpretation of numerical findings on gradient scaling, convergence and distinguishability. My co-author led the research idea and implementation for our report, “Controlled Non-Orthogonal Data Encoding as a Finite-Size Barren-Plateau Mitigation Strategy”. In the 14-qubit experiments with 50 strings per class, the orthogonal encoding was still behind after 30 epochs. With 100 strings per class, it reached the same training accuracy as the two faster nonorthogonal encodings.

Technical areas: quantum machine learning, variational algorithms, representation geometry, optimization, gradient statistics, model evaluation.

- [Training with 50 strings per class](https://yuvalzalicha.github.io/assets/evidence/qml-training-50.webp). At 14 qubits, δ = 0.4 reached 91.2% training accuracy. The orthogonal encoder finished the same 30 epochs at 58.8%. Only the encoding varied between these runs. Controlled Non-Orthogonal Data Encoding, joint course report, Fig. 3b.
- [Training with 100 strings per class](https://yuvalzalicha.github.io/assets/evidence/qml-training-100.webp). With twice as many generated strings per class, δ = 0.2 reached 91.2% training accuracy around epoch 9, δ = 0.4 around epoch 13 and the orthogonal encoder around epoch 16. Controlled Non-Orthogonal Data Encoding, joint course report, Fig. 4b.

## AI & Systems Engineering

### [GRAIL | Knowledge Retrieval & Intelligence Systems](https://yuvalzalicha.github.io/projects/#sys-01)

Independent systems development | 2026-present

GRAIL explores how to retrieve source passages that support an AI-generated answer.

A search can find a passage that uses the right terms and still leave a question unanswered. In GRAIL, I study how an AI system selects evidence for an answer and how much of the surrounding text a reader needs to check the reasoning against the source.

Technical areas: Knowledge retrieval, Evidence-grounded reasoning.

### [Eddie OS | AI Platform & Intelligent Business Systems](https://yuvalzalicha.github.io/projects/#ops-01)

Independent systems development | 2026-present

Eddie OS focuses on how people and AI agents share responsibility for recurring business tasks.

Eddie OS explores how agents can help people carry out recurring business tasks. I focus on the handoff between a person and an agent, especially when routine work reaches a decision that needs human judgment. The aim is for the person making that decision to see what has been done and what still needs their attention.

Technical areas: Intelligent business applications, Automation.

### [Software Systems, Verification and Engineering Automation](https://yuvalzalicha.github.io/projects/#inf-01)

Independent systems development | 2026-present

I built and tested workflows that connect web services, application backends and stored data.

I led the development and integration of production web and backend workflows, from data storage and automated validation through recovery and deployment. I built reusable checks for the steps between services. When a workflow stopped after saving part of a change, I checked both the data available to the next run and what a user would see when work resumed.

Technical areas: software architecture, TypeScript, Node.js, Python, SQL, automated testing, Git, Docker, cloud services.

### [Personal OS](https://yuvalzalicha.github.io/projects/#sys-02)

Independent project

Personal OS explores how to preserve the reasoning behind a project decision when work resumes after a break.

Personal OS grew out of a recurring problem in my own work. When I return to a project after a break, a task list tells me what to do next but rarely explains why I chose that direction. I explore how to keep decisions, notes and open questions together so I can pick up the thread.

Technical areas: Personal knowledge, Productivity, Intelligent workflows.

### [TRIQUBIT](https://yuvalzalicha.github.io/projects/#sys-03)

Independent project

In TRIQUBIT, I study how AI can help quantum researchers revisit the assumptions behind a calculation.

TRIQUBIT explores how AI can support sustained research in quantum technologies. A researcher may revisit a calculation after a paper calls one of its assumptions into question. I’m interested in how a research environment can preserve the original question, the assumption that changed and the reasoning behind the next calculation.

Technical areas: AI-driven research systems, Quantum technologies.

### [DeBoxed](https://yuvalzalicha.github.io/projects/#sys-04)

Independent project

DeBoxed examines how the visual hierarchy of a web interface guides the actions people take.

DeBoxed examines how the visual design of a web interface guides someone using it. A secondary action can draw the eye away from the action a visitor came to take. I explore how to turn observations like that into specific frontend changes whose effect a designer or engineer can judge on the page.

Technical areas: Intelligent frontend design, Quality evaluation.

### [IAS](https://yuvalzalicha.github.io/projects/#sys-05)

Independent project

IAS asks what evidence an independent reviewer needs to verify a claim about a digital system.

IAS explores how to evaluate a digital system independently. I start with a claim about what the system does, ask what an evaluator would need to observe and compare that evidence with the claim. The aim is a finding another person can examine and verify for themselves.

Technical areas: Independent evaluation, Digital systems.

### [UDGS](https://yuvalzalicha.github.io/projects/#sys-06)

Independent project

UDGS addresses reading-order problems in technical documents that mix Hebrew, English and numbers.

An English technical term or a number can appear in the wrong place in a Hebrew sentence even when every character is present. UDGS examines document quality in cases like this. I focus on how structure and reading direction affect the meaning someone takes from the finished page.

Technical areas: Document intelligence, Quality validation.

## Additional academic research

### [Symmetry-Aware Quantum Neural Networks](https://yuvalzalicha.github.io/projects/#symmetry-aware-qnn)

Research seminar material on equivariant architectures, physical symmetry, inductive bias, trainability and generalization, based on Nguyen et al., Theory for Equivariant Quantum Neural Networks, PRX Quantum (2024).

### [Quantum Relational Knowledge Distillation](https://yuvalzalicha.github.io/projects/#relational-distillation)

Technical literature analysis of relational distillation, quantum feature maps, kernel geometry and representation transfer, based on published research.

### [Quantum Networks and Black-Hole Information Processing](https://yuvalzalicha.github.io/projects/#quantum-networks)

Individual final research paper comparing entanglement distribution, teleportation, quantum repeaters, scrambling and holographic quantum error correction through an information-theoretic perspective.

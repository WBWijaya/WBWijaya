<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/header-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/header-light.svg" />
  <img alt="Wisnu Budi Wijaya — Electrical Engineering, Power Systems, Renewable Energy, and IoT R&amp;D" src="./assets/header-dark.svg" width="100%" />
</picture>

<br />

Electrical Engineering (S1) undergraduate at **Universitas Mulawarman** specializing in **Power System Analysis**, **High & Low Voltage Engineering**, **Renewable Energy / Solar PV (EBT)**, and **IoT & R&D Instrumentation** — complemented by applied **AI Engineering (Google AI Professional Certificate × Ekraf RI)** and **Interactive 3D Web Simulation**.

`Portfolio & CV` [wbwijaya.my.id](https://wbwijaya.my.id) &nbsp;·&nbsp; `LinkedIn` [in/wbwijaya](https://www.linkedin.com/in/wbwijaya/) &nbsp;·&nbsp; `Email` [wbwijaya12@gmail.com](mailto:wbwijaya12@gmail.com)

---

### `CV` Curriculum Vitae & Credentials Snapshot

| Track | Profile & Verified Credentials | Reference |
| :--- | :--- | :--- |
| **Education** | B.Eng. (S1) Electrical Engineering — **Universitas Mulawarman** | `Power Systems` `HV/LV` `EBT` |
| **Core Engineering** | Load flow & short-circuit analysis, protection coordination, PV sizing, ESP32/Modbus IoT | `ETAP` `PSIM` `Python` `C/C++` |
| **AI & Certification** | **Google AI Professional Certificate × Ekraf RI** — AI Capstone Builder (*Aksi Rasa*) | [aksirasa.netlify.app](https://aksirasa.netlify.app/) |
| **Full CV & Dossier** | Complete academic track, engineering logs, and technical publications | [wbwijaya.my.id](https://wbwijaya.my.id) |

---

### `01` Core Engineering & Technical Scope

| Domain | Defined Engineering Scope | Primary Stack |
| :--- | :--- | :--- |
| **Power Analysis & HV** | Load flow modeling, fault/short-circuit calculation, relay protection coordination, and high-voltage isolation principles | `ETAP` `PSIM` `AutoCAD` `Python` |
| **Renewable Energy (EBT)** | Solar PV array sizing, irradiance & yield simulation, microgrid integration, and clean energy education platforms | `pvlib` `PyPSA` `pandapower` |
| **Low Voltage & IoT R&D** | Distribution panel layout, real-time kW/kWh metering, MQTT/Modbus telemetry pipelines, and field sensor nodes | `ESP32` `MQTT` `Modbus` `C/C++` |
| **AI, Web & 3D Simulation** | Gemini AI integration, editorial monochrome interfaces, scrubbed scroll motion, and PBR Three.js engineering labs | `React` `TypeScript` `Three.js` `GSAP` |

---

### `02` Synchronized Project Index

<!-- AUTO-SYNC:PROJECTS:START -->
#### `LIVE` Primary Production
| Project | Access | Scope & Status |
| :--- | :--- | :--- |
| **Personal Hub & Portfolio** | [Live · wbwijaya.my.id](https://wbwijaya.my.id) · `Private Repo` | `Primary Production` — Primary production personal website, CV hub, and engineering documentation archive. |

#### `CERT` Certified AI Capstone (Live Demo)
| Project | Access | Scope & Status |
| :--- | :--- | :--- |
| **Aksi Rasa — QR Feedback & Gemini AI Platform** | [Live · aksirasa.netlify.app](https://aksirasa.netlify.app/) · `Private Repo` | `Certified AI Capstone` — QR customer feedback platform with Gemini AI insight synthesis and PDF/XLSX export. (`Google AI Professional Certificate × Ekraf RI`) |

#### `DEV` In Development
| Project | Access | Scope & Status |
| :--- | :--- | :--- |
| **Nusanergy — 3D Renewable Energy Platform** | [Live · nusanergy.web.id](https://nusanergy.web.id) · [3D Sim](https://nusanergy.web.id/simulation.html) · `Private Repo` | `In Development` — Interactive 3D EBT/PLTS/PLTB/PLTA/PLTP simulation and literacy platform adopting the dual-entry web + standalone /simulation.html architecture. |

#### `LAB` Experimental — Design, AI & 3D Lab
| Project | Access | Scope & Status |
| :--- | :--- | :--- |
| **Allvash — Design Simulation Architecture** | [Live · allvash.vercel.app](https://allvash.vercel.app/) · [3D Sim](https://allvash.vercel.app/simulation.html) · [Repo](https://github.com/WBWijaya/allvash-design-simulation) · [3D Docs](https://github.com/WBWijaya/allvash-design-simulation/tree/main/simulations/3d-chip-lab) | `Experimental` — Semiconductor brand showcase, AI-assisted Swiss-editorial motion craft, and photorealistic 5-tier Flip-Chip BGA 3D simulator. |
| **Power & IoT Engineering Lab** | [Repo](https://github.com/WBWijaya/power-iot-learning-lab) | `Active Study Lab` — Structured open-source engineering lab for power system analysis, Solar PV (EBT), and IoT metering benchmarks. |

<sub>Auto-synced from <code>projects.manifest.json</code> + GitHub Public API · Indexed entries: <code>5</code> · Public project repos: <code>2</code></sub>
<!-- AUTO-SYNC:PROJECTS:END -->

---

### `03` 3D Simulation Architecture (Dual-Entry Standard)

Interactive engineering and hardware simulation repositories follow a **4-layer Dual-Entry Architecture**. The main website keeps editorial storytelling and simulation unified, while the 3D engine stays independently accessible and technically documented:

```text
  [ Layer 1: Unified Website ]       /index.html ──> src/main.jsx
          │                          Editorial overview, brand context & embedded 3D preview
          ▼
  [ Layer 2: Standalone Entry ]      /simulation.html ──> src/simulation-main.jsx
          │                          Direct isolated 3D lab viewport (zero editorial clutter)
          ▼
  [ Layer 3: Module Docs ]           simulations/<module>/README.md
          │                          Physical stack, governing equations, camera presets & controls
          ▼
  [ Layer 4: PBR / WebGL Engine ]    Three.js + React Three Fiber
                                     PMREMGenerator + RoomEnvironment + Procedural CanvasTextures
```

```text
repository/
├── index.html                        # Layer 1 — Full site (editorial + integrated lab)
├── simulation.html                   # Layer 2 — Standalone 3D simulation entry point
├── simulations/<module>/README.md    # Layer 3 — Dedicated physics & 3D architecture docs
└── src/
    ├── main.jsx                      # Full-site bootstrap
    ├── simulation-main.jsx           # Standalone 3D simulator bootstrap
    └── components/three/             # Layer 4 — PBR lighting, meshes & WebGL error boundary
```

---

### `04` Design Philosophy & Visual Direction

Every digital interface and engineering simulator follows a strict **anti-slop monochrome standard**:

- **Monochrome Swiss-Editorial Grid:** Disciplined black, cleanroom white (`#F4F4F2`), carbon (`#141414`), and hairline borders (`1px`) — no neon gradients or decorative bloat.
- **Typographic Precision:** Crisp display headlines paired with tabular-numeral monospaced telemetry (`Poppins` · `Inter` · `JetBrains Mono`) and intact descender clearances.
- **Purposeful Scroll Choreography:** Smooth wheel interpolation (`Lenis`) bound directly to `GSAP ScrollTrigger` (`scrub`) for scroll-linked zoom, parallax, and directional drift.
- **Photorealistic PBR 3D:** Physically grounded `RoomEnvironment` reflections, `ACESFilmicToneMapping`, and high-resolution procedural `CanvasTexture`s over toy-like primitives.

| Surface / Brand | Visual Direction & Motion Focus | Live Access |
| :--- | :--- | :--- |
| **Personal Hub** | Minimalist monochrome portfolio, CV archive, and engineering notebook | [wbwijaya.my.id](https://wbwijaya.my.id) |
| **Allvash** | Cleanroom semiconductor showcase, 11-board bento grid, and 5-tier Flip-Chip BGA 3D lab | [allvash.vercel.app](https://allvash.vercel.app/) |
| **Nusanergy** | Editorial clean-energy architecture with interactive 3D PLTS/PLTB/PLTA/PLTP lab | [nusanergy.web.id](https://nusanergy.web.id) |
| **Aksi Rasa** | High-contrast editorial QR feedback workflow with Gemini AI insight synthesis | [aksirasa.netlify.app](https://aksirasa.netlify.app/) |

---

### `05` Open-Source Reference Index & Auto-Sync

| Track | Reference Repositories | Study Objective |
| :--- | :--- | :--- |
| **Power Systems** | [pandapower](https://github.com/e2nIEE/pandapower) · [PyPSA](https://github.com/PyPSA/PyPSA) · [VeraGrid](https://github.com/SanPen/VeraGrid) | Python-based power flow, contingency, and network modeling alongside ETAP/PSIM |
| **Solar PV / EBT** | [pvlib-python](https://github.com/pvlib/pvlib-python) · [NREL SAM](https://github.com/NREL/SAM) | Solar irradiance, PV array performance modeling, and yield simulation |
| **IoT & Metering** | [OpenEnergyMonitor](https://github.com/openenergymonitor/EmonLib) · [ESPHome](https://github.com/esphome/esphome) | Real-time current/voltage sensing, telemetry pipelines, and low-voltage monitoring |

> **Automated Profile Sync:** Section `02` is maintained via [`projects.manifest.json`](./projects.manifest.json), [`scripts/sync-profile.mjs`](./scripts/sync-profile.mjs), and [`.github/workflows/sync-profile.yml`](./.github/workflows/sync-profile.yml) (daily schedule + manifest push + manual dispatch), keeping public repositories synchronized without exposing private repositories.

---

<p align="right">
  <sub>Minimalist monochrome architecture · Synchronized by <a href="https://wbwijaya.my.id">Wisnu Budi Wijaya</a></sub>
</p>

# Giridharun S — ECE & IoT Engineering Portfolio

Personal engineering portfolio showcasing hands-on electronics, embedded systems, IoT telemetry, and full-stack software projects. Built for fast scanning by core hardware and software recruiters.

**Live Site:** [giridharun-portfolio.vercel.app](https://giridharun-portfolio.vercel.app/)

![React](https://img.shields.io/badge/React-19-09090B?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-09090B?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build-09090B?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-09090B?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-F59E0B?style=flat-square&logo=vercel&logoColor=16171A)

---

## Key Features

- **Hardware-First Project Modals:** Full-frame (`object-contain`) build photos, PCB close-ups, and dark-mode technical schematic blueprints.
- **Verifiable Proof of Work:** Direct links to 4 runnable **Wokwi ESP32 simulations**, GitHub repositories, live web apps, and interactive certificate modals (NPTEL ELITE, Codtech Internship, Gencraft'26).
- **High-Contrast Dark Hardware UI:** Minimalist dark cockpit theme (`#16171A` / `#111113` Carbon Black base, crisp `#F4F4F5` / `#B9BDC3` Titanium Silver typography, and `#F59E0B` / `#FBBF24` PCB Copper & ENIG Gold accents) optimized for readability on desktop and mobile.
- **Live Contact Dispatch:** Integrated with **Web3Forms** for direct email delivery with custom dark-mode autofill styling.
- **Production Optimized:** Lazy-loaded media assets, SEO/OpenGraph metadata, and Vercel Analytics.

---

## Featured Projects

| Project | Focus Area | Highlights |
| :--- | :--- | :--- |
| **SeedVault** | IoT & Predictive Web App | ESP32 temperature/humidity storage monitor with a Python/Flask shelf-life dashboard. |
| **Analog Fan Regulator** | Pure Analog Hardware | 12V temperature-controlled PWM fan built on a hand-soldered dot-PCB using LM35, LM358, and NE555 (zero microcontroller). |
| **MilkScan AI** | Embedded Hardware | Portable ESP32 milk quality and adulteration analyzer — **1st Prize** at a 12-hour hardware hackathon. |
| **NEURONEX Mine Monitor** | LoRa & Custom Mechanics | Offline LoRa multi-node mesh with dual-axis orthogonal pendulum & MEMS sensor fusion — **SIH 2026 Shortlisted (PS ID: SIH26025)** at MKCE, Karur. |
| **SmartBus** | Full-Stack Java | Real-time public bus tracking and seat reservation web app built with Java Spring Boot and WebSockets. |
| **Olymbia Technologies** | Web Platform | Modern web interface showcasing IoT telemetry dashboards and embedded engineering solutions. |

---

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS
- **Build & Tooling:** Vite, Oxlint
- **Icons & Analytics:** Lucide React, `@vercel/analytics`
- **Forms & Hosting:** Web3Forms, Vercel

---

## Project Structure

```text
giridharun-portfolio/
├── public/
│   └── assets/
│       ├── certificates/    # NPTEL, Codtech, and Gencraft'26 certificates
│       └── ...              # Hardware photos, schematics, ESP32 backdrop, resume PDF
├── src/
│   ├── components/          # Navbar, Hero, Projects, Experience, Modals, Contact
│   ├── data/
│   │   └── portfolioData.ts # Single source of truth for projects, skills, and academics
│   ├── index.css            # Global styles, theme tokens, and autofill fixes
│   └── App.tsx              # Main layout and Vercel Analytics mount
├── index.html               # SEO and OpenGraph metadata
└── vite.config.ts           # Vite build configuration
```

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/giridharun72-tech/giridharun-portfolio.git
cd giridharun-portfolio

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev

# 4. Run a production build check
npm run build
```

---

## Contact

- **Author:** Giridharun S — B.E. Electronics & Communication Engineering (MKCE, Karur | 2025–2029)
- **Portfolio:** [giridharun-portfolio.vercel.app](https://giridharun-portfolio.vercel.app/)
- **Email:** giridharun72@gmail.com
- **GitHub:** [@giridharun72-tech](https://github.com/giridharun72-tech)

- © 2026 Giridharun S. All rights reserved. This repository is public for review and demonstration purposes only—please do not copy or redistribute.

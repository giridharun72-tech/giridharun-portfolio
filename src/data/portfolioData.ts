import type { Project, Achievement, AcademicRecord, InternshipRecord, Certification, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: 'Giridharun S',
  regNo: '927625BEC076',
  languages: ['English', 'Tamil'],
  headline: 'B.E. Electronics & Communication Engineering | Embedded Systems, IoT & Full-Stack Developer',
  location: 'Karur, Tamil Nadu, India',
  coordinates: '10° 57′ 36″ N  78° 04′ 51″ E',
  email: 'giridharun72@gmail.com',
  phone: '+91 8508277981',
  github: 'https://github.com/giridharun72-tech',
  linkedin: 'https://www.linkedin.com/in/giridharun-s',
  iotHub: 'https://olymbia.lovable.app',
  profileImage: '/assets/profile-nobg.png',
  profileImageRaw: '/assets/profile.jpg',
  pitch: 'Engineering end-to-end hardware-to-cloud systems—from 100% analog closed-loop PWM circuits and offline LoRa mine-safety networks to predictive IoT platforms and Java Spring Boot applications.',
  quickStats: [
    { label: "WHIZZHACK'26", value: '1st Prize (Hardware Track)', highlight: true, icon: 'Trophy' },
    { label: 'Cumulative CGPA', value: '8.18 (Sem 1 & 2)', highlight: true, icon: 'GraduationCap' },
    { label: 'Core Discipline', value: 'Hardware → Cloud Engineering', highlight: false, icon: 'Cpu' },
  ],
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'whizzhack-26',
    title: "1st Prize Winner (Hardware Track) – WHIZZHACK'26 National Level Mega Tech Hackathon",
    subtitle: "National Level Mega Tech Hackathon · 12-Hour Build",
    organization: "Dept. of ECE & Whizzcom Students' Association, Erode Sengunthar Engineering College (Autonomous), Perundurai",
    date: '22–23 September 2026',
    topic: 'MilkScan AI (ECOMilk System)',
    badge: '1st Prize Winner',
    highlightPill: '1ST PRIZE · HARDWARE TRACK · ₹10,000 CASH PRIZE',
    awardPhoto: '/whizzhack-award.jpg',
    awardPhotoCaption: 'Official Recognition — Dept. of ECE, M. Kumarasamy College of Engineering, Karur',
    linkedInPostUrl: 'https://lnkd.in/p/d3SjDBAB',
    certificateImage: '/certificates/whizzhack-2026.png',
    summary:
      "WHIZZHACK'26 National Level Mega Tech Hackathon (Erode Sengunthar Engineering College, Erode) — Built MilkScan AI alongside teammates N. Kanishkar & B. Kavin. Officially featured by MKCE Karur.",
  },
  {
    id: 'sih-internal',
    title: 'NEURONEX — Autonomous Mine Deformation & Early Warning System',
    subtitle: 'Shortlisted — MKCE Internal SIH 2026 Nomination Round (09–10 Sep 2026) · PS ID: SIH26025',
    organization: 'Dept. of ECE · M. Kumarasamy College of Engineering, Karur',
    date: '09–10 September 2026',
    topic: 'Autonomous Mine Deformation & Early Warning System (PS ID: SIH26025 · Hardware Track)',
    badge: 'SIH 2026 · SHORTLISTED · PS ID: SIH26025 (HARDWARE)',
    nominationPdfUrl: '/sih-2026-nomination.pdf',
    nominationPdfTitle: 'MKCE Internal SIH 2026 Nomination Proof — Team NEURONEX (SIH26025)',
    nominationDownloadName: 'MKCE_SIH2026_Nomination_NEURONEX.pdf',
    summary:
      'Shortlisted at the MKCE Internal SIH 2026 Nomination Round (09–10 Sep 2026) as our primary Hardware Track entry alongside two submissions on the SIH 2026 portal. Built an offline LoRa multi-node mesh telemetry network with dual-axis orthogonal pendulum and MEMS inclinometer sensor fusion for sub-millimeter rock displacement tracking and localized emergency alerts. Team NEURONEX: Kanishkar N (Team Leader), Giridharun S, Kavin B, Kanishkaa JB, Kanishka S, and Gobika E.',
  },
  {
    id: 'science-sparkathon-26',
    title: "Participant – SCIENCE SPARKATHON '26",
    subtitle: 'National Level Interdisciplinary Science Innovation Challenge',
    organization: 'Dept. of Freshmen Engineering – Chemistry, M. Kumarasamy College of Engineering, Karur',
    date: '22 August 2026',
    badge: 'National Finalist',
    certificateImage: '/certificates/science-sparkathon-2026.png',
    summary: 'Participated in the National Level Interdisciplinary Science Innovation Challenge exploring sustainable electro-chemical systems and sensor applications.',
  },
  {
    id: 'project-exhibition-26',
    title: "Participant – Project Exhibition '26",
    subtitle: 'National Science Day Celebration & Innovation Showcase',
    organization: 'M. Kumarasamy College of Engineering, Karur',
    date: '28 February 2026',
    topic: 'Smart Wealth Device Early Detect',
    badge: 'Innovator Showcase',
    certificateImage: '/certificates/project-exhibition-2026.png',
    summary: 'Demonstrated hardware prototype for "Smart Wealth Device Early Detect" focused on preventative telemetry and early fault detection.',
  },
  {
    id: 'eminence-association',
    title: 'Active Member – Eminence Association (ECE Department, MKCE)',
    subtitle: 'Departmental Student Leadership & Technical Operations',
    organization: 'Department of Electronics & Communication Engineering, MKCE, Karur',
    date: '2025 – Present',
    badge: 'Technical Leader',
    certificateImage: '/certificates/gencraft-2026-organiser.png',
    certificateTitle: "Certificate of Recognition — Student Organiser, Gencraft'26 (MAHTRIX Hackathon)",
    summary: "Served as a Student Organiser for Gencraft'26 (MAHTRIX Hackathon, Oct 2026) and assisted in organizing departmental technical symposiums, hands-on hardware workshops, and student engineering competitions within the ECE community.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'mine-deformation',
    title: 'NEURONEX — AI-Enabled Mine Subsidence Monitoring & Early Warning System',
    category: 'Hardware & IoT',
    badge: 'SIH 2026 Shortlisted · PS ID: SIH26025 · Team Neuronex',
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Pendulum Enclosure',
        src: '/assets/projects/neuronex-pendulum-enclosure.jpg',
        type: 'image' as const,
        width: 729,
        height: 690,
        caption: '80 mm In-House Dual-Axis Gravity Pendulum: stainless steel arms, brass bobs, diametric magnets & 14-bit AS5048A magnetic encoders (0.01° resolution, ±0.05° accuracy, zero thermal drift)',
      },
      {
        label: 'LoRa & Edge-AI System',
        src: '/assets/projects/neuronex-surface-lora-ai.jpg',
        type: 'image' as const,
        width: 765,
        height: 1024,
        caption: 'Surface & panel monitoring nodes above underground coal mine void transmitting displacement, tilt, vibration & crack data via LoRa to ESP32 AI/ML gateway (Normal / Warning / Critical)',
      },
      {
        label: 'In-House Sensor Schematic',
        src: '/assets/projects/mine-architecture.jpg',
        type: 'image' as const,
        width: 867,
        height: 445,
        blueprintInvert: true,
        caption: 'Detailed orthogonal pendulum geometry showing 80 mm frame, diametric magnet coupling, and dual AS5048A boards',
      },
      {
        label: 'Impact & Node Mesh',
        src: '/assets/projects/neuronex-impact-overview.jpg',
        type: 'image' as const,
        width: 958,
        height: 799,
        caption: 'System impact overview: early subsidence warning, ~₹20k target cost node, large-area offline LoRa coverage, and real-time mine risk dashboard',
      },
      {
        label: 'Team NEURONEX',
        src: '/assets/projects/neuronex-badge.jpg',
        type: 'image' as const,
        width: 1200,
        height: 562,
        caption: 'Team NEURONEX — Ideas · Sensors · Impact (Smart India Hackathon 2026 · PS ID: SIH26025)',
      },
    ],
    stack: ['ESP32', 'LoRa (5–15 km)', 'AS5048A 14-Bit Encoder', 'Dual-Axis Pendulum', 'Telescopic Joint Meter', 'Wire Extensometer', 'Edge AI Classification', 'Solar + Supercapacitor'],
    summary:
      'SIH 2026 shortlisted hardware architecture (PS ID: SIH26025, Team Neuronex): fixed solar + supercapacitor ESP32 nodes fusing a custom 0.01° dual-axis AS5048A pendulum, vibration sensing, and wire extensometer over offline LoRa (5–15 km) to an edge-AI mine risk dashboard (~₹20k target node cost).',
    highlights: [
      'Custom 80 mm Dual-Axis Gravity Pendulum + AS5048A (14-bit): 0.01° resolution, ±0.05° accuracy, and zero silicon thermal drift paired with vibration sensing, telescopic joint meter & wire extensometer',
      'Offline LoRa Telemetry (5–15 km) & Edge-AI Classification: ESP32 base station classifies Normal, Vehicle, Watch & Critical states on a live map view with siren, strobe & local alerts',
      'Solar + Battery + Supercapacitor Stage (~₹20,000 target cost): Designed for autonomous continuous monitoring without internet/cellular dependency (proposed/prototype stage prior to full mine deployment)',
    ],
    caseStudy: {
      courseOrCode: 'SIH 2026 Shortlisted · PS ID: SIH26025 · Team Neuronex',
      dimensionsOrSpec: 'Target Node Cost: ~₹20,000 · LoRa 5–15 km · Prototype / Pre-Mine Deployment',
      scopeTitle:
        'Development of an AI-enabled Low Cost Real Time Mine Subsidence Monitoring, Prediction and Early Warning System for Underground Coal Mines in India',
      architecture: [
        {
          stage: 'Surface & Panel Fixed Nodes',
          detail: 'Fixed ESP32 nodes installed at set intervals above underground coal mine panels continuously sample displacement, tilt, vibration, temperature, moisture, and crack opening.',
        },
        {
          stage: 'In-House Pendulum & Crack Sensors',
          detail: '80 mm gravity-referenced dual-axis pendulum with stainless steel arms, brass bobs, and 14-bit AS5048A magnetic encoders (0.01° resolution, ±0.05° accuracy) fused with accelerometer/vibration sensor and telescopic joint meter / wire extensometer.',
        },
        {
          stage: 'Offline LoRa Mesh & Base Station',
          detail: 'Solar + battery + supercapacitor power stage sustains nodes in zero-internet zones, streaming multi-sensor telemetry over 5–15 km LoRa links to an ESP32 collector.',
        },
        {
          stage: 'Edge-AI Gateway & 4-Tier Alerts',
          detail: 'AI decision matrix fuses multi-sensor streams to classify Normal, Vehicle, Watch, and Critical events on a live spatial mine map dashboard, driving local displays, strobes, and sirens.',
        },
      ],
      testResults: {
        title: 'Validation Status & Literature Comparison (Prototype Design vs. Full Mine Deployment)',
        columns: ['Benchmark / Scope', 'Measured / Spec', 'Engineering & Deployment Status'],
        rows: [
          {
            condition: 'System Readiness (Current Stage)',
            reading: 'Proposed + Prototype Hardware Design',
            outcome: 'Custom pendulum geometry, ESP32/LoRa architecture & risk logic shortlisted at MKCE SIH 2026; live underground coal mine field deployment pending trials & datasets.',
          },
          {
            condition: 'Paper 1 (Satellite InSAR Radar)',
            reading: 'Periodic (6–12 Days)',
            outcome: 'Large revisit blind spots between passes; NEURONEX provides continuous real-time surface/panel sensing.',
          },
          {
            condition: 'Paper 2 & 3 (Scheduled / FBG Optical)',
            reading: 'Scheduled / High CapEx Fiber',
            outcome: 'Costly optical interrogators or intermittent scans; NEURONEX targets ~₹20k modular autonomous nodes.',
          },
          {
            condition: 'Paper 4 (Deep Borehole Anchor)',
            reading: 'Manual Logging (5–10 min)',
            outcome: 'Requires risky manual underground checks; NEURONEX automates wireless telemetry & Normal/Vehicle/Watch/Critical alerting.',
          },
        ],
      },
      resources: {
        totalCost: '~₹20,000 Target Node Cost',
        items: [
          { category: 'Node Controller & Radio', item: 'ESP32 MCU + Long-Range LoRa Module', specOrCost: '5–15 km offline link, zero internet required' },
          { category: 'In-House Tilt Inclinometer', item: '80 mm Dual-Axis Gravity Pendulum + AS5048A', specOrCost: '14-bit magnetic encoder · 0.01° res · ±0.05° acc' },
          { category: 'Crack & Vibration Fusion', item: 'Telescopic Joint Meter + Wire Extensometer + Vib/Temp/Moisture', specOrCost: 'Multi-parameter rock displacement & blast filtering' },
          { category: 'Autonomous Power Stage', item: 'Solar Panel + Battery + Supercapacitor', specOrCost: 'Burst-capable energy storage for low maintenance' },
          { category: 'Base Station & Alerts', item: 'ESP32 Gateway + Edge AI Risk Matrix + Map Dashboard + Siren/Strobe', specOrCost: 'Normal / Vehicle / Watch / Critical classification' },
        ],
      },
      obstacles: [
        {
          stage: 'Blasting & Vehicle Vibration False Alarms',
          detail: 'Heavy mine haulage, drilling, and scheduled blasting inject strong ground vibrations; multi-sensor AI fusion correlates vibration spikes against pendulum tilt and crack extensometers to separate Vehicle/blast transients from true subsidence.',
        },
        {
          stage: 'Rock & Tunnel LoRa Signal Blockage',
          detail: 'Overburden strata, moisture, and underground tunnel geometry attenuate wireless links; nodes are positioned above mine panels using long-range LoRa (5–15 km budget) and repeatable hops without depending on cellular towers.',
        },
        {
          stage: 'Dust, Moisture & Harsh Environment Drift',
          detail: 'Coal dust, humidity, and aging corrupt conventional MEMS inclinometers; contactless AS5048A magnetic encoding isolated inside an 80 mm sealed enclosure removes silicon thermal zero-drift.',
        },
        {
          stage: 'Continuous Sensing Battery Drain',
          detail: 'Constant polling and RF transmission exhaust field batteries quickly; solar charging paired with a battery + supercapacitor buffer and periodic duty-cycled telemetry reduces maintenance intervals.',
        },
        {
          stage: 'Limited Real-Mine AI Training Data',
          detail: 'Because full-scale active coal mine instrumentation has not yet been deployed, site-specific labeled failure data is scarce; models currently rely on prototype characterization and literature priors pending field logs.',
        },
      ],
    },
    iconName: 'Radio',
  },
  {
    id: 'milkscan-ai',
    title: 'Automated Portable Milk Quality & Adulteration Detection System (MilkScan AI)',
    category: 'Hardware & IoT',
    badge: "1st Prize Winner · WHIZZHACK'26 (ESEC)",
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Sensor Chamber',
        src: '/assets/projects/milkscan-chamber.jpg',
        type: 'image',
        width: 465,
        height: 509,
        caption: 'Portable multi-sensor dairy screening enclosure with pH probe, sample chamber, and local readout',
      },
      {
        label: '3D Enclosure',
        src: '/assets/projects/milkscan-3d-enclosure.jpg',
        type: 'image',
        width: 1188,
        height: 769,
        caption: '3D Perspective & Orthographic Layout (40 cm × 25 cm × 20 cm hard board/MDF chassis with aluminium foil insulation, 20×4 I2C LCD & Start/Next buttons)',
      },
      {
        label: '3D Cutaway',
        src: '/assets/projects/milkscan-3d-cutaway.jpg',
        type: 'image',
        width: 1024,
        height: 762,
        caption: 'Internal cutaway showing isolated milk sample chamber, servo-actuated multi-probe assembly, and ESP32 prototyping compartment',
      },
      {
        label: 'Block Diagram (Fig. 1)',
        src: '/assets/projects/milkscan-block-diagram.jpg',
        type: 'image',
        width: 1242,
        height: 720,
        caption: 'FIG. 1 Overall System Block Diagram: Multi-sensor & chemical adulterant sensing feeding ESP32 analysis, Blynk Cloud, SIM800L & local buzzer',
      },
      {
        label: 'Schematic (Fig. 2)',
        src: '/assets/projects/milkscan-schematic.jpg',
        type: 'image',
        width: 1249,
        height: 697,
        caption: 'FIG. 2 ESP32 DevKit V1 Schematic & Driver Interfacing: DS18B20, pH (GPIO34), Turbidity (GPIO35), Conductivity (GPIO32), BTS7960 DC Pump, Relay & SIM800L',
      },
    ],
    stack: ['ESP32 DevKit V1', 'DS18B20', 'pH / Turbidity / Conductivity', 'BTS7960 Driver', '12V Pump & Relay', 'SIM800L GSM', '20×4 I2C LCD', 'Blynk Cloud'],
    summary:
      'Automated portable ESP32 DevKit V1 dairy quality analyzer (40 × 25 × 20 cm) combining multi-sensor & chemical adulteration screening with BTS7960 pump fluid handling, 20×4 LCD UI, SIM800L SMS alerts, and Blynk cloud logging.',
    highlights: [
      'Engineered within a competitive 12-hour build sprint at WHIZZHACK’26 (ESEC), securing 1st Prize in Hardware Track',
      'Multi-parameter sensor array (DS18B20 temperature, pH GPIO34, turbidity GPIO35, conductivity GPIO32) targeting Fat, SNF, Density, Urea, Sucrose, and Detergent checks',
      'Automated BTS7960 H-bridge 12V DC sample pump & active-LOW relay water-flush pump with 20×4 I2C LCD, GPIO27 buzzer, SIM800L GSM, and Blynk Cloud',
    ],
    caseStudy: {
      courseOrCode: 'WHIZZHACK’26 · 1st Prize Hardware Track',
      dimensionsOrSpec: '40 cm (L) × 25 cm (W) × 20 cm (H) · Hard Board / MDF + Aluminium Foil Insulation',
      scopeTitle: 'An Automated Portable System and Method for Real-Time Analysis and Detection of Milk Quality and Adulteration',
      architecture: [
        {
          stage: 'Mechanical & 3D Chassis',
          detail: 'Dual-compartment 40 cm × 25 cm × 20 cm aluminium-foil-insulated MDF housing with recessed 20×4 I2C LCD, Start/Next tactile buttons, hinged top electronics cover, and isolated sample bay.',
        },
        {
          stage: 'Multi-Sensor & Adulterant Array',
          detail: 'ESP32 DevKit V1 acquires DS18B20 digital temperature plus analog pH (GPIO34), turbidity (GPIO35), and conductivity (GPIO32) to classify Fat, SNF, Density, and chemical adulterants (Urea, Sucrose, Detergent).',
        },
        {
          stage: 'Fluid Handling & Actuation',
          detail: 'Motor/servo probe lowering assembly paired with PWM-driven BTS7960 12V DC sample pump and an active-LOW relay switching a 12V water flush pump.',
        },
        {
          stage: 'Alerts, GSM & Cloud Telemetry',
          detail: 'Calibration & record database runs locally with immediate 20×4 LCD verdicts, GPIO27 buzzer alarm, SIM800L (4V rail) SMS alerts, and Blynk Cloud remote sync.',
        },
      ],
      testResults: {
        title: 'System Verification & Functional Architecture Blocks',
        columns: ['Subsystem', 'Interface / Spec', 'Operational Role'],
        rows: [
          {
            condition: 'Physical Sensing & Temp',
            reading: 'DS18B20 (DATA) + pH (GPIO34)',
            outcome: 'Thermal-compensated acidity & composition profiling inside sample cup',
          },
          {
            condition: 'Optical & Ionic Screening',
            reading: 'Turbidity (GPIO35) + Conductivity (GPIO32)',
            outcome: 'Detects dilution, particulates, salts, urea, sucrose, and detergent anomalies',
          },
          {
            condition: 'Sample & Flush Handling',
            reading: 'BTS7960 PWM + Active-LOW Relay (12V)',
            outcome: 'Automated milk intake, chamber transfer, and post-test water rinse cycle',
          },
          {
            condition: 'Operator & Remote Alerts',
            reading: '20×4 I2C LCD + GPIO27 Buzzer + SIM800L + Blynk',
            outcome: 'Pass/adulteration readout on device, audible warning, SMS & cloud record sync',
          },
        ],
      },
      resources: {
        items: [
          { category: 'Controller', item: 'ESP32 DevKit V1 + Prototyping Bay', specOrCost: 'Wi-Fi + multi-ADC (GPIO32/34/35), I2C, UART' },
          { category: 'Sensing Probes', item: 'DS18B20, pH, Turbidity & Conductivity', specOrCost: 'Quality & Urea / Sucrose / Detergent screening' },
          { category: 'Fluid Drivers', item: 'BTS7960 DC Driver & 12V Relay + Pumps', specOrCost: 'PWM DC sample pump + active-LOW water flush pump' },
          { category: 'UI & Telemetry', item: '20×4 I2C LCD, Start/Next, Buzzer, SIM800L', specOrCost: 'SDA/SCL local UI, GPIO27 buzzer, 4V GSM & Blynk Cloud' },
          { category: 'Power & Chassis', item: '12V DC Regulated Rail + 40×25×20 cm Box', specOrCost: 'Hard board/MDF with aluminium foil thermal shield' },
        ],
      },
      obstacles: [
        {
          stage: 'Laboratory Delays vs Field Screening',
          detail: 'Replaced centralized chemical lab assays with a portable 40 × 25 × 20 cm countertop system operated directly via Start/Next push buttons.',
        },
        {
          stage: 'Wet Chamber vs Electronics Isolation',
          detail: 'Separated the insulated sample container and servo/probe bay from the ESP32 and BTS7960 compartment using sealed cabling and an automated 12V water flush pump.',
        },
        {
          stage: 'Off-Grid Alert Reliability',
          detail: 'Combined local 20×4 LCD and buzzer alerts with a dedicated 4V-supplied SIM800L GSM link and Blynk Cloud dashboard so collection centers work reliably without stable Wi-Fi.',
        },
      ],
    },
    iconName: 'Activity',
  },
  {
    id: 'seedvault-iot',
    title: 'Bio-Preservation System for Agricultural Seed Stocks (SeedVault)',
    category: 'Hardware & IoT',
    badge: 'ECB1212 Design Thinking · ₹2,830 BOM',
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Hardware Chamber',
        src: '/assets/projects/seedvault-chamber.jpg',
        type: 'image',
        width: 980,
        height: 721,
        caption: 'Live ESP32 closed-loop chamber with Peltier cooling, heatsink/fan, 2-channel relay, load cell, moisture sensor, and MQ-135 gas sensor',
      },
      {
        label: '3D System Layout',
        src: '/assets/projects/seedvault-3d-layout.jpg',
        type: 'image',
        width: 1400,
        height: 875,
        caption: 'Smart Seed Storage System 3D layout showing seed chamber, DHT11, MQ-135, capacitive moisture tray, HX711 load cell, Peltier cold plate, ESP32, and relay module',
      },
      {
        label: 'Circuit Diagram',
        src: '/assets/projects/seedvault-schematic.jpg',
        type: 'image',
        width: 1024,
        height: 469,
        caption: 'ESP32 pinout schematic: MQ-135 (GPIO32/33), HX711 (GPIO13/14), DHT11, Capacitive Moisture, 0.96" I2C OLED, and 2-Channel Relay (GPIO5/17) driving Peltier & 12V Fan',
      },
      {
        label: 'OLED: Sensor Trial',
        src: '/assets/projects/seedvault-oled-sensors.jpg',
        type: 'image',
        width: 306,
        height: 337,
        caption: 'Paddy trial OLED readout: Temp 29.7°C (Target 18°C), Humidity 67.6%, Seed Moist 0.0%, MQ-135 Gas 304 raw, Peltier P:1 & Fan F:1 active',
      },
      {
        label: 'OLED: Viability',
        src: '/assets/projects/seedvault-oled-viability.jpg',
        type: 'image',
        width: 281,
        height: 301,
        caption: 'Paddy trial longevity screen: Est Life 3.15 mo vs Ref Life 12.0 mo, SDI 3.81, TF 1.92, MC Loss 11.0% under closed-loop USB mode',
      },
    ],
    stack: ['ESP32', 'DHT11', 'MQ-135', 'Capacitive Moisture', 'Load Cell + HX711', 'Peltier + 12V Fan', '2-Channel Relay', '0.96" I2C OLED', 'Python Flask'],
    summary:
      'Closed-loop ESP32 bio-preservation chamber (₹2,830 BOM) monitoring temperature, humidity, MQ-135 gas, moisture, and weight to automate Peltier cooling and predict seed viability.',
    highlights: [
      'Paddy seed trial validated at 29.7°C chamber (18.0°C target), 67.6% RH, 304 raw MQ-135 gas, SDI 3.81, and 3.15 mo estimated storage life (12.0 mo reference)',
      'Multi-sensor ESP32 closed-loop control automatically engaging Peltier cooling and 12V circulation fan via a 2-channel relay (GPIO5 & GPIO17)',
      'Built working ESP32 bio-preservation hardware unit with ₹2,830 total prototype BOM and live PythonAnywhere cloud telemetry dashboard',
    ],
    caseStudy: {
      courseOrCode: 'ECB1212 — Design Thinking',
      dimensionsOrSpec: 'Prototype Cost: ₹2,830 · Peltier + ESP32 Closed-Loop Chamber',
      scopeTitle:
        'Adaptive Multi-Parameter Bio-Preservation Method for Agricultural Seed Stocks Using Predictive Viability Modeling and Closed-Loop Environmental Regulation',
      architecture: [
        {
          stage: 'Multi-Parameter Sensor Suite',
          detail: 'DHT11 (chamber temperature & humidity), MQ-135 (AO GPIO32 / DO GPIO33 respiratory gas), Capacitive Moisture Sensor on seed tray, and Load Cell + HX711 (DT GPIO14 / SCK GPIO13) for mass/moisture tracking.',
        },
        {
          stage: 'ESP32 Closed-Loop Thermal Actuation',
          detail: 'ESP32 evaluates real-time crop target thresholds (e.g., 18.0°C for Paddy) and drives a 2-Channel Relay (IN1 GPIO5, IN2 GPIO17) to toggle the Peltier cold plate and 12V heatsink fan.',
        },
        {
          stage: 'Predictive Viability & Edge UI',
          detail: 'Computes Seed Deterioration Index (SDI), Temperature Factor (TF), and estimated vs. reference shelf life for live display on the 0.96" I2C OLED and Wi-Fi web monitoring interface.',
        },
      ],
      testResults: {
        title: 'Experimental Telemetry — Paddy Seed Reference Trial',
        columns: ['Parameter', 'Measured / Target', 'Control & Viability Action'],
        rows: [
          {
            condition: 'Chamber Temperature',
            reading: '29.7°C (Target: 18.0°C)',
            outcome: 'Exceeded safe threshold; Peltier (P:1) & Fan (F:1) automatically activated',
          },
          {
            condition: 'Relative Humidity',
            reading: '67.6% RH',
            outcome: 'Monitored continuously to prevent fungal spore germination',
          },
          {
            condition: 'Air Quality (MQ-135)',
            reading: '304 raw',
            outcome: 'Established baseline respiratory gas tracking inside sealed box',
          },
          {
            condition: 'Seed Deterioration Index (SDI)',
            reading: '3.81 (TF: 1.92 · MC Loss: 11.0%)',
            outcome: 'Quantifies accelerated biological aging at elevated ambient heat',
          },
          {
            condition: 'Estimated Storage Life',
            reading: '3.15 mo (Ref Life: 12.0 mo)',
            outcome: 'Predicts remaining viability window; extends toward 12.0 mo as cooling stabilizes',
          },
        ],
      },
      resources: {
        totalCost: '₹2,830 Total Prototype Cost',
        items: [
          { category: 'Controller & UI', item: 'ESP32 (₹400) + 0.96" OLED (₹180)', specOrCost: '₹580' },
          { category: 'Environmental Sensors', item: 'DHT11 (₹100) + MQ-135 (₹180) + Capacitive Moisture (₹150)', specOrCost: '₹430' },
          { category: 'Mass Sensing', item: 'Load Cell (₹200) + HX711 Module (₹100)', specOrCost: '₹300' },
          { category: 'Cooling & Relay', item: '2-Channel Relay (₹120) + Peltier Module (₹250) + 12V Fan (₹150)', specOrCost: '₹520' },
          { category: 'Power & Enclosure', item: 'Power Supply & Buck Converter (₹500) + Storage Box & Wiring (₹500)', specOrCost: '₹1,000' },
        ],
      },
      obstacles: [
        {
          stage: 'Manual Storage Inspection Gaps',
          detail: 'Conventional seed containers rely on manual periodic checks, leaving temperature and humidity surges undetected until germination rates collapse.',
        },
        {
          stage: 'Heat, Humidity & Fungal Spoilage',
          detail: 'Ambient heat (29.7°C) and elevated humidity (67.6%) drive SDI to 3.81 and cut Paddy longevity down toward 3.15 months without active Peltier cooling.',
        },
        {
          stage: 'Review & Farmer Feedback Trade-Offs',
          detail: 'Design review feedback praised the automated cooling loop and ₹2,830 cost ceiling while identifying higher-accuracy moisture calibration, threshold alerts, and simpler UX as next-iteration priorities.',
        },
      ],
    },
    liveLink: 'https://giridharuns2007.pythonanywhere.com',
    iconName: 'Sprout',
  },
  {
    id: 'analog-fan-regulator',
    title: 'Temperature-Controlled Automatic Fan Speed Regulator (Zero-MCU)',
    category: 'Analog Electronics',
    badge: 'ECB1204 Analog IC · 100% Hardware PWM · SDG 7 & 9',
    githubUrl: 'https://github.com/giridharun72-tech/Analog-Fan-Speed-Regulator',
    media: [
      {
        label: 'Prototype Exterior',
        src: '/assets/projects/analog-fan-front.jpg',
        type: 'image',
        width: 1024,
        height: 368,
        caption: '12V brushless DC cooling fan enclosure with passive Arduino Uno R3 + 0.96" I2C OLED thermal status display',
      },
      {
        label: 'Soldered Dot-PCB',
        src: '/assets/projects/analog-fan-pcb.jpg',
        type: 'image',
        width: 153,
        height: 470,
        caption: 'Pure analog LM35 + LM358 + NE555 PWM + IRFZ44N MOSFET stage hand-soldered on dot-PCB with 1N4007 flyback diode',
      },
      {
        label: 'Block Diagram',
        src: '/assets/projects/analog-fan-block-diagram.jpg',
        type: 'image',
        width: 1024,
        height: 572,
        caption: 'System Block Diagram: 12V 2A rail, LM2596 +5V sensor rail, 0.27V reference divider, LM35, LM358 comparator, NE555 1kHz PWM, IRFZ44N MOSFET & 12V fan',
      },
      {
        label: 'Circuit Schematic',
        src: '/assets/projects/analog-fan-schematic.jpg',
        type: 'image',
        width: 1400,
        height: 694,
        caption: 'Complete 5-Stage Circuit Schematic: +12V->5V Power Stage, LM35 Sensor, LM358 Pre-Amp (Rf = 94 kΩ), NE555 Triangle Ramp, LM358 Comparator + IRFZ44N Driver',
      },
    ],
    stack: ['LM35DZ (+10 mV/°C)', 'LM358N Dual Op-Amp', 'NE555P Timer', 'IRFZ44N MOSFET', '1N4007 Flyback', 'LM2596 / LM7805', 'Arduino Uno + SSD1306 (Passive)'],
    summary:
      '100% autonomous analog closed-loop PWM controller (LM35, LM358 Rf = 94 kΩ, NE555 triangle ramp, IRFZ44N MOSFET) with hardware manual override and passive Arduino + OLED telemetry.',
    highlights: [
      'Pure analog closed-loop control scaling LM35 (+10 mV/°C) via LM358 (Rf = 94 kΩ, 1.67 V–3.33 V) against an NE555 ramp to drive an IRFZ44N MOSFET (RDS(on) ≈ 17.5 mΩ)',
      'Zero-latency switching with 1N4007 flyback protection and a 2-pin emergency gate-pull-down push button override',
      'Verified across Ambient Standby (< 30.0°C / 0% duty / ROOM: COOL), Thermal Acceleration (≥ 30.0°C / ROOM: HOT), and Manual Override (FAN: OFF)',
    ],
    caseStudy: {
      courseOrCode: 'ECB1204 — Analog Integrated Circuit (Nov 2026)',
      dimensionsOrSpec: '12V 2A Main Rail · +5V Sub-Rail · Rf = 94 kΩ · RDS(on) ≈ 17.5 mΩ',
      architecture: [
        {
          stage: 'Sensing & Pre-Amplifier Stage',
          detail: 'LM35DZ (+10 mV/°C on regulated +5V sub-rail) feeds LM358 (1/2) non-inverting amplifier with Rf = 94 kΩ (2 × 47 kΩ) and 10 kΩ trimpot scaling thermal voltage to 1.67 V–3.33 V.',
        },
        {
          stage: 'Triangle Ramp & PWM Comparator',
          detail: 'NE555P astable oscillator (10 nF / 0.1 µF) generates a continuous triangle ramp at Pin 6 compared against the amplified LM35 signal in LM358 (2/2) to modulate PWM duty cycle smoothly.',
        },
        {
          stage: 'MOSFET Power Stage & Protection',
          detail: 'IRFZ44N N-channel power MOSFET (55V, 49A, RDS(on) ≈ 17.5 mΩ) switches the 12V brushless DC fan low-side across a 1 kΩ gate resistor, shielded by a 1N4007 flyback diode.',
        },
        {
          stage: 'Manual Override & Passive Telemetry',
          detail: '2-pin push button shorts the MOSFET gate to GND (after the 1 kΩ resistor) for instant stop; an isolated Arduino Uno R3 samples A0 & D2 (via 10 kΩ / 4.7 kΩ divider stepping 10.5 V down to 3.36 V) to update the SSD1306 OLED.',
        },
      ],
      testResults: {
        title: 'Experimental Operating States (Table 9.2)',
        columns: ['Condition', 'Sensor Temp / Input', 'OLED Status & Fan State'],
        rows: [
          {
            condition: 'Ambient Standby',
            reading: '< 30.0°C',
            outcome: 'ROOM: COOL · OFF (0% PWM Duty / 0 RPM)',
          },
          {
            condition: 'Thermal Acceleration',
            reading: '≥ 30.0°C',
            outcome: 'ROOM: HOT · Active Proportional PWM Speed Scaling',
          },
          {
            condition: 'Manual Override',
            reading: 'Any Temp (Pin D2 LOW)',
            outcome: 'FAN: OFF · Instantly Halted (0V MOSFET Gate)',
          },
        ],
      },
      resources: {
        items: [
          { category: 'Active Analog ICs', item: 'LM35DZ, LM358N, NE555P', specOrCost: 'Sensor (+4–30V), Dual Op-Amp (+3–32V), Timer (up to 200 mA)' },
          { category: 'Power Devices', item: 'IRFZ44N MOSFET + 1N4007 Diode', specOrCost: '55V / 49A / 17.5 mΩ low-side switch + flyback clamp' },
          { category: 'Passives & Power', item: 'LM2596/LM7805, 2×47 kΩ (94 kΩ), 10 kΩ/4.7 kΩ, Trimpot', specOrCost: '5V regulation, gain tuning, divider & ramp C3 (0.1 µF)' },
          { category: 'Actuator & Override', item: '12V Brushless DC Fan + 2-Pin Push Button', specOrCost: '0–16,000 RPM cooling load & instant emergency cutoff' },
          { category: 'Telemetry & Firmware', item: 'Arduino Uno R3 + 0.96" SSD1306 OLED + Arduino IDE', specOrCost: 'Wire.h, Adafruit_GFX/SSD1306 passive monitor (A0, D2, 0x3C)' },
        ],
      },
      obstacles: [
        {
          stage: 'Continuous Full-Speed Fan Wastage',
          detail: 'Fixed full-speed fans cause constant acoustic noise, bearing wear, and wasted power; proportional PWM runs silently at 0% duty below 30.0°C.',
        },
        {
          stage: 'Relay Arcing & PCB Thermal Shock',
          detail: 'Binary electromechanical thermostat relays suffer contact arcing, high inrush surges, and abrupt thermal cycling; linear/PWM IRFZ44N switching eliminates relay fatigue.',
        },
        {
          stage: 'MCU Boot Latency & Inductive EMI',
          detail: 'Direct microcontroller fan control risks firmware crashes, boot delays, and motor EMI resets; keeping actuation 100% analog preserves fail-safe operation while decoupling Arduino telemetry behind a 10 kΩ / 4.7 kΩ divider.',
        },
      ],
    },
    iconName: 'Gauge',
  },
  {
    id: 'smartbus-transit',
    title: 'SmartBus – Real-Time Public Transit Tracking & Booking Platform',
    category: 'Full-Stack & Cloud',
    badge: 'EGB1201 Java Programming · Spring Boot & WebSockets',
    githubUrl: 'https://github.com/giridharun72-tech/smartbus',
    media: [
      {
        label: 'Landing & Solution UI',
        src: '/assets/projects/smartbus-ui.jpg',
        type: 'image',
        width: 920,
        height: 909,
        caption: 'SmartBus landing interface with chronological time search, live BCU status counter, and commuter solution matrix',
      },
      {
        label: 'System Architecture',
        src: '/assets/projects/smartbus-architecture.jpg',
        type: 'image',
        width: 605,
        height: 826,
        caption: '4-tier Java architecture: Driver Smartphone Geolocation API -> Spring Boot REST/STOMP/Haversine Engine -> MySQL 8.0 -> Leaflet.js Commuter UI',
      },
      {
        label: 'Passenger Dashboard',
        src: '/assets/projects/smartbus-passenger.jpg',
        type: 'image',
        width: 1400,
        height: 692,
        caption: 'Commuter portal (Universal Passenger ID PB2026001001) showing active Bus 21A ticket, 1.8 km / 7 min live ETA, nearest stop, and PDF/QR actions',
      },
      {
        label: 'BCU Control Center',
        src: '/assets/projects/smartbus-bcu.jpg',
        type: 'image',
        width: 1400,
        height: 623,
        caption: 'Bus Control Unit (BCU) monitoring 10 buses, 5s GPS heartbeat checks (>30s timeout -> GPS_SIGNAL_LOST), manual mode trigger, and Forgot-Phone lookup',
      },
      {
        label: 'Driver Console',
        src: '/assets/projects/smartbus-driver.jpg',
        type: 'image',
        width: 1400,
        height: 527,
        caption: 'Driver smartphone console (Bus 21A) for HTML5 A-GPS sharing, QR/Ticket #/Passenger ID verification, delay/breakdown alerts, and manual override',
      },
      {
        label: 'Admin & Revenue',
        src: '/assets/projects/smartbus-admin.jpg',
        type: 'image',
        width: 1326,
        height: 925,
        caption: 'Administrator operations portal tracking daily revenue (Rs. 25.0), confirmed bookings, and live Running / Delay / Cancel Service overrides',
      },
    ],
    stack: ['Java 17/21', 'Spring Boot', 'Spring Data JPA', 'STOMP WebSockets', 'MySQL 8.0', 'Leaflet.js', 'HTML5 Geolocation'],
    summary:
      'Full-stack Java Spring Boot transit tracking and ticketing platform using driver smartphone A-GPS telemetry, Haversine ETA prediction, STOMP WebSockets, and BCU signal-loss fallback.',
    highlights: [
      'Eliminates external vehicle GPS boxes via HTML5 Geolocation (navigator.geolocation.watchPosition) streaming JSON to POST /api/v1/telemetry/mobile-update',
      'Haversine spherical ETA engine in SpatialComputationUtil (EARTH_RADIUS_KM = 6371.0, 15.0 km/h traffic fallback) pushed sub-500ms over STOMP /ws-smartbus',
      'Multi-role Passenger, Driver, BCU Control (>30s GPS heartbeat timeout & manual fallback), and Admin portal with QR/Ticket/Passenger ID verification',
    ],
    caseStudy: {
      courseOrCode: 'EGB1201 — Java Programming · Dept. of ECE, MKCE',
      dimensionsOrSpec: 'Spring Boot + MySQL 8.0 + STOMP /ws-smartbus · Team: Giridharun S, Kaniskhar N, Kavin B',
      scopeTitle: 'Real-Time Public Transport Arrival Prediction Using GPS and Data Analytics',
      architecture: [
        {
          stage: 'Driver Mobile Telemetry (HTML5 Geolocation)',
          detail:
            'Driver smartphone runs navigator.geolocation.watchPosition (enableHighAccuracy: true, timeout: 5000 ms), converting speed from m/s to km/h and POSTing JSON (busId, driverId, latitude, longitude, speed, heading, timestamp) to /api/v1/telemetry/mobile-update.',
        },
        {
          stage: 'Java Spring Boot Controller, Service & Spatial Engine',
          detail:
            'MobileTelemetryController delegates MobileTelemetryDTO to BusTrackingService (@Transactional with @Async thread-pool ingestion), invoking SpatialComputationUtil (EARTH_RADIUS_KM = 6371.0, MIN_SPEED_THRESHOLD_KMPH = 15.0) to compute spherical Haversine distance and dynamic stop ETA.',
        },
        {
          stage: 'STOMP WebSockets & MySQL 8.0 Persistence',
          detail:
            'Spring Data JPA / Hibernate persists Bus, Route, BusStop, and TelemetryLog records in MySQL 8.0 while SimpMessagingTemplate broadcasts sub-500 ms coordinate and ETA frames from /ws-smartbus to /topic/bus-updates/{busId}.',
        },
        {
          stage: 'Passenger, BCU, Driver & Admin Portals',
          detail:
            'Leaflet.js commuter UI supports visual seat selection and QR/Ticket #/Passenger ID verification (including forgot-phone BCU lookup); BCU scans heartbeats every 5s to flag >30s timeouts and authorize driver Manual Location Update; Admin controls Running, Delay, and Cancel Service states.',
        },
      ],
      testResults: {
        title: 'Module Verification & Java Viva Review Summary',
        columns: ['Module / Java Concept', 'Implementation & Endpoint', 'Verified Behavior & Review Focus'],
        rows: [
          {
            condition: 'Mobile Telemetry Ingestion',
            reading: 'watchPosition -> POST /api/v1/telemetry/mobile-update',
            outcome: 'Streams high-accuracy driver A-GPS frames without external IoT hardware',
          },
          {
            condition: 'Haversine ETA Engine',
            reading: 'SpatialComputationUtil (R = 6371.0 km, min 15.0 km/h)',
            outcome: 'Calculates exact stop distances and prevents divide-by-zero / unrealistic ETAs in traffic',
          },
          {
            condition: 'STOMP Real-Time Broker',
            reading: 'WebSocketConfig /ws-smartbus -> /topic/bus-updates/{busId}',
            outcome: 'Animates Leaflet.js fleet markers and stop ETAs with <500 ms push updates',
          },
          {
            condition: 'BCU Heartbeat & Forgot-Phone',
            reading: '5s scan · >30s timeout -> GPS_SIGNAL_LOST + Passenger ID',
            outcome: 'Enables manual driver coordinate fallback and Passenger ID ticket verification',
          },
          {
            condition: 'Admin & OOP / Threading Viva',
            reading: 'DTO encapsulation, Collections/Streams, @Async, JPA @Transactional',
            outcome: 'Separates Controller-Service-Repository layers with atomic MySQL logging & revenue tracking',
          },
        ],
      },
      resources: {
        totalCost: '100% Software Telemetry (Zero Dedicated Vehicle Hardware)',
        items: [
          { category: 'Backend Runtime', item: 'JDK 17/21 + Spring Boot (Web, JPA/Hibernate, Validation)', specOrCost: 'Layered MVC + @Async' },
          { category: 'Real-Time Messaging', item: 'Spring WebSocket + STOMP + SockJS (/ws-smartbus)', specOrCost: '<500 ms broadcast' },
          { category: 'Relational Database', item: 'MySQL 8.0 + Spring Data JPA', specOrCost: 'Bus, Route, Stop & Logs' },
          { category: 'Frontend & Geo', item: 'HTML5 Geolocation API + Leaflet.js + Thymeleaf UI', specOrCost: 'OpenStreetMap tiles' },
        ],
      },
      obstacles: [
        {
          stage: 'Traffic Congestion Skewing Speed-Based ETAs',
          detail: 'Stop-and-go city traffic drops instantaneous speed near 0 km/h; fixed by enforcing a 15.0 km/h fallback floor (MIN_SPEED_THRESHOLD_KMPH) inside SpatialComputationUtil.',
        },
        {
          stage: 'Cellular Dead Zones & GPS Signal Drops',
          detail: 'Traditional apps freeze silently on lost GPS; solved with a 5s BCU heartbeat monitor flagging >30s timeouts as GPS_SIGNAL_LOST and authorizing Manual Location Update mode.',
        },
        {
          stage: 'Cost & Failure of External GPS Boxes',
          detail: 'Eliminated dedicated vehicle trackers, SIM wiring, and battery drain by running HTML5 Geolocation inside the driver smartphone browser.',
        },
        {
          stage: 'Passengers With Forgotten Phones',
          detail: 'Added universal verification so drivers and BCU operators can validate bookings via QR code, Ticket #, or permanent Passenger ID (e.g., PB2026001001).',
        },
      ],
    },
    iconName: 'Bus',
  },
  {
    id: 'olymbia-technologies',
    title: 'Olymbia Technologies – Enterprise IoT & Engineering Showcase',
    category: 'Full-Stack & Cloud',
    badge: 'Evoriea Skills Program · Live Web Build',
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Enterprise Landing UI',
        src: '/assets/projects/olymbia-ui.jpg',
        type: 'image',
        width: 1024,
        height: 539,
        caption: 'Olymbia Technologies campus visual & enterprise IoT showcase launched live at olympia.lovable.app during Day 3–4 of the Evoriea Skills program',
      },
      {
        label: 'Evoriea Certificate',
        src: '/certificates/evoriea-corporate-communication.png',
        type: 'image',
        width: 2924,
        height: 2053,
        caption: 'Certificate of Completion: Corporate Communication Mastery Program by Evoriea Skills (Bengaluru) awarded to Giridharun S (ECE B, MKCE)',
      },
    ],
    stack: ['React', 'Tailwind CSS', 'Lovable AI Cloud', 'Corporate Brand Presentation'],
    summary:
      'Live dream-company web platform (olymbia.lovable.app) shipped instead of a static PPT during Day 3–4 of the 1-week Corporate Communication Mastery Program (Evoriea Skills, Bengaluru) at MKCE — ECE B.',
    highlights: [
      'Went beyond a standard slide deck on Day 3–4 of Evoriea Skills by shipping a live interactive site (olymbia.lovable.app) with Lovable AI',
      'Produced cohesive dream-company visual identity assets: leadership portrait, business casual dress code poster, and the Olymbia Technologies campus visual',
      'Linked SeedVault live telemetry directly into the corporate showcase and completed the Evoriea Skills Corporate Communication Mastery Program',
    ],
    liveLink: 'https://olymbia.lovable.app',
    caseStudy: {
      courseOrCode: 'Corporate Communication Mastery Program · Evoriea Skills (Bengaluru)',
      dimensionsOrSpec: 'MKCE ECE B · Day 3–4 Dream-Company Live Build · olympia.lovable.app',
      scopeTitle: 'Dream-Company Brand Launch & Live Enterprise IoT Showcase Built With Lovable AI',
      architecture: [
        {
          stage: 'Live Web Delivery vs. Static PPT (Day 3–4)',
          detail:
            'Challenged to pitch a dream engineering company during Days 3–4 of the 1-week Evoriea Skills workshop at MKCE (ECE B), our team shipped an interactive React & Tailwind website at olympia.lovable.app using Lovable AI.',
        },
        {
          stage: 'Corporate Identity & Visual Collateral',
          detail:
            'Crafted consistent organizational assets supporting the pitch: executive leadership portrait, business casual dress code policy poster, and the Olymbia Technologies architectural campus hero visual.',
        },
        {
          stage: 'Hardware Ecosystem Integration',
          detail:
            'Connected the Olymbia enterprise navigation directly to live SeedVault environmental telemetry and embedded monitoring workflows to ground the corporate pitch in real hardware.',
        },
      ],
      testResults: {
        title: 'Program Deliverables & Presentation Verification',
        columns: ['Deliverable', 'Format & Tooling', 'Verified Outcome'],
        rows: [
          {
            condition: 'Dream-Company Showcase',
            reading: 'olymbia.lovable.app (React + Tailwind + Lovable AI)',
            outcome: 'Demonstrated live interactive product pages & SeedVault link in classroom pitch',
          },
          {
            condition: 'Brand & Policy Visuals',
            reading: 'Leadership portrait, business casual poster & campus render',
            outcome: 'Unified corporate tone across team presentation and digital portal',
          },
          {
            condition: 'Program Credential',
            reading: 'Evoriea Skills (Arun Sundar, Bengaluru) · MKCE ECE B',
            outcome: 'Awarded Certificate of Completion for Corporate Communication Mastery Program',
          },
        ],
      },
      resources: {
        totalCost: '1-Week Intensive · MKCE (ECE B) + Evoriea Skills',
        items: [
          { category: 'Web Platform', item: 'Lovable AI + React + Tailwind CSS', specOrCost: 'olymbia.lovable.app' },
          { category: 'Visual Collateral', item: 'Campus visual, leadership portrait & dress code poster', specOrCost: 'Day 3–4 Pitch Deck Replacement' },
          { category: 'Certification', item: 'Evoriea Skills (Arun Sundar, Bengaluru)', specOrCost: 'Verified Certificate' },
        ],
      },
      obstacles: [
        {
          stage: 'Standing Out Beyond Slide Decks Under Workshop Time Limits',
          detail:
            'Rapidly iterated layout copy, enterprise solution pillars, and live SeedVault navigation links using Lovable AI so the team could demo a deployed URL rather than static slides during Day 3–4 review.',
        },
      ],
    },
    iconName: 'Layers',
  },
];

export const ACADEMICS: AcademicRecord[] = [
  {
    degree: 'B.E. Electronics & Communication Engineering',
    institution: 'M. Kumarasamy College of Engineering (Autonomous)',
    location: 'Karur, Tamil Nadu',
    durationOrStatus: '2nd Year (Semester 3) · 2025 – 2029',
    scores: [
      { label: 'Semester 1', value: '8.24 CGPA' },
      { label: 'Semester 2', value: '8.12 CGPA' },
      { label: 'Cumulative CGPA', value: '8.18 CGPA', highlight: true },
    ],
    details: [
      'Register No.: 927625BEC076 · Bilingual Proficiency: English & Tamil',
      'Affiliated to Anna University, Chennai | Accredited by NAAC with A Grade and NBA',
      'Specializing in Embedded Microcontrollers, Analog Electronics, Signal Processing, and IoT Systems',
      'Active participant in technical symposiums, hackathons, and departmental initiatives',
    ],
  },
  {
    degree: 'Higher Secondary Certificate (HSC / Class 12)',
    institution: 'Cheran Matriculation Higher Secondary School',
    location: 'Punnam Chathiram, Karur, Tamil Nadu',
    durationOrStatus: 'Completed · 2025',
    scores: [
      { label: 'Aggregate Score', value: '461 / 600', highlight: true },
      { label: 'Percentage', value: '76.83%' },
    ],
    details: [
      'State Board Higher Secondary Examination',
      'Core focus on Physics, Chemistry, Mathematics, and Computer Science',
    ],
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC / Class 10)',
    institution: 'Cheran Matriculation Higher Secondary School',
    location: 'Punnam Chathiram, Karur, Tamil Nadu',
    durationOrStatus: 'Completed · 2023',
    scores: [
      { label: 'Aggregate Score', value: '437 / 500', highlight: true },
      { label: 'Percentage', value: '87.40%', highlight: true },
    ],
    details: [
      'Distinction in Science, Mathematics, and English foundational coursework',
    ],
  },
];

export const INTERNSHIP: InternshipRecord = {
  role: 'Internet of Things (IoT) Intern',
  organization: 'Codtech IT Solutions Private Limited',
  location: 'Hyderabad, Telangana (Remote / Virtual)',
  period: '10 June 2026 – 08 July 2026 (4 Weeks)',
  internId: 'CITS4432',
  status: 'Successfully Completed',
  recognitions: ['ISO 9001:2015', 'AICTE Recognized', 'MSME Registered', '#StartupIndia Certified'],
  remarks: 'Demonstrated strong dedication, technical skills, and a positive learning attitude throughout the internship.',
  certificateImage: '/assets/codtech.jpg',
  repos: [
    {
      label: 'Task 1 — Smart Plant Waterer System',
      url: 'https://github.com/giridharun72-tech/CODTECH-IT-Task1',
      wokwiUrl: 'https://wokwi.com/projects/466584271604107265',
      language: 'C++',
      description: 'ESP32 automated irrigation digital twin reading analog soil moisture (GPIO 34) to drive a relay-controlled water pump (GPIO 23) via threshold logic.',
    },
    {
      label: 'Task 2 — IoT Weather Station Protocols',
      url: 'https://github.com/giridharun72-tech/CODTECH-IT-Task2',
      wokwiUrl: 'https://wokwi.com/projects/466592433088880641',
      language: 'C++',
      description: 'ESP32 environmental telemetry node sampling a DHT22 sensor (GPIO 15) and streaming live readings to an I2C 16x2 LCD (GPIO 21/22) and UART serial logs.',
    },
    {
      label: 'Task 3 — Toxic Gas Leakage Safety Monitor',
      url: 'https://github.com/giridharun72-tech/Task-3-Gas-Leakage-Monitor',
      wokwiUrl: 'https://wokwi.com/projects/466594322664158209',
      language: 'C++',
      description: 'ESP32 industrial gas monitor polling analog gas levels (GPIO 34) to trigger an emergency LED (GPIO 23), siren buzzer (GPIO 25), and critical UART alerts.',
    },
    {
      label: 'Task 4 — Contactless Sanitizer Dispenser',
      url: 'https://github.com/giridharun72-tech/CODTECH-IT-Task4',
      wokwiUrl: 'https://wokwi.com/projects/466595755163935745',
      language: 'C++',
      description: 'Touchless ESP32 proximity system using an HC-SR04 ultrasonic sensor (GPIO 5/18) to run timed pump cycles (GPIO 23) with anti-flooding interlocks.',
    },
  ],
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'nptel-elite-esd',
    title: 'Electronic Systems Design: Hands-on Circuits and PCB Design with CAD Software',
    issuer: 'NPTEL Online Certification – ELITE (IIT Madras & MoE, Govt. of India)',
    periodOrDate: 'Jul–Oct 2026 (12 Week Course)',
    scoreOrDetails: 'Consolidated Score: 64% (ELITE Certification)',
    credentialId: 'NPTEL26EE187S257700372',
    credentialLabel: 'Roll Number',
    certificateImage: '/assets/nptel.jpg',
    pdfUrl: '/certificates/NOC26EE187S257700372.pdf',
    breakdown: [
      { label: 'Online Assignments', value: '25.00 / 25' },
      { label: 'Proctored Exam', value: '39.00 / 75' },
      { label: 'Candidates Enrolled', value: '5,148 Candidates' },
    ],
  },
  {
    id: 'top-engineers-ml',
    title: 'Python for Machine Learning Workshop',
    issuer: 'Top Engineers India (MIT Anna University Alumni Startup)',
    periodOrDate: '25 October 2025',
    scoreOrDetails: 'Venue: IIT Madras Research Park, Chennai, Tamil Nadu',
    credentialId: 'TOP 2025 104',
    credentialLabel: 'Certificate No.',
    certificateImage: '/certificates/top-engineers-ml-2025.png',
    breakdown: [
      { label: 'Workshop Venue', value: 'IIT Madras Research Park' },
      { label: 'Accreditation', value: 'ISO 9001:2015 / MSME' },
    ],
  },
  {
    id: 'mathworks-matlab-onramp',
    title: 'MATLAB Onramp',
    issuer: 'MathWorks Training Services',
    periodOrDate: '1 December 2026 (Self-Paced Online Training)',
    scoreOrDetails: 'Completion: 100% — Hands-on Engineering & Data Analysis',
    credentialId: '75eb3fd6-083e-4623-b4bd-6a5dfbdd5468',
    credentialLabel: 'Credential ID',
    pdfUrl: '/certificates/Matlab.cert.pdf',
    certificateUrl: 'https://matlabacademy.mathworks.com/progress/share/certificate.html?id=75eb3fd6-083e-4623-b4bd-6a5dfbdd5468',
    breakdown: [
      { label: 'Format', value: 'Self-Paced (2 Hours)' },
      { label: 'Core Modules', value: 'Vectors & Matrices, Array Calculations, Plots, Data Import' },
      { label: 'Environment', value: 'MATLAB Desktop, Editor & Function Calls' },
    ],
  },
  {
    id: 'evoriea-corporate-communication',
    title: 'Corporate Communication Mastery Program',
    issuer: 'Evoriea Skills (Bengaluru) · Conducted at MKCE (ECE B)',
    periodOrDate: '1-Week Intensive Workshop · Day 3–4 Dream Company Project',
    scoreOrDetails: 'Completed with live Lovable AI corporate web build (olymbia.lovable.app)',
    credentialId: 'GIRIDHARUN S · ECE B',
    credentialLabel: 'Awardee',
    certificateImage: '/certificates/evoriea-corporate-communication.png',
    breakdown: [
      { label: 'Facilitator', value: 'Arun Sundar · Evoriea Skills (Bengaluru)' },
      { label: 'Live Deliverable', value: 'Olymbia Technologies (olymbia.lovable.app)' },
      { label: 'Cohort & Institution', value: 'ECE B · M. Kumarasamy College of Engineering' },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Microcontrollers & Hardware',
    description: 'Embedded computation, radio frequency nodes, and prototyping',
    skills: [
      { name: 'ESP32' },
      { name: 'ESP32-S3' },
      { name: 'NodeMCU ESP8266' },
      { name: 'Arduino Uno R3' },
      { name: 'LoRa Modules (SX1276/78)' },
      { name: 'Dot PCB Prototyping & Soldering' },
    ],
  },
  {
    title: 'Sensors & Power Electronics',
    description: 'Analog signal conditioning, transducer arrays, and power switching',
    skills: [
      { name: 'SHT30-D & SHT40' },
      { name: 'DHT11 & DHT22' },
      { name: 'DS18B20 1-Wire' },
      { name: 'HC-SR04 Ultrasonic' },
      { name: 'INA219 I2C Current Sensor' },
      { name: 'ACS712 Hall Current' },
      { name: 'MPU-6050 6-DoF IMU' },
      { name: 'MQ-135 Gas Sensor' },
      { name: 'LM35 Precision Temp' },
      { name: 'IRFZ44N Power MOSFET' },
      { name: 'LM358 Dual Op-Amp' },
      { name: 'NE555 Precision Timer' },
      { name: 'LM7805 Linear Regulator' },
      { name: 'LM2596 Step-Down Buck' },
    ],
  },
  {
    title: 'Languages & Embedded Software',
    description: 'Firmware programming, registers, algorithmic scripting, and querying',
    skills: [
      { name: 'C' },
      { name: 'C++' },
      { name: 'Embedded C' },
      { name: 'Python' },
      { name: 'MicroPython' },
      { name: 'Java' },
      { name: 'SQL' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    title: 'Frameworks, Platforms & Cloud',
    description: 'Cloud deployment, backend architectures, and telemetry infrastructure',
    skills: [
      { name: 'Java Spring Boot' },
      { name: 'Thymeleaf' },
      { name: 'Flask' },
      { name: 'Streamlit' },
      { name: 'MATLAB' },
      { name: 'GitHub & Git CLI' },
      { name: 'PythonAnywhere' },
      { name: 'Render Cloud' },
      { name: 'Netlify' },
      { name: 'Lovable AI Cloud' },
    ],
  },
];

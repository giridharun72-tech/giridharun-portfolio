import type { Project, Achievement, AcademicRecord, InternshipRecord, Certification, SkillCategory } from '../types';

export const PERSONAL_INFO = {
  name: 'Giridharun S',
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
    certificateImage: '/assets/whizzhack.jpg',
    summary: 'Awarded First Prize in the Hardware Track for developing MilkScan AI (ECOMilk System), an integrated multi-parameter milk quality and adulteration screening unit with real-time edge processing.',
  },
  {
    id: 'sih-internal',
    title: 'Smart India Hackathon (SIH) Internal College Round',
    subtitle: 'Competitive Institutional Selection',
    organization: 'M. Kumarasamy College of Engineering (Autonomous), Karur',
    date: '2026',
    topic: 'Autonomous Mine Deformation & Early Warning System',
    badge: 'Top 50 Selection',
    summary: 'Competed among 50 engineering teams presenting an offline LoRa mesh telemetry network and multi-sensor borehole monitoring array for underground mine safety.',
  },
  {
    id: 'science-sparkathon-26',
    title: "Participant – SCIENCE SPARKATHON '26",
    subtitle: 'National Level Interdisciplinary Science Innovation Challenge',
    organization: 'Dept. of Freshmen Engineering – Chemistry, M. Kumarasamy College of Engineering, Karur',
    date: '22 August 2026',
    badge: 'National Finalist',
    certificateImage: '/assets/sparkathon.jpg',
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
    certificateImage: '/assets/project-expo.jpg',
    summary: 'Demonstrated hardware prototype for "Smart Wealth Device Early Detect" focused on preventative telemetry and early fault detection.',
  },
  {
    id: 'eminence-association',
    title: 'Active Member – Eminence Association (ECE Department, MKCE)',
    subtitle: 'Departmental Student Leadership & Technical Operations',
    organization: 'Department of Electronics & Communication Engineering, MKCE, Karur',
    date: '2025 – Present',
    badge: 'Technical Leader',
    certificateUrl: '/assets/certificates/gencraft26-organiser.jpg',
    certificateTitle: "Certificate of Recognition — Student Organiser, Gencraft'26 (MAHTRIX Hackathon)",
    summary: "Served as a Student Organiser for Gencraft'26 (MAHTRIX Hackathon, Oct 2026) and assisted in organizing departmental technical symposiums, hands-on hardware workshops, and student engineering competitions within the ECE community.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'mine-deformation',
    title: 'Autonomous Mine Deformation & Early Warning System',
    category: 'Hardware & IoT',
    badge: 'SIH Internal College Round · Competed among 50 teams',
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'In-House Sensor Schematic',
        src: '/assets/projects/mine-architecture.jpg',
        type: 'image' as const,
        blueprintInvert: true,
        caption: 'Custom 80mm gravity-referenced pendulum inclinometer with 14-bit AS5048A magnetic encoders (0.01° resolution, ±0.05° accuracy, zero silicon thermal drift)',
      },
    ],
    stack: ['LoRa Telemetry', 'Dual-Axis Pendulum Inclinometer', 'MEMS Inclinometers', 'Telescopic Jointmeters'],
    summary: 'Battery-less solar and LoRa sensor node built for Smart India Hackathon 2026. Uses a custom single-pendulum magnetic encoder to detect underground coal mine ground shifts early.',
    highlights: [
      'Custom In-House Sensor: Single-pendulum inclinometer with 14-bit AS5048A magnetic encoders (0.01° resolution, ±0.05° accuracy, zero silicon thermal drift)',
      'Zero-Maintenance Power: Solar + supercapacitor architecture designed for 100% battery-less operation in remote mine zones',
      'Offline-Ready Telemetry: Multi-node LoRa network for real-time subsidence alerts without needing cellular or internet coverage',
    ],
    iconName: 'Radio',
  },
  {
    id: 'milkscan-ai',
    title: 'MilkScan AI (ECOMilk System) – Multi-Parameter Milk Quality & Adulteration Tester',
    category: 'Hardware & IoT',
    badge: "1st Prize Winner · WHIZZHACK'26 (ESEC) / 12-Hr Hackathon",
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Sensor Chamber',
        src: '/assets/projects/milkscan-chamber.jpg',
        type: 'image',
        caption: 'Portable multi-sensor dairy screening enclosure with pH probe, sensor array, and LCD display',
      },
    ],
    stack: ['Embedded Microcontrollers', 'Multi-Sensor Array', 'Real-Time Edge Analytics'],
    summary: 'Portable ESP32-based milk quality analyzer that detects adulteration in real time. Built and won 1st Prize at a 12-hour hardware hackathon.',
    highlights: [
      'Engineered within a competitive 12-hour build sprint at ESEC, securing 1st Prize in Hardware Track',
      'Integrated optical, impedance, and temperature sensors for rapid milk adulteration analysis',
      'On-device decision matrix delivering instant purity scoring without lab delays',
    ],
    iconName: 'Activity',
  },
  {
    id: 'seedvault-iot',
    title: 'SeedVault – IoT Seed Viability Predictor & Bio-Preservation System',
    category: 'Hardware & IoT',
    badge: 'Indian Patent Structured (Form 2)',
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Hardware Chamber',
        src: '/assets/projects/seedvault-chamber.jpg',
        type: 'image',
        caption: 'Live ESP32 closed-loop chamber with Peltier cooling, heatsink/fan, relay, load cell, and MQ-135 gas sensor',
      },
      {
        label: 'Live OLED Telemetry',
        src: '/assets/projects/seedvault-oled.jpg',
        type: 'image',
        caption: "Real-time Harrington's Law seed viability prediction & environmental telemetry on I2C OLED",
      },
    ],
    stack: ['ESP32', 'SHT30-D', 'DHT11', 'MQ-135', 'Load Cell', 'Peltier Module', '12V Cooling Fan', 'I2C OLED', 'Python (Flask)', "Harrington's Laws"],
    summary: "Closed-loop environmental bio-preservation chamber and cloud telemetry dashboard predicting seed viability across 55+ species; structured for Indian Patent filing (Form 2).",
    highlights: [
      "Mathematical modeling based on Harrington's Rule of Thumb for seed longevity prediction",
      'Closed-loop thermal & humidity regulation via Peltier semiconductor coolers and PID fan control',
      'Live cloud telemetry dashboard deployed on PythonAnywhere with multi-parameter history',
    ],
    liveLink: 'https://giridharuns2007.pythonanywhere.com/',
    iconName: 'Sprout',
  },
  {
    id: 'analog-fan-regulator',
    title: '100% Analog Temperature-Controlled 12V Fan Speed Regulator',
    category: 'Analog Electronics',
    badge: 'Zero-Microcontroller Pure Hardware · UN SDG 7 & 9',
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Prototype Exterior',
        src: '/assets/projects/analog-fan-front.jpg',
        type: 'image',
        caption: '12V cooling fan enclosure with passive Arduino Uno + 0.96" I2C OLED temperature readout',
      },
      {
        label: 'Soldered Dot-PCB',
        src: '/assets/projects/analog-fan-pcb.jpg',
        type: 'image',
        caption: 'Pure analog LM35 + LM358 + NE555 PWM + IRFZ44N MOSFET stage hand-soldered on dot-PCB',
      },
    ],
    stack: ['LM35 Sensor', 'LM358 Op-Amp', 'NE555 Timer PWM', 'IRFZ44N MOSFET', 'LM2596 Buck Converter', 'Arduino Uno + 0.96" I2C OLED (Passive Telemetry)'],
    summary: 'Pure analog closed-loop PWM motor controller featuring hardware manual override and voltage-divider protection, aligned with UN SDG 7 and SDG 9.',
    highlights: [
      '100% analog control loop operating entirely without firmware or microcontroller execution',
      'NE555 astable oscillator with LM358 op-amp comparator generating variable duty-cycle PWM',
      'High-power IRFZ44N N-channel power MOSFET switching stage with flyback diode inductive protection',
      'Arduino Uno and 0.96" I2C OLED included strictly as isolated passive monitoring telemetry',
    ],
    iconName: 'Gauge',
  },
  {
    id: 'smartbus-transit',
    title: 'SmartBus – Real-Time Public Transit Tracking & Booking Platform',
    category: 'Full-Stack & Cloud',
    badge: 'Production Cloud Deployment',
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Live Web Platform',
        src: '/assets/projects/smartbus-ui.jpg',
        type: 'image',
        caption: 'Full-stack Java Spring Boot, MySQL, Leaflet.js & WebSockets public transit tracking, seat reservation, and BCU control portal',
      },
    ],
    stack: ['Java', 'Spring Boot', 'Thymeleaf', 'Haversine ETA Algorithm', 'Render Cloud'],
    summary: 'Full-stack transit web application featuring dynamic Haversine-based arrival time estimation, seat booking, and passenger manifest verification.',
    highlights: [
      'High-performance backend engineered with enterprise Java and Spring Boot architecture',
      'Geospatial Haversine spherical trigonometric calculation for accurate multi-stop arrival estimates',
      'Session-managed passenger ticket reservation with seat availability maps and manifest generation',
    ],
    iconName: 'Bus',
  },
  {
    id: 'olymbia-technologies',
    title: 'Olymbia Technologies – Enterprise IoT & Engineering Showcase',
    category: 'Full-Stack & Cloud',
    badge: 'Production Web Platform',
    // Paste your exact GitHub repository URL below when published:
    githubUrl: 'https://github.com/giridharun72-tech',
    media: [
      {
        label: 'Enterprise Landing UI',
        src: '/assets/projects/olymbia-ui.jpg',
        type: 'image',
        caption: 'Olymbia Technologies enterprise IoT & embedded industrial solutions web platform with SeedVault integration',
      },
    ],
    stack: ['React', 'Tailwind CSS', 'Lovable AI Cloud'],
    summary: 'Interactive web platform showcasing enterprise IoT prototypes and engineering workflows.',
    highlights: [
      'Responsive interface presenting hardware prototypes and hardware-to-cloud integration models',
      'Dynamic interactive UI built with React and modern responsive Tailwind design systems',
    ],
    liveLink: 'https://olymbia.lovable.app',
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
    certificateImage: '/assets/top-engineers.jpg',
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

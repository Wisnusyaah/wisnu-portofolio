export interface SpecLedgerItem {
  label: string;
  value: string;
  subvalue: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "report" | "certificate" | "poc";
}

export interface FindingEntry {
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  code: string;
  year: string;
  title: string;
  category: "Offensive" | "Detection & EDR" | "Network";
  outcomeTag: string;
  summary: string;
  overview: string;
  methodology?: string[];
  findingsTitle: string;
  findings: FindingEntry[];
  tools: string[];
  takeawaysTitle: string;
  takeaways: string;
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Internship" | "Leadership";
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  credential: string;
  metric: string;
  summary: string;
}

export interface CapabilityColumn {
  index: string;
  title: string;
  summary: string;
  disciplines: string[];
  tooling: string[];
}

export interface CertificationImage {
  label: string;
  src: string;
  alt: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  issued: string;
  validUntil?: string;
  credentialId: string;
  scope?: string;
  images: CertificationImage[];
}

export const PROFILE = {
  name: "Wisnu Gholimsyah",
  firstName: "Wisnu",
  lastName: "Gholimsyah",
  role: "Cybersecurity Engineer",
  locationShort: "Bandung, ID",
  locationFull: "Bandung / Jakarta, Indonesia",
  languages: "Indonesian, English",
  availability: "Available for Pentest & Security Analyst roles",
  cvPath: "/Wisnu-Gholimsyah-CV.pdf",
  cvDownloadName: "Wisnu-Gholimsyah-CV.pdf",
  portraitPath: "/images/wisnu-portrait.jpg",
  email: "gholimsyah13@gmail.com",
  phoneDisplay: "+62 857-1523-3332",
  phoneHref: "tel:+6285715233332",
  linkedinDisplay: "linkedin.com/in/wisnugho",
  linkedinUrl: "https://linkedin.com/in/wisnugho/",
  githubDisplay: "github.com/Wisnusyaah",
  githubUrl: "https://github.com/Wisnusyaah",
  siteUrl: "https://wisnu-portofolio.vercel.app",
  ledger: [
    {
      label: "PRACTICAL LABS",
      value: "100+",
      subvalue: "Linux & web exploitation",
    },
    {
      label: "FINDINGS REPORTED",
      value: "18",
      subvalue: "11 bootcamp · 7 live audit",
    },
    {
      label: "CREDENTIALS",
      value: "03",
      subvalue: "Fortinet · Merdeka Siber · Cisco",
    },
    {
      label: "EDUCATION",
      value: "3.42",
      subvalue: "B.Sc. Informatics · Telkom Univ",
    },
  ] satisfies SpecLedgerItem[],
  bio: [
    "Informatics graduate from Telkom University specializing in Cyber Security, Ethical Hacking, and Web Application Security. Focused on uncovering high-impact web flaws—SQLi, IDOR, Stored XSS, SSRF, and CSRF—through structured manual testing backed by Kali Linux and Burp Suite.",
    "Experienced across Linux administration, endpoint detection, and executive-grade technical reporting. Completed 100 practical labs in Merdeka Siber Bootcamp Batch #23 and executed a simulated web penetration test documenting 11 vulnerabilities with manual CVSS scoring.",
    "Previously interned at BPJS Kesehatan Kantor Pusat as an AI Engineer & Data Scientist, delivering Transformer NLP pipelines, PII masking workflows, OCR proofs of concept, and facial comparison systems. Bringing engineering rigor to offensive security and security analyst teams.",
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "vuln-assessment",
    index: "01",
    code: "SEC-01",
    year: "2026",
    title: "Custom Web Vulnerability Assessment",
    category: "Offensive",
    outcomeTag: "7 Findings · CVSS v3.1",
    summary:
      "Manual and tool-assisted assessment of a live web application from reconnaissance to remediation reporting.",
    overview:
      "Conducted a comprehensive manual vulnerability assessment against a live web application target. Followed a structured end-to-end methodology from reconnaissance through controlled exploitation, scoring every finding manually with CVSS v3.1 and documenting reproducible remediation guidance.",
    methodology: [
      "Reconnaissance",
      "Enumeration",
      "Manual Testing",
      "Tool-Assisted Validation",
      "CVSS v3.1 Scoring",
      "Remediation Writeup",
    ],
    findingsTitle: "Documented Vulnerabilities",
    findings: [
      {
        title: "Security Misconfiguration",
        detail: "Exposed admin panels and debug endpoints accessible without strict hardening.",
      },
      {
        title: "IDOR (Insecure Direct Object Reference)",
        detail: "Unauthorized cross-account data exposure via user API object identifiers.",
      },
      {
        title: "Stored XSS",
        detail: "Persistent client-side script injection inside unescaped comment fields.",
      },
      {
        title: "SSRF (Server-Side Request Forgery)",
        detail: "Server-initiated outbound request manipulation through URL parameters.",
      },
      {
        title: "Authentication Brute Force",
        detail: "Missing rate limiting and lockout controls on authentication endpoints.",
      },
      {
        title: "CSRF (Cross-Site Request Forgery)",
        detail: "Missing anti-CSRF token validation on state-changing HTTP actions.",
      },
      {
        title: "Stored HTML Injection",
        detail: "Arbitrary HTML markup persistence within user profile input fields.",
      },
    ],
    tools: [
      "Burp Suite Pro",
      "sqlmap",
      "Gobuster",
      "Nmap",
      "CVSS v3.1",
      "Python",
    ],
    takeawaysTitle: "Deliverable",
    takeaways:
      "Delivered a structured security assessment report containing proof-of-concept evidence, step-by-step reproduction sequences, manual CVSS v3.1 severity vectors, and actionable engineering fixes for all 7 vulnerabilities.",
    links: [
      {
        label: "Open Assessment Report / POC",
        url: "https://drive.google.com/file/d/1eSdF9h7DcQfixN8jZuOblm2fbj-mbXws/view?usp=sharing",
        kind: "report",
      },
    ],
  },
  {
    id: "wazuh-edr",
    index: "02",
    code: "SEC-02",
    year: "2026",
    title: "EDR Implementation & Attack Simulation — Wazuh",
    category: "Detection & EDR",
    outcomeTag: "Rule 60204 · MITRE ATT&CK",
    summary:
      "Wazuh Manager and Windows endpoint EDR deployment validated against Nmap recon and SMB brute-force attacks.",
    overview:
      "Built, tested, and analyzed an Endpoint Detection & Response (EDR) stack on Windows infrastructure using Wazuh. Deployed a centralized Wazuh Manager on Linux connected to a Windows endpoint agent to validate real-time detection rules and CIS Benchmark hardening compliance.",
    methodology: [
      "Manager & Agent Setup",
      "CIS Benchmark SCA",
      "Nmap Recon Simulation",
      "SMB Brute-Force Attack",
      "Log Correlation Forensics",
      "MITRE ATT&CK Mapping",
    ],
    findingsTitle: "Implementation & Validation",
    findings: [
      {
        title: "Centralized EDR Deployment",
        detail: "Configured Wazuh Manager on Linux linked with a live Windows endpoint agent and Sysmon telemetry.",
      },
      {
        title: "Security Configuration Assessment",
        detail: "Audited host posture against CIS Benchmarks to surface actionable hardening gaps.",
      },
      {
        title: "Attack Simulation #1 — Reconnaissance",
        detail: "Executed aggressive Nmap scanning to validate port enumeration visibility.",
      },
      {
        title: "Attack Simulation #2 — SMB Brute Force",
        detail: "Ran credential attacks via CrackMapExec, triggering Wazuh Rule 60204 alerts within seconds.",
      },
      {
        title: "Log Forensics & MITRE Mapping",
        detail: "Correlated raw Windows event logs and mapped every observed tactic to MITRE ATT&CK.",
      },
    ],
    tools: [
      "Wazuh SIEM/EDR",
      "Sysmon",
      "Windows Endpoint",
      "Kali Linux",
      "Nmap",
      "CrackMapExec",
      "MITRE ATT&CK",
      "CIS Benchmark",
    ],
    takeawaysTitle: "Outcome",
    takeaways:
      "Validated sub-second EDR alert fidelity across two live attack vectors, confirmed Rule 60204 coverage on SMB authentication abuse, and produced CIS hardening recommendations mapped to MITRE ATT&CK.",
    links: [
      {
        label: "Open EDR Documentation / POC",
        url: "https://drive.google.com/file/d/1Kr0qJt0J-xDTba75FHCXkzcS2xjvVHAU/view?usp=sharing",
        kind: "poc",
      },
    ],
  },
  {
    id: "merdeka-siber",
    index: "03",
    code: "SEC-03",
    year: "2026",
    title: "Merdeka Siber — Offensive Security Bootcamp",
    category: "Offensive",
    outcomeTag: "100 Labs · 11 Vulns",
    summary:
      "60-hour intensive covering 20 security modules, 100 practical labs, and an 11-finding simulated web pentest.",
    overview:
      "Completed the 60-hour Merdeka Siber Academy Cyber Security Engineer Bootcamp (Batch #23, Jan – Mar 2026). Completed 100 hands-on labs spanning Linux administration, web exploitation, privilege escalation, and SIEM defense, culminating in a simulated web penetration test documenting 11 vulnerabilities.",
    findingsTitle: "Core Practical Domains",
    findings: [
      {
        title: "Linux Administration & Hardening",
        detail: "Filesystem permissions, service configuration, and attack-surface minimization.",
      },
      {
        title: "Web Vulnerability Exploitation",
        detail: "Hands-on exploitation of SQLi, Reflected/Stored/Blind XSS, SSRF, IDOR, CSRF, and unrestricted file upload.",
      },
      {
        title: "Privilege Escalation",
        detail: "Local escalation vectors via SUID binaries, sudo misconfigurations, and kernel exposures.",
      },
      {
        title: "Service Enumeration & Server Hacking",
        detail: "Active fingerprinting, directory discovery, CTF machine compromise, and post-exploitation.",
      },
      {
        title: "Simulated Web Pentest & Reporting",
        detail: "Documented 11 real vulnerabilities with CVSS scoring in an executive security report.",
      },
    ],
    tools: [
      "Kali Linux",
      "Nmap",
      "Burp Suite",
      "sqlmap",
      "Gobuster",
      "Metasploit",
      "LinPEAS",
      "Wireshark",
    ],
    takeawaysTitle: "Outcome",
    takeaways:
      "Earned Certificate of Excellence honors in Batch #23 while solidifying a repeatable penetration testing lifecycle from initial recon to CVSS-scored executive reporting.",
    links: [
      {
        label: "Open Security Report / POC",
        url: "https://drive.google.com/file/d/1C9mvyObrvJwcqwBVxMm576dUs6MJHAsR/view?usp=sharing",
        kind: "report",
      },
      {
        label: "Open Completion Certificate",
        url: "https://drive.google.com/file/d/1v1Ccg1d70LVezYpz8gSOFPiXk7w-Q1uk/view?usp=drive_link",
        kind: "certificate",
      },
    ],
  },
  {
    id: "net-extend",
    index: "04",
    code: "NET-04",
    year: "2025",
    title: "Extended Multi-Router Network Architecture",
    category: "Network",
    outcomeTag: "3 Nodes · 99.5%+ Uptime",
    summary:
      "Segmented multi-router residential network architecture with VLAN isolation, OSPF routing, and 802.11r roaming.",
    overview:
      "Designed and deployed a multi-router architecture extending reliable connectivity across three separate residential nodes. Engineered centralized gateway routing, bridged segments, 802.11r seamless handoff, and strict inter-VLAN firewall policies.",
    findingsTitle: "Architecture Specification",
    findings: [
      {
        title: "Primary Gateway Router",
        detail: "Centralized DHCP server, NAT translation, and stateful firewall rule enforcement.",
      },
      {
        title: "Bridge Node #1 — Tagged Uplinks",
        detail: "Wireless bridge mode carrying structured VLAN tags across segments.",
      },
      {
        title: "Bridge Node #2 — Seamless Roaming",
        detail: "Access point deployment tuned for fast 802.11r client handoff.",
      },
      {
        title: "Inter-Node Routing",
        detail: "Static routing paired with OSPF for automated path redundancy.",
      },
      {
        title: "Zero-Trust Local Segmentation",
        detail: "Isolated VLANs separating IoT devices, guest access, and trusted hosts.",
      },
    ],
    tools: [
      "MikroTik RouterOS",
      "OpenWrt",
      "VLAN",
      "OSPF",
      "802.11r",
      "Firewall Rules",
      "DHCP Relay",
    ],
    takeawaysTitle: "Operational Result",
    takeaways:
      "Delivered resilient coverage across all three nodes with seamless wireless roaming, firewall-governed inter-VLAN segmentation, and 99.5%+ uptime since deployment.",
    links: [
      {
        label: "Open Network Documentation / POC",
        url: "https://drive.google.com/file/d/1PSZotAkJfdOaK8AdUHo63PBPAPNdUDSM/view?usp=sharing",
        kind: "poc",
      },
    ],
  },
];

export const CAPABILITY_COLUMNS: CapabilityColumn[] = [
  {
    index: "I",
    title: "Offensive Security",
    summary:
      "Manual web application penetration testing, attack surface enumeration, and CVSS v3.1 risk writeups.",
    disciplines: [
      "Web Application Penetration Testing",
      "Vulnerability Assessment & Exploitation",
      "SQLi · IDOR · Stored XSS · SSRF · CSRF",
      "Manual CVSS v3.1 Scoring & PoC Writing",
      "Linux Privilege Escalation & Enumeration",
    ],
    tooling: ["Kali Linux", "Burp Suite Pro", "Nmap", "sqlmap", "Gobuster", "Postman"],
  },
  {
    index: "II",
    title: "Defense, EDR & Network",
    summary:
      "Endpoint telemetry engineering, security configuration auditing, log forensics, and segmented routing.",
    disciplines: [
      "SIEM / EDR Monitoring & Rule Validation",
      "CIS Benchmark Security Audits (SCA)",
      "MITRE ATT&CK Tactic & Technique Mapping",
      "Digital Forensics & Packet Analysis",
      "VLAN Segmentation, OSPF & Firewall Rules",
    ],
    tooling: ["Wazuh SIEM/EDR", "Sysmon", "Wireshark", "Autopsy", "MikroTik", "OpenWrt"],
  },
  {
    index: "III",
    title: "Engineering & AI Systems",
    summary:
      "Security scripting, NLP/OCR pipeline development, privacy-preserving PII masking, and technical leadership.",
    disciplines: [
      "Python Security & Automation Scripting",
      "Transformer NLP Classification Pipelines",
      "Data Sanitization & PII Masking",
      "OCR & Facial Embedding Comparison",
      "Executive Security Reporting",
    ],
    tooling: ["Python", "JavaScript", "SQL", "Bash", "Go", "C++", "Java", "Dart", "MySQL"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "bpjs-kesehatan",
    role: "AI Engineer & Data Scientist",
    organization: "BPJS Kesehatan Kantor Pusat",
    location: "Jakarta, ID",
    period: "JUN 2025 — AUG 2025",
    type: "Internship",
    highlights: [
      "Developed an NLP pipeline using Transformer models to automate customer complaint classification and streamline data triaging.",
      "Standardized unstructured text data through normalization, tokenization, and PII masking for privacy-preserving model training.",
      "Built an OCR Proof of Concept with image normalization to extract structured text reliably from official documents.",
      "Designed a facial comparison pipeline using embedding extraction and similarity scoring for identity verification.",
      "Delivered deployable model artifacts and technical documentation to ensure reproducibility and clean system integration.",
    ],
  },
  {
    id: "hima-head",
    role: "Head of Leadership Development Division",
    organization: "BPH HIMA IF, Telkom University",
    location: "Bandung, ID",
    period: "APR 2025 — JAN 2026",
    type: "Leadership",
    highlights: [
      "Directed a 14-member division to plan, coordinate, and execute five flagship student development programs across the year.",
      "Designed a progressive training curriculum (FORTRAN, FOREV, Staff Muda, LEADS, Upgrading Skill) building leadership and organizational readiness.",
      "Collaborated with university officials, alumni, and internal divisions while maintaining structured documentation in Notion and Google Drive.",
      "Evaluated program effectiveness via participant surveys, structured feedback loops, and personal mentoring.",
    ],
  },
  {
    id: "hima-staff",
    role: "Staff of Leadership Development Division",
    organization: "BPH HIMA IF, Telkom University",
    location: "Bandung, ID",
    period: "JUN 2024 — FEB 2025",
    type: "Leadership",
    highlights: [
      "Served as main Project Manager for FORTRAN, the foundational leadership and orientation program for incoming Informatics freshmen.",
      "Coordinated end-to-end delivery from curriculum module design to live field execution.",
      "Facilitated group discussions, managed participant engagement, and evaluated student progression throughout the program.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "telkom-university",
    institution: "Universitas Telkom",
    degree: "Bachelor of Informatics (S1 Informatika)",
    period: "SEP 2022 — JAN 2026",
    location: "Bandung, ID",
    credential: "Graduated in 3.5 Years",
    metric: "GPA 3.42 / 4.00",
    summary:
      "Coursework focused on Cyber Security, Digital Forensics, and Intelligent Security Systems, complemented by an IoT-based engineering final project.",
  },
  {
    id: "merdeka-siber-edu",
    institution: "Merdeka Siber Academy",
    degree: "Cyber Security Engineer Bootcamp — Batch #23",
    period: "JAN 2026 — MAR 2026",
    location: "Online · 60 Hours",
    credential: "Certificate of Excellence",
    metric: "100 Labs · 11 Vulns",
    summary:
      "20-module hands-on program spanning Linux hardening, OWASP web exploitation, Android pentesting, Wireshark & Wazuh attack/defense, and security reporting.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "fortinet-fcf",
    index: "01",
    title: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet Training Institute",
    issued: "Jul 14, 2026",
    validUntil: "Jul 14, 2028",
    credentialId: "1197357869WG",
    images: [
      {
        label: "Certificate",
        src: "/images/certs/fortinet-fcf.png",
        alt: "Fortinet Certified Fundamentals in Cybersecurity certificate awarded to Wisnu Gholimsyah",
      },
    ],
  },
  {
    id: "merdeka-siber-coe",
    index: "02",
    title: "Certificate of Excellence — Cyber Security Engineer",
    issuer: "Merdeka Siber Academy · Batch #23",
    issued: "Mar 20, 2026",
    validUntil: "Mar 20, 2028",
    credentialId: "MS/BOCSE/COE/23/2026/036",
    scope: "20 modules · 60 hours · 100 labs",
    images: [
      {
        label: "Certificate",
        src: "/images/certs/merdeka-siber-coe.png",
        alt: "Merdeka Siber Academy Certificate of Excellence for Cyber Security Engineer Batch 23",
      },
      {
        label: "20-Module Syllabus",
        src: "/images/certs/merdeka-siber-syllabus.png",
        alt: "Merdeka Siber Academy 20-module 60-hour cybersecurity training curriculum",
      },
    ],
  },
  {
    id: "cisco-intro-cybersec",
    index: "03",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "Jul 16, 2026",
    credentialId: "a3063dca-7d27-48eb-81e6-70078d929ef6",
    images: [
      {
        label: "Certificate",
        src: "/images/certs/cisco-intro-cybersec.png",
        alt: "Cisco Networking Academy Introduction to Cybersecurity certificate awarded to Wisnu Gholimsyah",
      },
    ],
  },
];

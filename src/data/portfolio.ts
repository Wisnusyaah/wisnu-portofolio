export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface FocusPillar {
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "report" | "certificate" | "poc";
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: "Offensive Security" | "Detection & EDR" | "Network Engineering";
  statusLabel: string;
  statusTone: "emerald" | "rose" | "amber" | "cyan";
  summary: string;
  metricPrimary: string;
  metricSecondary: string;
  overview: string;
  methodology?: string[];
  findingsTitle: string;
  findings: string[];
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
  badge: string;
  metric: string;
  summary: string;
}

export interface CoreSkill {
  name: string;
  category: string;
  level: number;
  detail: string;
}

export interface ToolGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface CertificationImage {
  label: string;
  src: string;
  alt: string;
}

export interface CertificationItem {
  id: string;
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
  shortHandle: "wisnu.sec",
  role: "Cybersecurity Engineer",
  headline: "Securing web applications, infrastructure & enterprise systems.",
  specialties: [
    "Penetration Testing",
    "Vulnerability Research",
    "Network Security",
  ],
  availability: "Open to Penetration Testing & Cybersecurity Analyst Roles",
  location: "Bandung / Jakarta, Indonesia",
  languages: "Indonesian (Native) · English (Professional)",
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
  stats: [
    {
      value: "100+",
      label: "Practical Security Labs",
      detail: "Offensive & Linux hardening",
    },
    {
      value: "18",
      label: "Documented Findings",
      detail: "11 bootcamp · 7 live web audit",
    },
    {
      value: "3",
      label: "Verified Certifications",
      detail: "Fortinet · Merdeka Siber · Cisco",
    },
    {
      value: "3.42",
      label: "B.Sc. Informatics GPA",
      detail: "Telkom Univ · 3.5 yrs",
    },
  ] satisfies StatItem[],
  bio: [
    "Informatics graduate from Telkom University specializing in Cyber Security, Ethical Hacking, and Web Application Security. Experienced in identifying critical web vulnerabilities including SQLi, IDOR, Stored XSS, and SSRF using offensive security toolchains such as Kali Linux and Burp Suite.",
    "Comfortable across Linux environments, system administration, and executive-grade technical security reporting. Completed 100 hands-on labs through Merdeka Siber Bootcamp and conducted a simulated web penetration test documenting 11 vulnerabilities with CVSS scoring.",
    "Previously interned at BPJS Kesehatan Kantor Pusat as an AI Engineer & Data Scientist—building Transformer NLP pipelines, PII masking workflows, OCR proofs of concept, and facial comparison pipelines. Ready to deliver immediate impact in penetration testing or cybersecurity analyst roles.",
  ],
  focusPillars: [
    {
      title: "Web App Penetration Testing",
      description:
        "End-to-end manual and tool-assisted vulnerability assessments mapped to OWASP risks and manual CVSS v3.1 scoring.",
      tags: ["Burp Suite", "OWASP Top 10", "CVSS v3.1"],
    },
    {
      title: "Detection & EDR Engineering",
      description:
        "Hands-on SIEM/EDR deployment with Wazuh, CIS Benchmark SCA auditing, log forensics, and MITRE ATT&CK mapping.",
      tags: ["Wazuh EDR", "MITRE ATT&CK", "CIS Benchmark"],
    },
    {
      title: "AI & Security Engineering",
      description:
        "Applied Python automation, NLP classification, and PII data sanitization built during enterprise internship delivery.",
      tags: ["Python", "PII Masking", "Automation"],
    },
  ] satisfies FocusPillar[],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "vuln-assessment",
    code: "SEC-01",
    title: "Custom Web Vulnerability Assessment",
    category: "Offensive Security",
    statusLabel: "7 Findings · CVSS 3.1",
    statusTone: "rose",
    summary:
      "Comprehensive manual and tool-assisted vulnerability assessment of a live web application, identifying 7 security findings scored with CVSS v3.1 and documented with remediation guidance.",
    metricPrimary: "7 vulnerabilities",
    metricSecondary: "Manual CVSS v3.1",
    overview:
      "Conducted a comprehensive manual vulnerability assessment against a live web application target. Followed a structured methodology from reconnaissance through exploitation, with each finding scored using CVSS v3.1 and documented in a professional report format.",
    methodology: [
      "Reconnaissance",
      "Enumeration",
      "Manual Testing",
      "Tool-Assisted Validation",
      "CVSS v3.1 Scoring",
      "Remediation Report",
    ],
    findingsTitle: "Documented Findings",
    findings: [
      "Security Misconfiguration — exposed admin panels & debug endpoints",
      "IDOR — Insecure Direct Object Reference in user data API",
      "Stored XSS — persistent script injection in comment fields",
      "SSRF — Server-Side Request Forgery via URL parameter",
      "Brute Force — missing rate limiting on authentication endpoint",
      "CSRF — absent token validation on state-changing requests",
      "Stored HTML Injection — arbitrary HTML injection in user profile fields",
    ],
    tools: [
      "Burp Suite Pro",
      "sqlmap",
      "Gobuster",
      "Nmap",
      "CVSS v3.1 Calculator",
      "Python",
    ],
    takeawaysTitle: "Deliverable & Outcome",
    takeaways:
      "Produced an executive-ready penetration test writeup covering proof-of-concept evidence, step-by-step reproduction steps, CVSS v3.1 risk ratings, and concrete engineering remediation recommendations for all 7 vulnerabilities.",
    links: [
      {
        label: "View Assessment Report / POC",
        url: "https://drive.google.com/file/d/1eSdF9h7DcQfixN8jZuOblm2fbj-mbXws/view?usp=sharing",
        kind: "report",
      },
    ],
  },
  {
    id: "wazuh-edr",
    code: "SEC-02",
    title: "EDR Implementation & Attack Simulation — Wazuh",
    category: "Detection & EDR",
    statusLabel: "SCA + MITRE ATT&CK",
    statusTone: "cyan",
    summary:
      "Deployed a centralized Wazuh EDR stack monitoring Windows endpoints, validated live alerts against Nmap reconnaissance and SMB brute-force simulations, and mapped detections to MITRE ATT&CK.",
    metricPrimary: "2 attack scenarios",
    metricSecondary: "Rule 60204 verified",
    overview:
      "Built, tested, and analyzed an Endpoint Detection & Response (EDR) system on Windows infrastructure using Wazuh. Deployed a centralized Wazuh Manager on Linux and connected a Windows endpoint agent to establish full security monitoring coverage.",
    methodology: [
      "Wazuh Manager & Agent Setup",
      "CIS Benchmark SCA Audit",
      "Nmap Recon Simulation",
      "SMB Brute-Force Attack",
      "Log Correlation Forensics",
      "MITRE ATT&CK Mapping",
    ],
    findingsTitle: "Technical Implementation & Validation",
    findings: [
      "Deployment — Wazuh Manager on Linux paired with a monitored Windows endpoint agent",
      "SCA Audit — Security Configuration Assessment benchmarked against CIS standards",
      "Attack Sim #1 — Aggressive Nmap scan for reconnaissance and port enumeration detection",
      "Attack Sim #2 — SMB brute-force validating suspicious authentication alerts (Rule 60204)",
      "Log Forensics — Raw Windows event log analysis via the Wazuh correlation engine",
      "MITRE ATT&CK — Mapped detected tactics and techniques directly to the ATT&CK framework",
    ],
    tools: [
      "Wazuh SIEM/EDR",
      "Windows Endpoint",
      "Kali Linux",
      "Nmap",
      "CrackMapExec",
      "MITRE ATT&CK",
      "CIS Benchmark",
      "Sysmon",
    ],
    takeawaysTitle: "Key Findings",
    takeaways:
      "Successfully validated EDR detection capabilities across two adversary attack vectors. Wazuh Rule 60204 triggered on SMB brute-force attempts within seconds, while the SCA audit surfaced actionable CIS Benchmark hardening gaps.",
    links: [
      {
        label: "View EDR Documentation / POC",
        url: "https://drive.google.com/file/d/1Kr0qJt0J-xDTba75FHCXkzcS2xjvVHAU/view?usp=sharing",
        kind: "poc",
      },
    ],
  },
  {
    id: "merdeka-siber",
    code: "SEC-03",
    title: "Merdeka Siber — Offensive Security Bootcamp",
    category: "Offensive Security",
    statusLabel: "100 Labs · 11 Vulns",
    statusTone: "emerald",
    summary:
      "Completed 100 practical labs across 20 security modules (60 hours) covering Linux hardening, web exploitation, and privilege escalation, culminating in a simulated pentest documenting 11 vulnerabilities.",
    metricPrimary: "100 practical labs",
    metricSecondary: "11 vulns reported",
    overview:
      "Completed an intensive online cybersecurity bootcamp (Jan – Mar 2026) focused on offensive security. Mastered 100 practical labs covering Linux administration and critical web vulnerability exploitation, then executed a simulated web penetration test documenting 11 vulnerabilities in a professional security report.",
    findingsTitle: "Core Lab Domains",
    findings: [
      "Linux Administration & System Hardening",
      "Web Vulnerability Exploitation (SQLi, XSS, SSRF, IDOR, CSRF)",
      "Privilege Escalation (SUID binaries, sudo misconfigurations, kernel exploits)",
      "Service Enumeration, Fingerprinting & Server Machine Hacking",
      "Simulated End-to-End Web Penetration Testing",
      "Professional Security Report Writing & Risk Prioritization",
    ],
    tools: [
      "Kali Linux",
      "Nmap",
      "Burp Suite",
      "sqlmap",
      "Gobuster",
      "Metasploit",
      "LinPEAS",
      "Custom Scripts",
    ],
    takeawaysTitle: "Key Takeaways",
    takeaways:
      "Built an end-to-end penetration testing workflow from reconnaissance through executive reporting, achieving Certificate of Excellence honors in Batch #23 while documenting 11 vulnerabilities with CVSS scoring.",
    links: [
      {
        label: "Security Report / POC",
        url: "https://drive.google.com/file/d/1C9mvyObrvJwcqwBVxMm576dUs6MJHAsR/view?usp=sharing",
        kind: "report",
      },
      {
        label: "Certificate of Completion",
        url: "https://drive.google.com/file/d/1v1Ccg1d70LVezYpz8gSOFPiXk7w-Q1uk/view?usp=drive_link",
        kind: "certificate",
      },
    ],
  },
  {
    id: "net-extend",
    code: "NET-04",
    title: "Extended Multi-Router Network Architecture",
    category: "Network Engineering",
    statusLabel: "3 Nodes · 99.5%+ Uptime",
    statusTone: "amber",
    summary:
      "Designed and deployed a segmented multi-router network topology extending seamless connectivity across three residential nodes with VLAN isolation, OSPF routing, and 802.11r roaming.",
    metricPrimary: "3 network nodes",
    metricSecondary: "VLAN + OSPF",
    overview:
      "Designed and deployed a multi-router network architecture that extends internet connectivity across three separate residential nodes. The setup includes seamless wireless handoff between access points, centralized routing, and bridged network segments with strict firewall policies.",
    findingsTitle: "Architecture Components",
    findings: [
      "Primary Gateway Router — centralized DHCP server, NAT, and firewall rule enforcement",
      "Bridge Node #1 — wireless bridge configuration with structured VLAN tagging",
      "Bridge Node #2 — access point configured for seamless wireless roaming (802.11r)",
      "Inter-Node Routing — static routes combined with OSPF for resilient failover",
      "Network Segmentation — isolated VLANs separating IoT, guest, and trusted traffic",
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
    takeawaysTitle: "Operational Results",
    takeaways:
      "Successfully extended reliable network coverage across all three nodes with seamless handoff, full inter-VLAN segmentation governed by firewall policies, and 99.5%+ sustained uptime since deployment.",
    links: [
      {
        label: "View Network Documentation / POC",
        url: "https://drive.google.com/file/d/1PSZotAkJfdOaK8AdUHo63PBPAPNdUDSM/view?usp=sharing",
        kind: "poc",
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "bpjs-kesehatan",
    role: "AI Engineer & Data Scientist",
    organization: "BPJS Kesehatan Kantor Pusat",
    location: "Jakarta, Indonesia",
    period: "Jun 2025 – Aug 2025",
    type: "Internship",
    highlights: [
      "Developed an NLP pipeline using Transformer models to automate customer complaint classification and streamline data triaging.",
      "Standardized unstructured text data through normalization, tokenization, and PII masking for privacy-preserving model training.",
      "Built an OCR Proof of Concept with image normalization to reliably extract structured text from official documents.",
      "Designed a facial comparison pipeline utilizing embedding extraction and similarity scoring for identity verification.",
      "Delivered deployable model artifacts and technical documentation to ensure reproducibility and seamless system integration.",
    ],
  },
  {
    id: "hima-head",
    role: "Head of Leadership Development Division",
    organization: "BPH HIMA IF, Telkom University",
    location: "Bandung, Indonesia",
    period: "Apr 2025 – Jan 2026",
    type: "Leadership",
    highlights: [
      "Directed a 14-member division to plan, coordinate, and execute five core student development programs throughout the year.",
      "Designed a step-by-step training curriculum (FORTRAN, FOREV, Staff Muda, LEADS, and Upgrading Skill) strengthening technical and organizational readiness.",
      "Collaborated with university officials, alumni, and internal divisions while maintaining structured project documentation across Notion and Google Drive.",
      "Evaluated program impact through participant surveys, structured feedback loops, and one-on-one mentoring.",
    ],
  },
  {
    id: "hima-staff",
    role: "Staff of Leadership Development Division",
    organization: "BPH HIMA IF, Telkom University",
    location: "Bandung, Indonesia",
    period: "Jun 2024 – Feb 2025",
    type: "Leadership",
    highlights: [
      "Served as main Project Manager for FORTRAN, the flagship leadership and orientation program for incoming Informatics freshmen.",
      "Coordinated end-to-end event delivery from training module conceptualization to live field execution.",
      "Facilitated group discussions, drove participant engagement, and evaluated student progression across program milestones.",
      "Managed operational logistics and administrative workflows to keep delivery on schedule.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "telkom-university",
    institution: "Universitas Telkom",
    degree: "Bachelor of Informatics (S1 Informatika)",
    period: "Sep 2022 – Jan 2026",
    location: "Bandung, Indonesia",
    badge: "Graduated in 3.5 Years",
    metric: "GPA 3.42 / 4.00",
    summary:
      "Focused coursework in Cyber Security, Digital Forensics, and Intelligent Security Systems, complemented by hands-on engineering in an IoT-based final project.",
  },
  {
    id: "merdeka-siber-edu",
    institution: "Merdeka Siber Academy",
    degree: "Certificate in Cyber Security Engineer (Batch #23)",
    period: "Jan 2026 – Mar 2026",
    location: "Online · 20 Modules · 60 Hours",
    badge: "Certificate of Excellence",
    metric: "100 Labs · 11 Vulns",
    summary:
      "Intensive hands-on training in Linux administration, critical web vulnerability exploitation, SIEM/Wazuh attack & defense, and professional penetration test reporting.",
  },
];

export const CORE_SKILLS: CoreSkill[] = [
  {
    name: "Penetration Testing",
    category: "Offensive Security",
    level: 82,
    detail: "Web app testing, OWASP Top 10, manual & Burp Suite exploitation",
  },
  {
    name: "Technical Security Reporting",
    category: "Documentation",
    level: 80,
    detail: "Manual CVSS v3.1 scoring, reproduction PoCs & remediation guidance",
  },
  {
    name: "Vulnerability Assessment",
    category: "Risk Analysis",
    level: 78,
    detail: "Reconnaissance, enumeration, SQLi, IDOR, Stored XSS, SSRF & CSRF",
  },
  {
    name: "Python Scripting & Automation",
    category: "Engineering",
    level: 75,
    detail: "Security scripting, NLP/ML pipelines, OCR & PII masking workflows",
  },
  {
    name: "Network Security",
    category: "Infrastructure",
    level: 70,
    detail: "VLAN segmentation, firewall policies, OSPF routing & Wireshark analysis",
  },
  {
    name: "Digital Forensics & EDR",
    category: "Cyber Defense",
    level: 68,
    detail: "Wazuh SIEM/EDR monitoring, Autopsy forensics & MITRE ATT&CK mapping",
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    title: "Offensive & Security Arsenal",
    subtitle: "Penetration testing, scanning & detection platforms",
    items: [
      "Kali Linux",
      "Burp Suite",
      "Nmap",
      "sqlmap",
      "Gobuster",
      "Wireshark",
      "Wazuh SIEM/EDR",
      "Autopsy",
      "Postman",
      "MySQL",
    ],
  },
  {
    title: "Programming & Scripting",
    subtitle: "Automation, web, systems & security tooling",
    items: [
      "Python",
      "JavaScript",
      "SQL",
      "Bash",
      "C++",
      "Java",
      "Go",
      "Dart",
    ],
  },
  {
    title: "Defense, Analysis & Systems",
    subtitle: "Frameworks, operating systems & core fundamentals",
    items: [
      "CVSS v3.1 Scoring",
      "MITRE ATT&CK",
      "CIS Benchmark SCA",
      "Linux Administration",
      "Threat Intelligence",
      "Computer Networks",
      "PII Masking",
      "Technical Reporting",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "fortinet-fcf",
    title: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet Training Institute",
    issued: "July 14, 2026",
    validUntil: "July 14, 2028",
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
    title: "Certificate of Excellence — Cyber Security Engineer",
    issuer: "Merdeka Siber Academy · Batch #23",
    issued: "March 20, 2026",
    validUntil: "March 20, 2028",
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
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issued: "July 16, 2026",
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

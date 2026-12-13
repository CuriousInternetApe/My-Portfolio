export type DomainTrack = 'all' | 'qa' | 'ai';

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
  track: 'qa' | 'ai';
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  role: string;
  details: string[];
  tags: string[];
  accent: 'sky' | 'emerald' | 'amber' | 'violet';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  track: 'qa' | 'ai';
  status: string;
  summary: string;
  whyBuilt?: {
    problem: string;
    solution: string;
    useCases: string[];
  };
  repoUrl?: string;
  repoLabel?: string;
  technologies: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  hasArchitecturePreview?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  platformContext: string;
  techStack: string[];
  bullets: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  level: 'Expert' | 'Associate' | 'Specialty';
  earned: string;
  expires?: string;
  credentialId?: string;
  certificationNumber: string;
  verifyUrl?: string;
  focusArea: string;
}

export interface EarlyProgramItem {
  title: string;
  issuer: string;
  period: string;
  highlights: string[];
  verification: string;
  verifyUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  track: 'qa' | 'ai' | 'core';
  items: string[];
}

export const PROFILE = {
  name: 'Deepak Chougale',
  role: 'Quality Engineering Analyst & Agentic AI Builder',
  shortRole: 'SDET · Quality Engineering · Agentic AI',
  location: 'Belgaum, Karnataka, India',
  availability: 'Open to SDET, QA Automation & AI Engineering Roles',
  email: 'deepakchaugule1234@gmail.com',
  phone: '+91 9986269939',
  github: 'https://github.com/CuriousInternetApe',
  githubHandle: 'CuriousInternetApe',
  linkedin: 'https://www.linkedin.com/in/deepak-chougale-a70722234',
  resumePath: './deepak_chougale_resume.pdf',
  portraitPath: './deepak-portrait.jpg',
  summary:
    'Quality Assurance professional with 2.5+ years at Accenture building automated regression frameworks (Java, Selenium, TestNG) and validating core banking integrations across 30+ API endpoints. Microsoft-certified in Agentic AI architecture, Azure AI Apps & Agents, and GitHub Copilot — actively engineering deterministic MCP sandboxes and local AI tooling in Rust and Python.',
};

export const KEY_METRICS: MetricItem[] = [
  {
    value: '2.5+ yrs',
    label: 'Accenture QA Tenure',
    detail: 'Core banking UI, API & Agile delivery (Jun 2024 – Present)',
    track: 'qa',
  },
  {
    value: '100+',
    label: 'Regression Suites',
    detail: 'Automated Java, Selenium & TestNG banking modules',
    track: 'qa',
  },
  {
    value: '300+',
    label: 'Defects Resolved',
    detail: 'End-to-end tracking across JIRA & Azure DevOps',
    track: 'qa',
  },
  {
    value: '4x',
    label: 'Microsoft AI & Copilot Certs',
    detail: 'Agentic AI Architect Expert, Azure AI & GH-300',
    track: 'ai',
  },
];

export const OMNISCOPE_ARCHITECTURE: ArchitectureNode[] = [
  {
    id: 'host',
    label: 'host crate',
    sublabel: 'MCP Server & QEMU Orchestrator',
    role: 'JSON-RPC 2.0 stdio transport + VM lifecycle control',
    details: [
      'Exposes 10 Model Context Protocol (MCP) tools over JSON-RPC 2.0 stdio for AI agents.',
      'Manages QEMU QMP snapshot and deterministic rollback between agent runs.',
      'Filters process, filesystem, registry, and network telemetry streams.',
    ],
    tags: ['Rust', 'Tokio', 'MCP', 'JSON-RPC 2.0', 'QEMU QMP'],
    accent: 'sky',
  },
  {
    id: 'core',
    label: 'core crate',
    sublabel: 'Shared Protocol & Telemetry Contracts',
    role: 'Type-safe RPC schemas, event filtering & playbook primitives',
    details: [
      'Defines shared command/response contracts between the host controller and guest runtime.',
      'Normalizes telemetry events (process, file, registry, network) for deterministic analysis.',
      'Validated across a 38-test workspace suite covering end-to-end agent playbooks.',
    ],
    tags: ['Rust Workspace', 'Protocol Types', '38-Test Suite'],
    accent: 'emerald',
  },
  {
    id: 'guest',
    label: 'guest crate',
    sublabel: 'Native Windows UI & Browser Driver',
    role: 'Playwright-free UI Automation & zero-copy screen capture',
    details: [
      'Drives native Windows applications and browsers via Windows UI Automation trees.',
      'Captures screen state using zero-copy GDI screen capture for low-latency agent vision.',
      'Eliminates external Playwright or Puppeteer dependencies inside isolated VMs.',
    ],
    tags: ['Windows UI Automation', 'Zero-Copy GDI', 'Native Browser'],
    accent: 'amber',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'omniscope-sandbox',
    title: 'OmniScope-Sandbox',
    category: 'Agentic AI Infrastructure · Rust / MCP',
    track: 'ai',
    status: 'Open Source · 38 Tests Passing',
    summary:
      'Isolated dynamic analysis and UI automation sandbox built in Rust exposing 10 Model Context Protocol (MCP) tools over JSON-RPC 2.0 stdio — enabling AI agents to drive native Windows apps and browsers without Playwright or Puppeteer.',
    whyBuilt: {
      problem:
        'While building AI-assisted projects, every time I hit a bug or UI glitch, I had to spend way too much time describing the exact screen state, logs, and error context to the AI — and half the time my explanation was incomplete enough that the AI made the bug worse.',
      solution:
        'I built OmniScope-Sandbox so the AI could stop guessing from my text descriptions and actually run a detailed QA pass on the application itself — seeing the live UI tree, capturing screens, testing flows, and inspecting telemetry firsthand.',
      useCases: [
        'Let AI run hands-on QA & reproduce tricky UI/runtime bugs directly',
        'Inspect, understand, and reverse-engineer or adapt app features faster',
        'Verify end-to-end flows and roll back cleanly via QEMU snapshots',
      ],
    },
    repoUrl: 'https://github.com/CuriousInternetApe/OmniScope-Sandbox',
    repoLabel: 'View Repository',
    technologies: [
      'Rust',
      'Tokio',
      'MCP (JSON-RPC 2.0)',
      'QEMU QMP',
      'Windows UI Automation',
      'Zero-Copy GDI',
    ],
    highlights: [
      'Engineered a 3-crate Rust workspace (core, guest, host) enabling AI agents to drive native Windows apps and browsers via UI Automation trees and zero-copy GDI screen capture.',
      'Implemented 10 MCP tools over JSON-RPC 2.0 stdio with QEMU QMP snapshot/rollback and process, filesystem, registry, and network telemetry filtering.',
      'Verified reliability with a 38-test workspace suite covering end-to-end agent playbooks and native browser testing without Playwright or Puppeteer dependencies.',
    ],
    metrics: [
      { label: 'Workspace', value: '3 Crates' },
      { label: 'MCP Surface', value: '10 Tools' },
      { label: 'Test Suite', value: '38 Tests' },
    ],
    hasArchitecturePreview: true,
  },
  {
    id: 'velera-banking-qa',
    title: 'Velera Core Banking Automation & QA Ops',
    category: 'Enterprise Quality Engineering · Accenture',
    track: 'qa',
    status: 'Production · 20+ Sprints',
    summary:
      'Multi-Financial-Institution UI and API integration testing program for the Velera core banking platform, paired with Power Automate QA reporting workflows across Agile and Waterfall releases.',
    technologies: [
      'Java',
      'Selenium',
      'TestNG',
      'Swagger / OpenAPI',
      'SoapUI',
      'Power Automate',
      'Azure DevOps',
      'JIRA',
    ],
    highlights: [
      'Validated 30+ banking API endpoints and card/account integration workflows across multiple Financial Institutions using Swagger/OpenAPI and SoapUI.',
      'Built and maintained 100+ automated regression test suites in Java, Selenium, and TestNG while adhering strictly to financial data protection policies.',
      'Automated 5+ recurring internal QA reporting workflows using Microsoft Power Automate across 20+ bi-weekly sprints.',
    ],
    metrics: [
      { label: 'Regression Suites', value: '100+' },
      { label: 'API Endpoints', value: '30+' },
      { label: 'Defects Tracked', value: '300+' },
    ],
  },
  {
    id: 'local-ai-wrapper',
    title: 'Local AI Model Wrapper',
    category: 'Local LLM Runtime Optimization · Python',
    track: 'ai',
    status: 'R&D Tooling · Windows',
    summary:
      'Windows-based execution wrapper for locally-hosted AI models focused on startup performance tuning, memory management, and cold-start profiling across hardware tiers.',
    technologies: ['Python', 'Windows', 'Local LLMs', 'Resource Profiling'],
    highlights: [
      'Built Windows-based execution wrappers for local AI models, exploring resource optimization and startup performance tuning.',
      'Experimented with memory management and cold-start behavior across different model sizes and hardware configurations.',
    ],
    metrics: [
      { label: 'Target OS', value: 'Windows' },
      { label: 'Focus', value: 'Cold-Start & RAM' },
      { label: 'Runtime', value: 'Python' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Quality Engineering Analyst',
    company: 'Accenture in India',
    location: 'India',
    period: 'Jun 2024 – Present',
    platformContext: 'Velera Core Banking Platform · Multiple Financial Institutions (FIs)',
    techStack: [
      'Java',
      'Selenium',
      'TestNG',
      'Swagger / OpenAPI',
      'SoapUI',
      'Power Automate',
      'Azure DevOps',
      'JIRA',
    ],
    bullets: [
      'Implemented and executed UI and API integration tests for the Velera core banking platform across multiple Financial Institutions (FIs), validating 30+ endpoints and card/account workflows using Swagger/OpenAPI and SoapUI.',
      'Delivered end-to-end defect tracking for 300+ issues across Waterfall and Agile lifecycles, partnering closely with development teams in JIRA and Azure DevOps to expedite bug resolution and protect release deadlines.',
      'Developed and maintained 100+ automated regression test suites using Java, Selenium, and TestNG for high-frequency banking modules, optimizing test turnaround while adhering to financial data protection policies.',
      'Automated internal QA reporting workflows using Microsoft Power Automate across 5+ recurring operational processes, eliminating repetitive status collation and freeing team bandwidth.',
      'Orchestrated QA deliverables and test execution across 20+ bi-weekly (10-day) sprints in an Agile (Scrum) framework using Azure DevOps, ensuring predictable, high-quality releases.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'agentic-ai-architect',
    title: 'Microsoft Certified: Agentic AI Business Solutions Architect Expert',
    issuer: 'Microsoft',
    level: 'Expert',
    earned: 'Dec 6, 2026',
    expires: 'Dec 7, 2027',
    credentialId: '2366C1E41BCF7F5',
    certificationNumber: '6134F8-D0D81A',
    verifyUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/deepakchougale-7055/2366C1E41BCF7F5?sharingId=1E4974170604FAA7',
    focusArea: 'Multi-agent architecture, orchestration & enterprise AI governance',
  },
  {
    id: 'azure-ai-apps-agents',
    title: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate',
    issuer: 'Microsoft',
    level: 'Associate',
    earned: 'Dec 6, 2026',
    expires: 'Dec 7, 2027',
    credentialId: 'D1EE3D298D7F53FB',
    certificationNumber: '7V2B10-6D3A15',
    verifyUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/deepakchougale-7055/D1EE3D298D7F53FB?sharingId=1E4974170604FAA7',
    focusArea: 'Azure AI services, agent development, tool calling & deployment',
  },
  {
    id: 'github-copilot',
    title: 'GitHub Copilot Certification (GH-300)',
    issuer: 'Microsoft / GitHub',
    level: 'Specialty',
    earned: 'Nov 1, 2026',
    expires: 'Nov 2, 2028',
    credentialId: '55EA0DF741F26937',
    certificationNumber: 'J9C4FF-F2D461',
    verifyUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/deepakchougale-7055/55EA0DF741F26937?sharingId=1E4974170604FAA7',
    focusArea: 'AI-assisted software engineering, testing acceleration & code quality',
  },
  {
    id: 'ai-agent-builder',
    title: 'Microsoft Certified: AI Agent Builder Associate',
    issuer: 'Microsoft · Accenture Percipio Journey',
    level: 'Associate',
    earned: 'Aug 24, 2026',
    certificationNumber: '1382831',
    focusArea: 'Agent workflows, grounding, safety & task automation',
  },
];

export const EARLY_PROGRAMS: EarlyProgramItem[] = [
  {
    title: 'Salesforce Developer Virtual Internship',
    issuer: 'SmartInternz · AICTE · Salesforce Partner',
    period: 'Apr – Jun 2022 (Certified Aug 2022)',
    highlights: [
      'Apex Specialist & Process Automation Specialist Super Badges',
      'Lightning Web Components (LWC), APIs, Flows & Security',
    ],
    verification: 'ID: SISFVIPAD2022-10899',
    verifyUrl:
      'https://smartinternz.com/internships/salesforce_certificates/3f597e2d7a67b6520a585618d23e2d1b',
  },
  {
    title: 'Developer Virtual Experience Program',
    issuer: 'Accenture Nordics · Forage',
    period: 'Aug – Nov 2022',
    highlights: [
      'Technical requirements, architecture changes & cloud scaling',
      'Unit testing, UAT, IAM policies & securing the SDLC',
    ],
    verification: 'Code: 2urn7jejTBB2aTM8h',
  },
  {
    title: 'Strategy Consulting Virtual Experience',
    issuer: 'Accenture North America · Forage',
    period: 'Nov 2022',
    highlights: [
      'Project prioritization, user journey redesign & outcomes analysis',
      'Prioritization & impact assessment',
    ],
    verification: 'Code: YWYKS6WYLx7DgyTtr',
  },
];

export const EDUCATION = {
  institution: 'Rani Channamma University, Belagavi',
  degree: 'Bachelor of Computer Applications (BCA)',
  field: 'Computer Science & Software Engineering',
  period: '2020 – 2023',
  coursework: [
    'Data Structures',
    'Object-Oriented Programming (Java / C++)',
    'Database Management Systems (DBMS)',
    'Software Engineering Methodologies',
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'qa-automation',
    title: 'Testing & Quality Engineering',
    track: 'qa',
    items: [
      'Selenium',
      'TestNG',
      'SoapUI',
      'Swagger / OpenAPI',
      'Postman',
      'Regression Testing',
      'API Testing',
      'Integration Testing',
      'Test-Driven Development',
      'SDLC',
    ],
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI & Systems Tooling',
    track: 'ai',
    items: [
      'Model Context Protocol (MCP)',
      'JSON-RPC 2.0',
      'Azure AI Apps & Agents',
      'Agentic AI Architecture',
      'QEMU QMP',
      'Windows UI Automation',
      'Local LLM Wrappers',
      'GitHub Copilot',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    track: 'core',
    items: ['Java', 'Python', 'SQL', 'Rust (Project Experience)'],
  },
  {
    id: 'platforms',
    title: 'Platforms & Delivery',
    track: 'qa',
    items: [
      'Azure DevOps',
      'JIRA',
      'Git',
      'Power Automate',
      'Microsoft Azure',
      'Agile / Scrum',
    ],
  },
];

export const TERMINAL_SNIPPETS = {
  'profile.json': `{
  "name": "Deepak Chougale",
  "title": "Quality Engineering Analyst",
  "company": "Accenture in India",
  "domain": ["Core Banking QA", "Test Automation", "Agentic AI"],
  "location": "Belgaum, Karnataka, India",
  "experience_years": "2.5+",
  "highlights": {
    "regression_suites": "100+ (Java / Selenium / TestNG)",
    "banking_apis_validated": "30+ endpoints (Velera / Swagger / SoapUI)",
    "defects_tracked": "300+ (JIRA & Azure DevOps)",
    "ms_ai_certifications": 4
  }
}`,
  'omniscope.toml': `[workspace]
members = ["core", "guest", "host"]

[mcp.server]
transport = "json-rpc-2.0-stdio"
tools_exposed = 10
vm_backend = "qemu-qmp-snapshot-rollback"

[guest.driver]
ui_engine = "windows-ui-automation"
screen_capture = "zero-copy-gdi"
browser_deps = [] # zero Playwright / Puppeteer

[verification]
workspace_tests = "38 passed, 0 failed"`,
  'verify_certs.sh': `$ az account show --query name
"Microsoft Learn · deepakchougale-7055"

$ check-certs --verified
[PASS] Agentic AI Business Solutions Architect Expert (ID: 2366C1E41BCF7F5)
[PASS] Azure AI Apps & Agents Developer Associate   (ID: D1EE3D298D7F53FB)
[PASS] GitHub Copilot Certification (GH-300)        (ID: 55EA0DF741F26937)
[PASS] AI Agent Builder Associate                   (Cert: 1382831)`,
  'after_hours.log': `[INFO] 19:30 -> Clocked out from banking regression suites
[PLAY] 20:15 -> Hollow Knight boss attempt #14 (it's fine, I'm fine)
[FARM] 21:00 -> Stardew Valley ("just one more in-game day" -> it is 1 AM)
[READ] 22:30 -> One Piece / Hunter x Hunter chapter catch-up
[TUNE] 23:15 -> Benchmarking local LLM cold-start until PC fans take off
[LIVE] Matchday -> Watching cricket & questioning every bowling change`,
};

export interface InterestCard {
  id: string;
  category: string;
  emoji: string;
  title: string;
  tagline: string;
  items: { name: string; note: string }[];
  accent: 'sky' | 'emerald' | 'amber' | 'violet';
}

export const ABOUT_ME = {
  headline: 'Off the Clock: Indie Games, Cricket, Manga & Local AI Rabbitholes',
  intro:
    "Outside of test suites and enterprise banking APIs, I'm pretty much a curious nerd who likes cozy-yet-punishing indie games, loud cricket matchdays, peak shonen manga/anime, and tinkering with local AI models on my Windows machine just to see what's possible.",
  subIntro:
    "Most of my side projects actually start from pure impatience or curiosity — like getting annoyed while explaining UI bugs to an AI (which turned into OmniScope-Sandbox) or wondering how fast I can get a local LLM to boot without melting my RAM.",
  interests: [
    {
      id: 'games',
      category: 'Indie Gaming',
      emoji: '🎮',
      title: 'Cozy Chaos & Boss Fights',
      tagline: 'Give me tight gameplay loops over 200GB bloated launchers any day.',
      accent: 'sky',
      items: [
        { name: 'Dave the Diver', note: 'Dive for weird fish by day, run a stressful sushi bar by night.' },
        { name: 'Stardew Valley', note: '"Just one more day" has ruined my sleep schedule more than prod bugs.' },
        { name: 'Hollow Knight', note: 'Pure atmosphere, zero hand-holding, maximum platforming humility.' },
        { name: 'Hades', note: 'Dying repeatedly has never felt this rewarding or well-written.' },
      ],
    },
    {
      id: 'anime',
      category: 'Manga & Anime',
      emoji: '📖',
      title: 'Shonen Fuel & Plot Twists',
      tagline: 'Long-running world-building, unhinged power systems, and hype moments.',
      accent: 'amber',
      items: [
        { name: 'One Piece', note: 'Manga & anime — 1000+ chapters in and Oda is still cooking.' },
        { name: 'Hunter x Hunter', note: 'Nen is the greatest power system ever written. Still waiting patiently.' },
        { name: 'One Punch Man', note: 'Peak comedy + absurdly crisp action. Serious Series: Regression Test.' },
        { name: 'Black Clover', note: '"My magic is never giving up" — also my motto during flaky CI runs.' },
      ],
    },
    {
      id: 'cricket',
      category: 'Sports',
      emoji: '🏏',
      title: 'Cricket Matchdays',
      tagline: 'Full armchair selector mode whenever a match is on.',
      accent: 'emerald',
      items: [
        { name: 'Live Matches', note: 'Test patience, ODI pacing, T20 chaos — I watch way too much of all three.' },
        { name: 'Match Analysis', note: 'Field placements, death-over tactics, and yelling at obvious DRS reviews.' },
      ],
    },
    {
      id: 'local-ai',
      category: 'Tech Rabbithole',
      emoji: '🧠',
      title: 'Local AI Model Tinkering',
      tagline: 'If it can run offline on my own hardware, I want to benchmark it.',
      accent: 'violet',
      items: [
        { name: 'Local LLMs on Windows', note: 'Testing quantization, RAM overhead, and cold-start speeds.' },
        { name: 'Agent Tooling', note: 'Giving AI real eyes and hands (MCP) instead of copy-pasting logs.' },
      ],
    },
  ] as InterestCard[],
  goofyQuips: [
    {
      badge: 'STATUS: HUNGER FOR SUSHI',
      text: 'I debug banking APIs with the same focus Bancho uses to slice giant sharks in Dave the Diver.',
    },
    {
      badge: 'BUG BOUNTY: 300+ SQUASHED',
      text: 'Tracked 300+ defects at work. Still cannot find why I keep dying to that one Hollow Knight boss.',
    },
    {
      badge: 'NEN TYPE: QUALITY ENHANCER',
      text: 'Conditions of my Hatsu: The more vague the bug report, the stronger my need to build an MCP sandbox.',
    },
    {
      badge: 'SERIOUS SERIES',
      text: 'Serious Punch is cool, but have you ever seen 100+ Selenium suites turn green on the first run?',
    },
    {
      badge: 'STARDEW SYNDROME',
      text: '"Just one quick tweak to the local LLM wrapper" — famous last words at 11:45 PM.',
    },
    {
      badge: 'ARMCHAIR CAPTAIN',
      text: 'QA mindset during cricket: immediately spotting edge cases in the fielding setup.',
    },
  ],
};

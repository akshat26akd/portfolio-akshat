import type { IconType } from "react-icons";
import { FaWindows } from "react-icons/fa";
import {
  SiJenkins,
  SiApachegroovy,
  SiGit,
  SiGithub,
  SiAmazonwebservices,
  SiDocker,
  SiKubernetes,
  SiPython,
  SiGnubash,
  SiMysql,
  SiFlask,
  SiLinux,
} from "react-icons/si";
import {
  FiGitBranch,
  FiPackage,
  FiCloud,
  FiTerminal,
  FiActivity,
  FiBell,
  FiSearch,
  FiRepeat,
  FiZap,
  FiRefreshCw,
  FiLayers,
  FiTag,
  FiCpu,
} from "react-icons/fi";

export type NavLink = {
  id: string;
  label: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
};

export type ProjectItem = {
  title: string;
  stack: string;
  period: string;
  points: string[];
  demo?: string;
  github?: string;
};

export type SkillItem = {
  name: string;
  Icon: IconType;
  color: string;
};

export type SkillGroup = {
  category: string;
  items: SkillItem[];
};

export type EducationItem = {
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  score: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  href?: string;
};

export const profile = {
  name: "Akshat",
  role: "DevOps Engineer",
  tagline: "CI/CD • Jenkins • AWS • Automation • Linux",
  email: "akshat26april@gmail.com",
  phone: "+91 8894604005",
  location: "Bengaluru, India",
  github: "https://github.com/akshat26akd",
  linkedin: "https://www.linkedin.com/in/akshat26akd/",
  resume: "/resume.pdf",
  intro:
    "DevOps Engineer with 3.5+ years of experience building Jenkins CI/CD pipelines, on-premise build infrastructure and AWS cloud environments for automotive OEM customers. I turn manual, error-prone processes into scalable, reliable automation.",
  summary:
    "DevOps Engineer with 3.5+ years of experience building and maintaining Jenkins CI/CD pipelines, on-premise build infrastructure and AWS cloud environments for automotive OEM customers. Skilled in build and release automation, Groovy pipeline-as-code and Python/Bash scripting, with a track record of cutting deployment time by 35% and delivering 15+ customer releases on schedule.",
};

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const experiences: ExperienceItem[] = [
  {
    role: "DevOps Engineer",
    company: "Aumovio India Pvt. Ltd. (Formerly Continental Automotive)",
    location: "Bengaluru, India",
    period: "Jul 2023 – Present",
    points: [
      "Built and maintained 20+ Jenkins CI/CD pipelines as code (Groovy, Shared Libraries) and led release management for OEM programs, cutting deployment time by 35% and delivering 15+ releases on schedule.",
      "Managed 25+ on-premise Jenkins build nodes (Linux/Windows) with 99% uptime, automating provisioning and maintenance with Python and Shell to reduce manual effort by 40%.",
      "Deployed and managed applications on AWS (EC2, S3, IAM, VPC) in a hybrid setup, improving system performance by 40%.",
      "Built an AI-powered build monitoring dashboard and drove DevOps best practices across teams, cutting failure triage by 50% and incident resolution time by 25%.",
    ],
  },
  {
    role: "Application Development Intern",
    company: "CareX Pvt. Ltd.",
    location: "Noida, India",
    period: "May 2022 – Jul 2022",
    points: [
      "Developed a working product prototype and wireframes for end users and service providers.",
      "Built the app frontend using HTML5, CSS3 and React Native.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "CI/CD & Release Engineering, Japanese OEM",
    stack: "Jenkins, Groovy, Git, Python, Shell",
    period: "Jun 2026 – Oct 2026",
    points: [
      "Owned end-to-end CI/CD for OEM automotive software across 4+ parallel release branches and multiple project variants, delivering 100% of customer milestones on schedule.",
      "Designed multi-stage Jenkins pipelines (build, static analysis, testing, packaging) using Groovy shared libraries, parallel stages and build caching, reducing new-variant setup effort by 30% and average build time by 25%.",
      "Automated artifact generation, versioning and release packaging, cutting release preparation time from 2 days to under 4 hours.",
    ],
  },
  {
    title: "Pipeline Modernization, Korean OEM",
    stack: "Jenkins, Git, Python, Shell, Linux",
    period: "Oct 2025 – Mar 2026",
    points: [
      "Managed Jenkins CI/CD pipelines for automotive software builds, testing and customer release packaging, supporting 50+ builds per day across development and release branches.",
      "Migrated 30+ legacy freestyle Jenkins jobs to declarative pipeline-as-code with automated quality gates (static analysis, unit tests), cutting pipeline maintenance effort by 40% and preventing defective builds from reaching customer releases.",
      "Defined Git branching and tagging strategies for full release traceability; coordinated with development, test and project management teams to deliver 10+ customer releases with zero missed deadlines.",
    ],
  },
  {
    title: "Intelligent Infra Health Monitor",
    stack: "Python, Flask, SQLite, Jenkins REST API, AI/LLM",
    period: "Feb 2026 – Mar 2026",
    points: [
      "Built a centralized Flask-based monitoring and automation dashboard for on-premise Jenkins infrastructure, providing real-time visibility into node health, build activity and agent performance and reducing manual monitoring and failure-triage effort by 50%.",
      "Infrastructure Monitoring: Tracked disk, memory and workspace usage, agent availability, executor utilization and build-queue status with configurable warning/critical thresholds.",
      "AI-Powered Failure Analysis: Integrated an LLM assistant that auto-detects build failures, performs root-cause analysis, classifies issues as infrastructure vs. code defects and offers an interactive chatbot with SSE streaming.",
      "Build Intelligence: Monitored nightly builds, failure streaks and per-node build history, with automatic agent attribution for parallel test executions across distributed nodes.",
      "Automation & Alerting: Added Teams/email notifications, role-based access control, audit logging and SQLite-backed caching with 7-day historical trend charts.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "CI/CD & Build Tools",
    items: [
      { name: "Jenkins", Icon: SiJenkins, color: "#D24939" },
      { name: "Groovy", Icon: SiApachegroovy, color: "#4298B8" },
      { name: "CI/CD Pipelines", Icon: FiGitBranch, color: "#22D3EE" },
      { name: "Build & Release Management", Icon: FiPackage, color: "#F59E0B" },
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#E6EDF3" },
    ],
  },
  {
    category: "Cloud & Containers",
    items: [
      { name: "AWS", Icon: SiAmazonwebservices, color: "#FF9900" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
      { name: "Hybrid Infrastructure", Icon: FiCloud, color: "#60A5FA" },
    ],
  },
  {
    category: "Scripting & Programming",
    items: [
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "Bash", Icon: SiGnubash, color: "#4EAA25" },
      { name: "Shell Scripting", Icon: FiTerminal, color: "#34D399" },
      { name: "SQL", Icon: SiMysql, color: "#4479A1" },
      { name: "Flask", Icon: SiFlask, color: "#E6EDF3" },
    ],
  },
  {
    category: "Operating Systems & Monitoring",
    items: [
      { name: "Linux", Icon: SiLinux, color: "#FCC624" },
      { name: "Windows", Icon: FaWindows, color: "#00A4EF" },
      { name: "Infrastructure Monitoring", Icon: FiActivity, color: "#60A5FA" },
      { name: "Logging & Alerting", Icon: FiBell, color: "#F472B6" },
      { name: "Root-Cause Analysis", Icon: FiSearch, color: "#A855F7" },
    ],
  },
  {
    category: "Practices",
    items: [
      { name: "DevOps", Icon: FiRepeat, color: "#22D3EE" },
      { name: "Automation", Icon: FiZap, color: "#A855F7" },
      { name: "Agile", Icon: FiRefreshCw, color: "#34D399" },
      { name: "SDLC", Icon: FiLayers, color: "#60A5FA" },
      { name: "Release Traceability", Icon: FiTag, color: "#F59E0B" },
      { name: "AI/LLM Integration", Icon: FiCpu, color: "#F472B6" },
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "Jaypee University of Information Technology",
    location: "Solan, HP, India",
    period: "Jul 2019 – May 2023",
    score: "CGPA 7.98 / 10",
  },
  {
    degree: "Senior Secondary (XII), Non-Medical",
    institution: "St. Xavier's Residential School",
    location: "Kot, HP, India",
    period: "Apr 2017 – May 2019",
    score: "84.2%",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "Mar 2025",
    href: "/certificates/AWS_Cloud_Practitioner_Essentials.pdf",
  },
  {
    title: "Machine Learning Specialization",
    issuer: "Coursera · Stanford Online · DeepLearning.AI",
    date: "Mar 2023",
    href: "https://www.coursera.org/verify/specialization/FE3AQCDBXKJV",
  },
  {
    title: "Advanced React",
    issuer: "Coursera · Meta",
    date: "Mar 2023",
    href: "https://www.coursera.org/verify/XB52CCLDC6YW",
  },
  {
    title: "Getting Started with Python",
    issuer: "Coursera · University of Michigan",
    date: "Feb 2023",
    href: "https://www.coursera.org/verify/JX93TW87ZT62",
  },
  {
    title: "HTML, CSS, and JavaScript",
    issuer: "Coursera · Johns Hopkins University",
    date: "Feb 2023",
    href: "https://www.coursera.org/verify/M9DNKSBPFGXH",
  },
];

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  lazy,
  Suspense,
} from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Download,
  Menu,
  X,
  ArrowUpRight,
  PanelsTopLeft,
  Sparkles,
  Smartphone,
  Laptop,
  Globe,
  ChevronsDown,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaJava,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiMysql,
  SiGit,
  SiGithub,
  SiPython,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
  SiDocker,
  SiPostman,
  SiPycharm,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

import CustomCursor from "./CustomCursor";

const ThreeBackground = lazy(() => import("./ThreeBackground"));

const imageFadeMask = "linear-gradient(to bottom, #000 80%, transparent 100%)";

// EMAILJS CONTACT FORM CONFIGURATION
const EMAILJS_SERVICE_ID = "service_pgajtw3";
const EMAILJS_TEMPLATE_ID = "template_uonxvgd";
const EMAILJS_PUBLIC_KEY = "1essspHZ3AoQSDIxi";

const WHATSAPP_NUMBER = "919380929684";
const WHATSAPP_MESSAGE = "Hi Irappa, I saw your portfolio and would like to connect.";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/sachinaras388-tech",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/iranna-shivanand-mali-b17354397",
    Icon: FaLinkedin,
  },
  {
    label: "AWS Builder Center",
    href: "https://builder.aws.com/community/@irappamali",
    Icon: Globe,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/xx_alone_boy_sacchu_?evlk=Mnp5ZzJjcHJ3cGgx",
    Icon: FaInstagram,
  },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const expertise = [
  "Full-Stack Development",
  "Python Backend (Learning)",
  "AI & ML Enthusiast",
];

const heroText = "DEVELOPER";

const socialClass =
  "flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/[0.08] text-[#D8DCE8] shadow-[0_3px_15px_rgba(255,255,255,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.14] hover:text-white hover:shadow-[0_0_18px_rgba(255,255,255,0.12)]";

const skillTabs = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Mobile",
  "Tools",
] as const;

// FIGMA LOGO
function FigmaLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 57"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"
        fill="#1abcfe"
      />
      <path
        d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"
        fill="#0acf83"
      />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#ff7262" />
      <path
        d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"
        fill="#f24e1e"
      />
      <path
        d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"
        fill="#a259ff"
      />
    </svg>
  );
}

// SKILLS
const skills = [
  { name: "HTML5", category: "Frontend", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", category: "Frontend", icon: FaCss3Alt, color: "#1572B6" },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  { name: "React", category: "Frontend", icon: SiReact, color: "#61DAFB" },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: SiTypescript,
    color: "#3178C6",
  },
  { name: "Java", category: "Backend", icon: FaJava, color: "#ED8B00" },
  { name: "Node.js", category: "Backend", icon: SiNodedotjs, color: "#5FA04E" },
  {
    name: "Express.js",
    category: "Backend",
    icon: SiExpress,
    color: "#FFFFFF",
  },
  { name: "Python", category: "Backend", icon: SiPython, color: "#4B8BBE" },

  { name: "MongoDB", category: "Database", icon: SiMongodb, color: "#47A248" },
  { name: "SQLite", category: "Database", icon: SiMysql, color: "#4479A1" },

  { name: "React Native", category: "Mobile", icon: SiReact, color: "#61DAFB" },

  { name: "Git", category: "Tools", icon: SiGit, color: "#F05032" },
  { name: "GitHub", category: "Tools", icon: SiGithub, color: "#FFFFFF" },
  { name: "VS Code", category: "Tools", icon: VscCode, color: "#007ACC" },
  { name: "PyCharm", category: "Tools", icon: SiPycharm, color: "#21D789" },
  { name: "Figma", category: "Tools", icon: FigmaLogo, color: "#F24E1E" },
  { name: "Docker", category: "Tools", icon: SiDocker, color: "#2496ED" },
  { name: "Postman", category: "Tools", icon: SiPostman, color: "#FF6C37" },
  { name: "3LC", category: "Tools", icon: PanelsTopLeft, color: "#A78BFA" },
  { name: "Render", category: "Tools", icon: Globe, color: "#46E3B7" },
  { name: "Vercel", category: "Tools", icon: Globe, color: "#FFFFFF" },
  { name: "Netlify", category: "Tools", icon: Globe, color: "#00C7B7" },
  { name: "Cloudflare", category: "Tools", icon: Globe, color: "#F38020" },
  { name: "AWS", category: "Tools", icon: Globe, color: "#FF9900" },
  {
    name: "Scene Builder",
    category: "Tools",
    icon: PanelsTopLeft,
    color: "#00A8E8",
  },
];

type Skill = (typeof skills)[number];

// PROJECTS
const projects = [
  {
    number: "01",
    name: "WariRakshak AI",
    subtitle: "AI-ASSISTED CROWD SAFETY PLATFORM",
    category: "AI | CROWD SAFETY | EMERGENCY RESPONSE",
    description:
      "An AI-assisted crowd safety and emergency response platform designed for the Wari pilgrimage. This project focuses on crowd-zone classification, SOS reporting, dashboards, location tracking, and emergency coordination.",
    image: "/images/projects/studyhub.png",
    imageType: "laptop",
    reverse: false,
    github: "https://github.com/sachinaras388-tech",
    technologies: [
      "React", "Vite", "Node.js", "Express.js", "MongoDB", "Python", "FastAPI", "Gemini API", "Google Maps", "Roboflow",
    ],
    features: [
      "AI-assisted crowd-zone classification", "Warkari SOS reporting", "Admin and volunteer dashboards", "Location tracking", "Emergency response coordination", "Nearest-resource dispatch (concept)",
    ],
  },
  {
    number: "02",
    name: "MerchantKhata",
    subtitle: "OFFLINE-FIRST DIGITAL MERCHANT LEDGER",
    category: "FULL-STACK | BUSINESS MANAGEMENT",
    description:
      "An offline-first digital merchant ledger and business management application for customer profiles, credit sales, payments, inventory, billing, and synchronization after connectivity returns.",
    image: "/images/projects/cab-rental.png",
    imageType: "laptop",
    reverse: true,
    technologies: [
      "Kotlin", "Flutter", "Dart", "SQLite", "Node.js", "Express.js", "MongoDB",
    ],
    features: [
      "Digital Khata", "Customer profiles", "Credit and payment tracking", "Outstanding balances", "Inventory and low-stock alerts", "Billing system", "Offline storage and sync concepts",
    ],
  },
  {
    number: "03",
    name: "Lifeline+",
    subtitle: "AI-POWERED HEALTHCARE ASSISTANT CONCEPT",
    category: "HEALTHCARE | AI | FULL-STACK",
    description:
      "A healthcare assistant concept designed to improve healthcare management and patient convenience through appointments, medication reminders, records, telemedicine, and emergency support.",
    image: "/images/projects/fitlife.png",
    imageType: "laptop",
    reverse: false,
    technologies: [
      "React", "Node.js", "Express.js", "MongoDB", "Node-cron", "AI integration concepts",
    ],
    features: [
      "Appointment management", "Medication reminders", "Missed-dose notification concepts", "Electronic health records", "Telemedicine concepts", "Emergency SOS",
    ],
  },
  {
    number: "04", name: "StudyBuddy", subtitle: "GENERATIVE AI STUDENT LEARNING ASSISTANT", category: "EDUCATION | GENERATIVE AI",
    description: "An AI-powered student learning assistant concept focused on learning support, productivity, and intelligent assistance.", image: "/images/projects/studyhub.png", imageType: "laptop", reverse: true,
    technologies: ["Python", "FastAPI", "React", "Generative AI", "PostgreSQL concepts", "MongoDB exploration"], features: ["AI-assisted learning", "Student productivity", "Learning support", "Intelligent assistance"],
  },
  {
    number: "05", name: "KLE Aura / AI-Aura 2K26", subtitle: "INTERACTIVE COLLEGE EVENT PLATFORM", category: "WEB DEVELOPMENT | COLLEGE EVENT",
    description: "An interactive college event website designed to present event information through a modern digital experience.", image: "/images/projects/cab-rental.png", imageType: "laptop", reverse: false,
    technologies: ["React", "Vite", "JavaScript", "CSS", "3D web concepts", "Vercel", "Render"], features: ["Event information", "Responsive interface", "Interactive presentation", "3D web concepts"],
  },
  {
    number: "06", name: "AI Mind Masters", subtitle: "COLLEGE EVENT QUIZ PLATFORM", category: "EDUCATION | QUIZ PLATFORM",
    description: "An online quiz platform developed for a college event with multiple-choice questions and an interactive assessment flow.", image: "/images/projects/studyhub.png", imageType: "laptop", reverse: true,
    technologies: ["React", "JavaScript", "Node.js", "Web deployment technologies"], features: ["60 MCQs", "Quiz interface", "Answer selection", "Assessment flow", "Responsive interface"],
  },
];

type Project = (typeof projects)[number] & { live?: string; github?: string };
type SkillOffset = { x: number; y: number };

// EDUCATION DATA
const education = [
  {
    id: "bca",
    title: "Bachelor of Computer Applications",
    qualification: "BCA · 4th Semester",
    institution: "KLE Society's College of BCA, Mahalingpur",
    period: "2026 · PRESENT",
    status: "CURRENTLY STUDYING",
    current: true,
    number: "01",
  },
  {
    id: "learning",
    title: "Continuous Learning",
    qualification: "Python, AI, ML and Full-Stack Development",
    institution: "Self-directed project-based learning",
    period: "ONGOING",
    status: "ONGOING",
    current: false,
    number: "02",
  },
];

const experience = [
  {
    name: "Unified Mentor",
    type: "Internship",
    detail: "Intern",
    note: "Practical software development experience and continuous learning.",
  },
  {
    name: "GeeksforGeeks",
    type: "Internship",
    detail: "Intern",
    note: "Building programming fundamentals and strengthening problem-solving skills through internship experience.",
  },
  {
    name: "TEN Solutions",
    type: "Internship",
    detail: "Intern",
    note: "Exploring professional development and technology-focused learning as an intern.",
  },
  {
    name: "Cognifyz Technologies",
    type: "Internship",
    detail: "Intern",
    note: "Developing practical skills through technology and project-based learning as an intern.",
  },
  {
    name: "Oasis Infobyte",
    type: "Internship",
    detail: "Intern",
    note: "Expanding hands-on development experience through guided internship learning.",
  },
];

const hubStates = {
  wait: { opacity: 0, y: -280, scale: 0.5, rotate: -20 },
  drop: { opacity: 1, y: 0, scale: 1, rotate: 0 },
  jump: { opacity: 1, y: [0, -38, 0], scale: [1, 1.1, 1], rotate: 0 },
  burst: { opacity: 0, y: 0, scale: 2.4, rotate: 0 },
};

// SKILL GRID
type SkillGridProps = {
  items: Skill[];
  full: boolean;
  onDone?: () => void;
};

function SkillGrid({ items, full, onDone }: SkillGridProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(anchorRef, { once: true, amount: 0.5 });
  const [offs, setOffs] = useState<SkillOffset[] | null>(null);
  const [hubY, setHubY] = useState(75);
  const [phase, setPhase] = useState<keyof typeof hubStates>("wait");

  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useLayoutEffect(() => {
    const measure = () => {
      const g = gridRef.current;
      if (!g) return;

      const w = g.clientWidth;
      const h = g.clientHeight;
      const cy = Math.min(h / 2, 120);

      setHubY(cy);

      setOffs(
        items.map((_, i) => {
          const el = cardEls.current[i];

          if (!el) return { x: 0, y: 0 };

          return {
            x: w / 2 - (el.offsetLeft + el.offsetWidth / 2),
            y: cy - (el.offsetTop + el.offsetHeight / 2),
          };
        })
      );
    };

    measure();
    window.addEventListener("resize", measure);

    return () => window.removeEventListener("resize", measure);
  }, [items.length]);

  useEffect(() => {
    if (!inView) return;

    if (reduce) {
      setPhase("burst");
      onDone?.();
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];

    if (full) {
      setPhase("drop");
      timers.push(setTimeout(() => setPhase("jump"), 350));
      timers.push(setTimeout(() => setPhase("burst"), 600));
      timers.push(setTimeout(() => onDone?.(), 600));
    } else {
      setPhase("jump");
      timers.push(setTimeout(() => setPhase("burst"), 200));
    }

    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const burst = phase === "burst";

  return (
    <div
      ref={gridRef}
      className="relative mt-8 grid min-h-[150px] grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9"
    >
      <div
        ref={anchorRef}
        style={{ top: hubY }}
        className="pointer-events-none absolute left-1/2 z-20 h-[80px] w-[80px] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          initial={hubStates.wait}
          animate={hubStates[phase]}
          transition={
            phase === "drop"
              ? { type: "spring", stiffness: 500, damping: 22, mass: 0.7 }
              : phase === "jump" || phase === "burst"
              ? { duration: 0.25, ease: "easeOut" }
              : { duration: 0 }
          }
          className="flex h-full w-full items-center justify-center rounded-2xl border border-[#35D6B0] bg-[#07110f] shadow-[0_0_45px_rgba(53,214,176,0.45),inset_0_0_20px_rgba(53,214,176,0.15)]"
        >
          <Sparkles size={30} className="text-[#35D6B0]" />
        </motion.div>
      </div>

      {items.map((skill, i) => {
        const Icon = skill.icon;
        const o = offs?.[i] ?? { x: 0, y: 0 };
        const rot = ((i * 37) % 70) - 35;

        return (
          <motion.div
            key={skill.name}
            ref={(el) => {
              cardEls.current[i] = el;
            }}
            initial={{
              x: o.x,
              y: o.y,
              scale: 0.2,
              opacity: 0,
              rotate: rot,
            }}
            animate={
              burst
                ? { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }
                : { x: o.x, y: o.y, scale: 0.2, opacity: 0, rotate: rot }
            }
            transition={
              burst
                ? {
                    type: "spring",
                    stiffness: 170,
                    damping: 14,
                    delay: reduce ? 0 : 0.08 + i * 0.035,
                  }
                : { duration: 0 }
            }
            whileHover={burst ? { y: -5 } : undefined}
            style={{ pointerEvents: burst ? "auto" : "none" }}
            className="shine-card group relative flex aspect-square min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-black/60 to-black/80 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_24px_rgba(0,0,0,0.55)] transition-colors duration-300 hover:border-[#35D6B0]/50"
          >
            <Icon
              aria-hidden="true"
              className="h-[1em] w-[1em] text-[27px] transition-transform duration-300 group-hover:scale-110 md:text-[30px]"
              style={{ color: skill.color }}
            />

            <p className="text-center text-[10.5px] font-semibold leading-tight tracking-wide text-gray-300 transition-colors group-hover:text-white sm:text-[11px]">
              {skill.name}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}

// PROJECT SHOWCASE
type ProjectShowcaseProps = { project: Project };

function ProjectShowcase({ project }: ProjectShowcaseProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const ImageIcon = project.imageType === "mobile" ? Smartphone : Laptop;

  const imageContent = (
    <motion.div
      initial={{ opacity: 0, x: project.reverse ? 35 : -35 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.75, ease: "easeOut" }}
      className={`relative order-1 w-full min-w-0 md:col-span-1 ${
        project.reverse ? "md:order-2" : "md:order-1"
      }`}
    >
      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[65%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#35D6B0]/[0.09] blur-[85px]" />

      {/* GLASS IMAGE CARD */}
      <div className="group relative w-full overflow-hidden rounded-2xl border border-white/[0.18] bg-white/[0.045] p-2 shadow-[0_15px_45px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all duration-500 hover:border-[#35D6B0]/40 sm:rounded-3xl sm:p-2.5">
        {/* IMAGE CONTAINER */}
        <div className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl">
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            loading="lazy"
            className="relative z-10 block aspect-[16/10] h-auto w-full object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.5)] transition-transform duration-700 group-hover:scale-[1.025]"
          />

          {/* REPEATING DIAGONAL SHINE */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[45%] -translate-x-[180%] -skew-x-[22deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
            style={{
              animation: "project-image-shine 5s ease-in-out infinite",
            }}
          />
        </div>

        {/* GLASS CARD INNER BORDER */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/[0.06] sm:rounded-3xl" />
      </div>

      {/* PROJECT TYPE LABEL */}
      <div className="absolute bottom-3 right-4 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-black/75 px-3 py-2 text-[9px] font-semibold tracking-wider text-white/65 shadow-lg backdrop-blur-xl sm:bottom-5 sm:right-5 sm:text-[10px]">
        <ImageIcon size={13} className="text-[#35D6B0]" />
        {project.imageType === "mobile" ? "MOBILE APP" : "WEB APPLICATION"}
      </div>
    </motion.div>
  );

  const detailsContent = (
    <motion.div
      initial={{ opacity: 0, x: project.reverse ? -35 : 35 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.75, delay: 0.08, ease: "easeOut" }}
      className={`order-2 flex min-w-0 flex-col justify-center py-1 md:col-span-1 ${
        project.reverse ? "md:order-1" : "md:order-2"
      }`}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="h-[1px] w-8 bg-[#35D6B0]" />
        <p className="text-[10px] font-bold tracking-[0.23em] text-[#35D6B0] sm:text-xs">
          {project.category}
        </p>
      </div>

      <h3 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[54px]">
        {project.name}
        <span className="text-[#35D6B0]">.</span>
      </h3>

      <p className="mt-2 text-[10px] font-semibold tracking-[0.16em] text-white/40 sm:text-xs">
        {project.subtitle}
      </p>

      <p className="mt-4 max-w-xl text-[13px] leading-7 text-gray-400 sm:text-sm sm:leading-7">
        {project.description}
      </p>

      {/* KEY FEATURES */}
      <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
        {project.features.map((feature) => (
          <div key={feature} className="flex items-start gap-2">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#35D6B0] shadow-[0_0_8px_rgba(53,214,176,0.7)]" />
            <p className="text-[11px] leading-5 text-gray-300 sm:text-xs">
              {feature}
            </p>
          </div>
        ))}
      </div>

      {/* TECHNOLOGIES */}
      <div className="mt-5">
        <p className="mb-2 text-[9px] font-bold tracking-[0.25em] text-white/40 sm:text-[10px]">
          BUILT WITH
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-medium text-gray-300 transition-all duration-300 hover:border-[#35D6B0]/40 hover:text-[#35D6B0] sm:px-3 sm:text-[10px]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* PROJECT LINKS */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2.5 text-[10px] font-bold tracking-wide text-white transition-all duration-300 hover:border-[#35D6B0]/60 hover:bg-[#35D6B0]/10 hover:text-[#35D6B0] sm:px-5 sm:text-xs"
        >
          <FaGithub size={15} />
          VIEW ON GITHUB
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[#35D6B0]/50 bg-[#35D6B0]/10 px-4 py-2.5 text-[10px] font-bold tracking-wide text-[#35D6B0] transition-all duration-300 hover:border-[#35D6B0] hover:bg-[#35D6B0] hover:text-black hover:shadow-[0_0_20px_rgba(53,214,176,0.2)] sm:px-5 sm:text-xs"
          >
            <Globe size={15} />
            LIVE PROJECT
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        )}
      </div>
    </motion.div>
  );

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-center gap-5 md:grid-cols-2 md:gap-9 lg:gap-12"
    >
      {imageContent}
      {detailsContent}
    </div>
  );
}

// EDUCATION REVEAL ANIMATION
function EducationReveal() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.12,
  });

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const show = isInView || reduceMotion;

  const shards = [
    {
      left: "calc(50% - 125px)",
      top: "25px",
      x: -155,
      y: -105,
      rotate: -75,
      clip: "polygon(0 0, 100% 0, 65% 100%, 15% 70%)",
    },
    {
      left: "calc(50% - 35px)",
      top: "12px",
      x: -45,
      y: -145,
      rotate: 55,
      clip: "polygon(15% 0, 100% 20%, 75% 100%, 0 75%)",
    },
    {
      left: "calc(50% + 50px)",
      top: "20px",
      x: 145,
      y: -105,
      rotate: 85,
      clip: "polygon(0 15%, 85% 0, 100% 80%, 25% 100%)",
    },
    {
      left: "calc(50% + 115px)",
      top: "55px",
      x: 180,
      y: 15,
      rotate: 115,
      clip: "polygon(0 0, 100% 15%, 70% 100%, 15% 75%)",
    },
    {
      left: "calc(50% - 140px)",
      top: "70px",
      x: -175,
      y: 85,
      rotate: -105,
      clip: "polygon(0 0, 80% 15%, 100% 100%, 20% 80%)",
    },
    {
      left: "calc(50% - 55px)",
      top: "95px",
      x: -75,
      y: 145,
      rotate: 65,
      clip: "polygon(20% 0, 100% 30%, 80% 100%, 0 65%)",
    },
    {
      left: "calc(50% + 40px)",
      top: "95px",
      x: 90,
      y: 150,
      rotate: -65,
      clip: "polygon(0 20%, 80% 0, 100% 75%, 15% 100%)",
    },
    {
      left: "calc(50% + 105px)",
      top: "75px",
      x: 165,
      y: 90,
      rotate: 95,
      clip: "polygon(15% 0, 100% 25%, 80% 100%, 0 75%)",
    },
  ];

  return (
    // IMPORTANT: no extra top margin here.
    // This keeps the education cards close to the section heading.
    <div ref={sectionRef} className="relative mt-0 w-full">
      {/* FALLING FRAME */}
      <div className="relative flex h-[65px] translate-y-8 items-center justify-center overflow-visible sm:h-[75px]">
        <motion.div
          initial={
            reduceMotion
              ? { opacity: 1, y: 0, rotate: 0, scale: 1 }
              : { opacity: 0, y: -260, rotate: -14, scale: 0.72 }
          }
          animate={
            show
              ? reduceMotion
                ? { opacity: 1, y: 0, rotate: 0, scale: 1 }
                : {
                    opacity: [0, 1, 1, 1, 0],
                    y: [-260, 0, -9, 0, 8],
                    rotate: [-14, 3, -2, 0, 2],
                    scale: [0.72, 1.04, 0.97, 1, 0.85],
                  }
              : {}
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 1.65,
                  times: [0, 0.57, 0.72, 0.84, 1],
                  ease: "easeInOut",
                }
          }
          className="relative z-10 flex h-[78px] w-[255px] items-center justify-center border border-[#35D6B0]/80 bg-[#07110f]/95 shadow-[0_0_45px_rgba(53,214,176,0.2),inset_0_0_25px_rgba(53,214,176,0.08)] sm:h-[90px] sm:w-[320px]"
        >
          <span className="absolute -left-2 -top-2 h-4 w-4 border-l-2 border-t-2 border-[#35D6B0]" />
          <span className="absolute -right-2 -top-2 h-4 w-4 border-r-2 border-t-2 border-[#35D6B0]" />
          <span className="absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-[#35D6B0]" />
          <span className="absolute -bottom-2 -right-2 h-4 w-4 border-b-2 border-r-2 border-[#35D6B0]" />

          <span className="text-xl font-black tracking-[0.2em] text-white sm:text-3xl">
            EDUCATION<span className="text-[#35D6B0]">.</span>
          </span>

          <span className="absolute bottom-2 text-[7px] font-semibold tracking-[0.4em] text-[#35D6B0]/60">
            KNOWLEDGE / JOURNEY
          </span>
        </motion.div>

        {/* EXPLODING FRAME PIECES */}
        {!reduceMotion &&
          shards.map((shard, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: 0,
                y: 0,
                rotate: 0,
                scale: 0.5,
              }}
              animate={
                show
                  ? {
                      opacity: [0, 1, 1, 0],
                      x: shard.x,
                      y: shard.y,
                      rotate: shard.rotate,
                      scale: [0.5, 1.15, 0.8],
                    }
                  : {}
              }
              transition={{
                delay: 1.3 + index * 0.025,
                duration: 0.85,
                ease: [0.2, 0.8, 0.3, 1],
              }}
              style={{
                left: shard.left,
                top: shard.top,
                clipPath: shard.clip,
              }}
              className="pointer-events-none absolute z-30 h-9 w-12 border border-[#35D6B0]/80 bg-gradient-to-br from-[#35D6B0]/35 to-[#07110f]/90 shadow-[0_0_18px_rgba(53,214,176,0.25)] sm:h-11 sm:w-14"
            />
          ))}

        {/* IMPACT FLASH */}
        {!reduceMotion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.1 }}
            animate={
              show
                ? {
                    opacity: [0, 0.8, 0],
                    scale: [0.1, 2.4, 3.5],
                  }
                : {}
            }
            transition={{
              delay: 1.28,
              duration: 0.55,
              ease: "easeOut",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#35D6B0]/40 blur-2xl"
          />
        )}
      </div>

      {/* EDUCATION TIMELINE */}
      {/* Left aligned; cards keep their original max width. */}
      <div className="relative ml-0 w-full max-w-[950px]">
        {/* TIMELINE LINE */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={show ? { scaleY: 1, opacity: 1 } : {}}
          transition={{
            delay: reduceMotion ? 0 : 1.75,
            duration: reduceMotion ? 0 : 0.75,
            ease: "easeOut",
          }}
          style={{ transformOrigin: "top" }}
          className="absolute bottom-[28px] left-[22px] top-[31px] z-0 w-[2px] bg-gradient-to-b from-[#35D6B0] via-[#35D6B0]/50 to-white/10"
        />

        <div className="relative space-y-4">
          {education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={
                reduceMotion
                  ? {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                      rotate: 0,
                    }
                  : {
                      opacity: 0,
                      x: index === 0 ? 65 : -65,
                      y: 30,
                      scale: 0.72,
                      rotate: index === 0 ? 5 : -5,
                    }
              }
              animate={
                show
                  ? {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                      rotate: 0,
                    }
                  : {}
              }
              transition={{
                delay: reduceMotion ? 0 : 1.65 + index * 0.28,
                duration: reduceMotion ? 0 : 0.8,
                type: "spring",
                stiffness: 115,
                damping: 15,
              }}
              className="relative grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3 sm:gap-4"
            >
              {/* TIMELINE NODE */}
              <div className="relative z-20 flex h-full min-h-[105px] justify-center pt-[27px]">
                {item.current ? (
                  <>
                    <motion.span
                      animate={
                        reduceMotion
                          ? {}
                          : {
                              scale: [1, 2, 1],
                              opacity: [0.55, 0, 0.55],
                            }
                      }
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      className="absolute top-[24px] h-5 w-5 rounded-full bg-[#35D6B0]/50"
                    />
                    <span className="relative z-10 h-3.5 w-3.5 rounded-full border-[3px] border-[#35D6B0] bg-[#06100e] shadow-[0_0_15px_rgba(53,214,176,0.9)]" />
                  </>
                ) : (
                  <span className="relative z-10 h-3.5 w-3.5 rounded-full border-2 border-white/50 bg-[#080808] shadow-[0_0_12px_rgba(255,255,255,0.12)]" />
                )}
              </div>

              {/* EDUCATION CARD */}
              <motion.div
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        y: -4,
                        borderColor: item.current
                          ? "#35D6B0"
                          : "rgba(255,255,255,0.3)",
                      }
                }
                transition={{ duration: 0.25 }}
                className={`shine-card group relative min-w-0 overflow-hidden rounded-xl border px-4 py-4 shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition-colors duration-300 sm:px-5 sm:py-4 ${
                  item.current
                    ? "border-[#35D6B0]/45 bg-gradient-to-br from-[#35D6B0]/[0.09] via-[#0a0d0c]/90 to-black"
                    : "border-white/[0.13] bg-gradient-to-br from-white/[0.06] via-[#0b0b0b] to-black hover:border-white/30"
                }`}
              >
                {/* CARD GLOW */}
                <div
                  className={`pointer-events-none absolute -right-14 -top-20 h-36 w-36 rounded-full blur-[65px] ${
                    item.current ? "bg-[#35D6B0]/10" : "bg-white/[0.04]"
                  }`}
                />

                <div className="relative z-10">
                  {/* TOP ROW */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-[11px] font-bold tracking-widest ${
                          item.current ? "text-[#35D6B0]" : "text-white/40"
                        }`}
                      >
                        {item.number}
                      </span>

                      <span className="h-px w-6 bg-white/20" />

                      <span className="text-[8px] font-semibold tracking-[0.2em] text-white/40 sm:text-[9px]">
                        ACADEMIC RECORD
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[8px] font-bold tracking-[0.1em] sm:text-[9px] ${
                        item.current
                          ? "border-[#35D6B0]/40 bg-[#35D6B0]/10 text-[#35D6B0]"
                          : "border-white/15 bg-white/[0.04] text-white/55"
                      }`}
                    >
                      {item.current && (
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35D6B0]/70" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#35D6B0]" />
                        </span>
                      )}
                      {item.status}
                    </span>
                  </div>

                  {/* QUALIFICATION AND PERIOD */}
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                    <div className="min-w-0">
                      <h3 className="text-xl font-black leading-tight tracking-tight text-white sm:text-2xl">
                        {item.title}
                        <span
                          className={
                            item.current ? "text-[#35D6B0]" : "text-white/35"
                          }
                        >
                          .
                        </span>
                      </h3>

                      <p className="mt-1 text-xs font-medium text-gray-300 sm:text-sm">
                        {item.qualification}
                      </p>
                    </div>

                    <span
                      className={`mt-1 shrink-0 font-mono text-[9px] font-semibold tracking-wider sm:mt-0 sm:text-[10px] ${
                        item.current ? "text-[#35D6B0]" : "text-white/45"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>

                  {/* INSTITUTION */}
                  <div className="mt-3 flex items-center gap-2.5 border-t border-white/10 pt-3">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        item.current
                          ? "border-[#35D6B0]/30 bg-[#35D6B0]/10 text-[#35D6B0]"
                          : "border-white/10 bg-white/[0.04] text-white/55"
                      }`}
                    >
                      <PanelsTopLeft size={13} />
                    </div>

                    <div className="min-w-0">
                      <p className="mb-0.5 text-[8px] font-bold tracking-[0.2em] text-white/35">
                        INSTITUTION
                      </p>
                      <p className="break-words text-[11px] font-medium leading-5 text-gray-300 sm:text-xs">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CARD CORNER DETAIL */}
                <span
                  className={`absolute bottom-0 right-0 h-9 w-9 border-b border-r ${
                    item.current ? "border-[#35D6B0]/40" : "border-white/15"
                  }`}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* END LABEL */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={show ? { opacity: 1, y: 0 } : {}}
        transition={{
          delay: reduceMotion ? 0 : 2.35,
          duration: reduceMotion ? 0 : 0.5,
        }}
        className="ml-[55px] mt-4 flex items-center gap-3"
      >
        <span className="h-px w-7 bg-[#35D6B0]/50" />
        <p className="text-[8px] font-bold tracking-[0.3em] text-white/35 sm:text-[9px]">
          CONTINUOUSLY LEARNING
        </p>
        <span className="h-1.5 w-1.5 rounded-full bg-[#35D6B0] shadow-[0_0_8px_rgba(53,214,176,0.8)]" />
      </motion.div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bgReady, setBgReady] = useState(false);
  const [activeSkill, setActiveSkill] =
    useState<(typeof skillTabs)[number]>("All");
  const [introDone, setIntroDone] = useState(false);
  const contactFormRef = useRef<HTMLFormElement | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [contactStatus, setContactStatus] = useState<
    "success" | "error" | null
  >(null);

  const visibleSkills =
    activeSkill === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeSkill);

  // THREE.JS BACKGROUND
  useEffect(() => {
    const start = () => setBgReady(true);

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }

    const id = setTimeout(start, 800);
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#050505] text-white">
      <CustomCursor />

      <style>{`
        @keyframes float-y {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes project-image-shine {
          0% {
            transform: translateX(-180%) skewX(-22deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          35% {
            transform: translateX(350%) skewX(-22deg);
            opacity: 0;
          }
          100% {
            transform: translateX(350%) skewX(-22deg);
            opacity: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>

      {/* THREE.JS BACKGROUND */}
      {bgReady && (
        <Suspense fallback={null}>
          <ThreeBackground />
        </Suspense>
      )}

      {/* BACKGROUND GLOW */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[35%] h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_65%)]" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed left-0 top-0 z-50 flex h-[70px] w-full items-center justify-between border-b border-white/[0.12] bg-black/85 px-5 shadow-[0_8px_35px_rgba(0,0,0,0.4)] backdrop-blur-md md:h-[80px] md:px-8 lg:px-16">
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-white md:text-2xl"
        >
          Irappa Shivanand Mali<span className="text-[#35D6B0]">.</span>
        </a>

        <div className="hidden items-center gap-8 text-[16px] font-medium tracking-wide text-gray-400 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="/Irappa-Shivanand-Mali-Resume.pdf"
          download="Irappa-Shivanand-Mali-Resume.pdf"
          className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white/80 shadow-[0_4px_15px_rgba(0,0,0,0.3)] backdrop-blur-xl transition-all duration-300 hover:border-white/40 hover:bg-white/[0.12] hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] lg:flex"
        >
          <span className="relative flex h-2 w-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35D6B0]/60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#35D6B0] shadow-[0_0_8px_rgba(53,214,176,0.8)]" />
          </span>
          Download CV
          <Download size={17} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-white transition-all duration-300 hover:bg-white/[0.12] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        {menuOpen && (
          <div className="absolute left-0 top-[70px] flex w-full flex-col gap-5 border-b border-white/15 bg-[#080808]/95 px-7 py-7 shadow-[0_15px_30px_rgba(0,0,0,0.5)] backdrop-blur-2xl lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-[16px] font-medium text-gray-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative z-10 mx-auto flex h-[100svh] w-full max-w-[1400px] items-center justify-center overflow-hidden px-3 pt-[70px] md:px-5 md:pt-[80px]"
      >
        <div className="relative flex h-full min-h-0 w-full items-center justify-center">
          <div className="relative flex h-full w-[min(100%,1100px)] items-center justify-center">
            <div className="absolute bottom-[285px] left-1/2 h-[calc(100svh-405px)] min-h-[240px] -translate-x-1/2 md:bottom-0 md:h-[78svh] md:min-h-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="pointer-events-none absolute left-1/2 top-[22%] z-0 -translate-x-1/2 -translate-y-1/2 md:top-[22%]"
              >
                <div className="relative w-fit [--sx:1.1] [--sy:1.35] md:[--sx:1.15] md:[--sy:1.4] [@media(max-height:700px)]:md:[--sx:1.5]">
                  <motion.a
                    href="#projects"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    style={{
                      left: "calc((1 - var(--sx)) / 2 * 100%)",
                    }}
                    className="group pointer-events-auto absolute -top-8 z-20 hidden items-center gap-2 whitespace-nowrap text-[0.8rem] font-semibold tracking-[0.2em] text-white/50 transition-colors duration-300 hover:text-[#35D6B0] md:flex"
                  >
                    <span className="relative flex h-2 w-2 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35D6B0]/60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#35D6B0] shadow-[0_0_8px_rgba(53,214,176,0.8)]" />
                    </span>

                    <span className="relative flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-2">
                      VIEW PROJECTS
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#35D6B0] transition-transform duration-300 group-hover:scale-x-100" />
                    </span>
                  </motion.a>

                  <h1
                    className="portfolio-3d select-none whitespace-nowrap text-[min(12vw,10svh)] font-black leading-none tracking-[0.01em] md:text-[min(12vw,18svh)] [transform:scale(var(--sx),var(--sy))]"
                    aria-label={heroText}
                  >
                    <span aria-hidden="true" className="p3d-extrude">
                      {heroText}
                    </span>
                    <span aria-hidden="true" className="p3d-face">
                      {heroText}
                    </span>
                  </h1>
                </div>
              </motion.div>

              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="relative z-10 h-full will-change-transform md:top-0"
              >
                <img
                  src="/images/profile.png"
                  alt="Irappa Shivanand Mali"
                  decoding="async"
                  className="h-full w-auto max-w-[100vw] object-contain object-bottom md:max-w-none"
                  style={{
                    WebkitMaskImage: imageFadeMask,
                    maskImage: imageFadeMask,
                    filter:
                      "saturate(1.14) contrast(1.06) brightness(1.04) drop-shadow(0 0 24px rgba(53,214,176,0.18))",
                    animation: "float-y 4s ease-in-out 1.2s infinite",
                    willChange: "transform",
                  }}
                />
              </motion.div>

              {/* DESKTOP LEFT CONTENT */}
              <div className="absolute right-[calc(100%-1px)] top-[63%] z-20 hidden w-max -translate-y-1/2 md:block">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: 0.6,
                    ease: "easeOut",
                  }}
                >
                  <p className="mb-1 text-[clamp(14px,1.5vw,22px)] font-bold tracking-[0.32em] text-[#35D6B0] drop-shadow-[0_0_14px_rgba(53,214,176,0.65)]">
                    HELLO, I'M
                  </p>

                  <h2 className="text-[clamp(30px,4vw,64px)] font-extrabold leading-[1.15] tracking-[0.04em] text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                    IRAPPA
                  </h2>

                  <div className="mt-7 flex items-center gap-3">
                    {socials.map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className={socialClass}
                      >
                        <Icon size={17} />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* DESKTOP RIGHT CONTENT */}
              <div className="absolute left-[calc(100%-1px)] top-[62%] z-20 hidden w-max -translate-y-1/2 md:block">
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: 0.6,
                    ease: "easeOut",
                  }}
                  className="text-left"
                >
                  <div className="space-y-6 text-xl font-bold text-[#D8DCE8] drop-shadow-[0_0_12px_rgba(210,216,228,0.45)] xl:text-2xl">
                    {expertise.map((item) => (
                      <p
                        key={item}
                        className="flex items-center gap-2 transition-all duration-300 hover:translate-x-1 hover:text-[#35D6B0] hover:drop-shadow-[0_0_10px_rgba(53,214,176,0.5)]"
                      >
                        <span className="text-lg text-[#35D6B0] drop-shadow-[0_0_8px_rgba(53,214,176,0.7)]">
                          ★
                        </span>
                        {item}
                      </p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* MOBILE INTRO */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute inset-x-0 bottom-14 z-30 text-center md:hidden"
          >
            <p className="mb-0.5 text-xs font-bold tracking-[0.3em] text-[#35D6B0] drop-shadow-[0_0_12px_rgba(53,214,176,0.6)]">
              HELLO, I'M
            </p>

            <h2 className="text-4xl font-extrabold tracking-[0.05em] text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              IRAPPA
            </h2>

            <div className="mt-3 flex items-center justify-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-black/70 text-[#777777] backdrop-blur-xl transition-all duration-300 hover:border-white/25 hover:text-[#aaaaaa]"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>

            <div className="mx-auto mt-3 flex max-w-[360px] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-2">
              {expertise.map((item, i) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[#D8DCE8]"
                >
                  <motion.span
                    animate={{ opacity: [1, 0.1, 1] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.25,
                    }}
                    className="inline-flex h-1.5 w-1.5 rounded-full bg-[#35D6B0] shadow-[0_0_10px_rgba(53,214,176,0.9)]"
                  />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              <a
                href="/Irappa-Shivanand-Mali-Resume.pdf"
                download="Irappa-Shivanand-Mali-Resume.pdf"
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-xl transition-all duration-300 hover:bg-white/[0.12] hover:text-white"
              >
                Download CV
                <Download size={16} />
              </a>

              <a
                href="#projects"
                className="flex items-center gap-2 rounded-full border border-[#35D6B0] bg-[#35D6B0] px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#35D6B0]/85"
              >
                Projects
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* SCROLL INDICATOR */}
        <motion.button
          type="button"
          aria-label="Scroll down to the About section"
          onClick={() =>
            document.getElementById("about")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="group absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 md:bottom-10 md:left-8 md:translate-x-0 md:flex-col md:gap-4 lg:left-14"
        >
          <span className="text-[9px] font-semibold tracking-[0.3em] text-white/50 transition-colors duration-300 group-hover:text-[#35D6B0] md:text-[10px] md:[writing-mode:vertical-rl]">
            SCROLL DOWN
          </span>

          <motion.span
            animate={{ y: [0, 3, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex md:hidden"
          >
            <ChevronsDown size={14} className="text-[#35D6B0]" />
          </motion.span>

          <span className="relative hidden h-16 w-px overflow-hidden bg-white/15 md:block">
            <motion.span
              animate={{ y: [-26, 66] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-0 top-0 h-6 w-px bg-gradient-to-b from-transparent via-[#35D6B0] to-transparent"
            />
          </span>

          <span className="relative hidden h-2 w-2 items-center justify-center md:flex">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35D6B0]/60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#35D6B0] shadow-[0_0_8px_rgba(53,214,176,0.8)]" />
          </span>
        </motion.button>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="relative w-full overflow-hidden px-5 pb-12 pt-28 md:px-10 md:pb-14 lg:px-16"
      >
        <div className="pointer-events-none absolute right-[-200px] top-[15%] h-[550px] w-[550px] bg-[radial-gradient(circle,rgba(53,214,176,0.08)_0%,transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="grid items-center gap-10 md:grid-cols-[40%_60%] md:gap-0">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center text-center"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#35D6B0]" />
                <p className="text-sm font-semibold tracking-[0.3em] text-[#35D6B0]">
                  01 — ABOUT ME
                </p>
              </div>

              <h2 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
                GET TO
                <br />
                KNOW
                <br />
                <span className="text-[#35D6B0]">ME.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border-l border-[#35D6B0]/30 pl-6 md:pl-8"
            >
              <p className="mb-4 text-sm font-bold tracking-[0.2em] text-[#35D6B0]">
                WHO I AM
              </p>

              <h3 className="mb-5 text-2xl font-bold leading-snug text-white md:text-3xl">
                BCA Student & Aspiring Python Backend Developer
                <span className="text-[#35D6B0]">
                  {" "}
                  and AI Engineer.
                </span>
              </h3>

              <p className="text-sm leading-8 text-gray-400 md:text-base">
                I'm a BCA student and aspiring Full-Stack Developer with a strong
                interest in Python, Artificial Intelligence, Machine Learning,
                and modern software engineering. I enjoy building practical
                applications, exploring emerging technologies, solving real-world
                problems, and transforming ideas into working software.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3">
                {[
                  {
                    number: "01",
                    title: "FULL-STACK",
                    subtitle: "DEVELOPMENT",
                  },
                  {
                    number: "02",
                    title: "PYTHON",
                    subtitle: "BACKEND",
                  },
                  {
                    number: "03",
                    title: "AI & ML",
                    subtitle: "EXPLORATION",
                  },
                ].map((service) => (
                  <motion.div
                    key={service.number}
                    whileHover={{ y: -4 }}
                    className="shine-card min-w-0 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-3 transition-all duration-300 hover:border-white/25 sm:px-3"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <span className="text-[10px] font-semibold tracking-widest text-[#35D6B0]">
                        {service.number}
                      </span>

                      <span className="h-[1px] w-5 bg-[#35D6B0]" />

                      <span className="text-[10px] font-semibold tracking-widest text-[#35D6B0]">
                        SERVICE
                      </span>
                    </div>

                    <h4 className="break-words text-[11px] font-bold tracking-wide text-white sm:text-sm">
                      {service.title}
                    </h4>

                    <p className="mt-1 break-words text-[9px] font-semibold tracking-[0.08em] text-gray-400 sm:text-[10px]">
                      {service.subtitle}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="relative w-full overflow-hidden px-5 pb-10 pt-12 md:px-10 md:pb-12 md:pt-14 lg:px-16"
      >
        <div className="pointer-events-none absolute left-[-150px] top-[25%] h-[350px] w-[350px] bg-[radial-gradient(circle,rgba(53,214,176,0.07)_0%,transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#35D6B0]" />
              <p className="text-sm font-semibold tracking-[0.3em] text-[#35D6B0]">
                02 — MY SKILLS
              </p>
            </div>

            <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              TECHNICAL <span className="text-[#35D6B0]">SKILLS.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-gray-400 md:text-base">
              Technologies and tools I use to build modern web and mobile
              applications.
            </p>
          </motion.div>

          {/* FILTER TABS */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {skillTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSkill(tab)}
                aria-pressed={activeSkill === tab}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeSkill === tab
                    ? "border-[#35D6B0] bg-[#35D6B0]/10 text-[#35D6B0] shadow-[0_0_18px_rgba(53,214,176,0.12)]"
                    : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-white/30 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </motion.div>

          <SkillGrid
            key={activeSkill}
            items={visibleSkills}
            full={!introDone}
            onDone={() => setIntroDone(true)}
          />
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="relative w-full overflow-hidden px-5 pb-16 pt-10 md:px-10 md:pb-20 md:pt-12 lg:px-16"
      >
        <div className="pointer-events-none absolute right-[-180px] top-[10%] h-[500px] w-[500px] bg-[radial-gradient(circle,rgba(53,214,176,0.07)_0%,transparent_65%)]" />
        <div className="pointer-events-none absolute bottom-[10%] left-[-180px] h-[450px] w-[450px] bg-[radial-gradient(circle,rgba(53,214,176,0.05)_0%,transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-[1300px]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-start"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#35D6B0]" />
              <p className="text-sm font-semibold tracking-[0.3em] text-[#35D6B0]">
                03 — MY WORK
              </p>
            </div>

            <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              FEATURED <span className="text-[#35D6B0]">PROJECTS.</span>
            </h2>

            <p className="mt-4 block w-full max-w-2xl text-left text-sm leading-7 text-gray-400 md:text-base">
              A selection of projects that showcase my development journey,
              technical skills, and problem-solving approach.
            </p>
          </motion.div>

          <div className="mt-10 space-y-12 md:mt-12 md:space-y-16">
            {projects.map((project) => (
              <ProjectShowcase key={project.number} project={project} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-12 flex flex-col items-center justify-center border-y border-white/10 py-6 text-center sm:flex-row sm:gap-5"
          >
            <p className="text-[10px] font-semibold tracking-[0.2em] text-white/40 sm:text-xs">
              WANT TO SEE MORE?
            </p>

            <a
              href="https://github.com/sachinaras388-tech"
              target="_blank"
              rel="noreferrer"
              className="group mt-3 inline-flex items-center gap-2 text-sm font-bold tracking-wide text-white transition-colors hover:text-[#35D6B0] sm:mt-0"
            >
              <FaGithub size={17} />
              EXPLORE MY GITHUB
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        className="relative w-full overflow-hidden px-5 pb-24 pt-10 md:px-10 md:pb-28 md:pt-12 lg:px-16"
      >
        <div className="relative z-10 mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#35D6B0]" />
              <p className="text-sm font-semibold tracking-[0.3em] text-[#35D6B0]">
                04 — EXPERIENCE &amp; LEARNING
              </p>
            </div>
            <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              MY PROFESSIONAL <span className="text-[#35D6B0]">JOURNEY.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
              Internships and technology-focused opportunities that are shaping my development journey.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {experience.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl transition-colors hover:border-[#35D6B0]/50"
              >
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#35D6B0]">{item.type}</p>
                <h3 className="mt-3 text-xl font-bold text-white">{item.name}</h3>
                <p className="mt-1 text-sm font-semibold text-white/70">{item.detail}</p>
                <p className="mt-4 text-sm leading-6 text-gray-400">{item.note}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section
        id="education"
        className="relative w-full overflow-hidden px-5 pb-24 pt-10 md:px-10 md:pb-28 md:pt-12 lg:px-16"
      >
        <div className="pointer-events-none absolute left-[-180px] top-[15%] h-[450px] w-[450px] bg-[radial-gradient(circle,rgba(53,214,176,0.06)_0%,transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-start"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#35D6B0]" />
              <p className="text-sm font-semibold tracking-[0.3em] text-[#35D6B0]">
                05 — EDUCATION
              </p>
            </div>

            <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              MY ACADEMIC <span className="text-[#35D6B0]">JOURNEY.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-left text-sm leading-7 text-gray-400 md:text-base">
              My educational journey and the foundation behind my software
              engineering career.
            </p>
          </motion.div>

          <EducationReveal />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="relative w-full overflow-hidden px-5 py-16 md:px-10 md:py-20 lg:px-16"
      >
        <div className="pointer-events-none absolute right-[-180px] top-[10%] h-[450px] w-[450px] bg-[radial-gradient(circle,rgba(53,214,176,0.08)_0%,transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#35D6B0]" />
              <p className="text-sm font-semibold tracking-[0.3em] text-[#35D6B0]">
                06 — GET IN TOUCH
              </p>
            </div>
            <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              LET'S WORK <span className="text-[#35D6B0]">TOGETHER.</span>
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT: SEPARATE CARDS */}
            <div className="grid min-w-0 gap-4">
              {[
                {
                  label: "EMAIL",
                  value: "sachinaras388@gmail.com",
                  href: "mailto:sachinaras388@gmail.com",
                  icon: <span className="text-xl">@</span>,
                },
                {
                  label: "WHATSAPP",
                  value: "+91 93809 29684",
                  href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
                  icon: <FaWhatsapp size={21} />,
                },
                {
                  label: "LOCATION",
                  value: "Mahalingpur, Karnataka, India",
                  href: "https://www.google.com/maps/search/?api=1&query=Mahalingpur%2C%20Karnataka%2C%20India",
                  icon: <Globe size={21} />,
                },
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 6 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="shine-card group relative flex min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] via-black/60 to-black p-4 transition-colors hover:border-[#35D6B0]/60"
                >
                  <span className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-[#35D6B0] shadow-[0_0_14px_rgba(53,214,176,0.9)]" />
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#35D6B0]/25 bg-[#35D6B0]/10 text-[#35D6B0] transition-colors group-hover:bg-[#35D6B0] group-hover:text-black">
                    {item.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] font-bold tracking-[0.25em] text-white/40">
                      {item.label}
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold text-white">
                      {item.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="ml-auto shrink-0 text-white/30 group-hover:text-[#35D6B0]"
                  />
                </motion.a>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#35D6B0]/30 bg-[#35D6B0]/[0.07] px-4 py-3">
                <p className="flex items-center gap-2 text-xs font-semibold text-white">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#35D6B0]" />
                  Open to internships
                </p>
                <div className="flex gap-2">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className={socialClass}
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: FORM CARD */}
            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              ref={contactFormRef}
              onSubmit={async (e) => {
                e.preventDefault();
                if (!contactFormRef.current || isSending) return;

                setIsSending(true);
                setContactStatus(null);

                try {
                  await emailjs.sendForm(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    contactFormRef.current,
                    { publicKey: EMAILJS_PUBLIC_KEY }
                  );
                  setContactStatus("success");
                  contactFormRef.current.reset();
                } catch (error) {
                  console.error("EmailJS send error:", error);
                  setContactStatus("error");
                } finally {
                  setIsSending(false);
                }
              }}
              className="relative flex min-w-0 flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_0_45px_rgba(53,214,176,0.1)] backdrop-blur-xl sm:p-7"
            >
              <span className="pointer-events-none absolute -left-1 -top-1 h-7 w-7 rounded-tl-xl border-l-2 border-t-2 border-[#35D6B0]" />
              <span className="pointer-events-none absolute -bottom-1 -right-1 h-7 w-7 rounded-br-xl border-b-2 border-r-2 border-[#35D6B0]" />
              <h3 className="text-xl font-bold text-white">Send a message</h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {["name", "email", "subject"].map((name) => (
                  <input
                    key={name}
                    name={name}
                    type={name === "email" ? "email" : "text"}
                    required
                    aria-label={name}
                    placeholder={
                      name === "subject" ? "Subject" : `Your ${name}`
                    }
                    className={`w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-base text-white outline-none placeholder:text-gray-500 focus:border-[#35D6B0]/70 sm:text-sm ${
                      name === "subject" ? "sm:col-span-2" : ""
                    }`}
                  />
                ))}
              </div>
              <textarea
                name="message"
                required
                rows={4}
                aria-label="Message"
                placeholder="Your message"
                className="w-full flex-1 resize-none rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-base text-white outline-none placeholder:text-gray-500 focus:border-[#35D6B0]/70 sm:text-sm"
              />
              <button
                type="submit"
                disabled={isSending}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#35D6B0] py-3.5 text-sm font-bold text-black transition-all hover:shadow-[0_0_30px_rgba(53,214,176,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "SENDING..." : "SEND MESSAGE"}
                {!isSending && (
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                )}
              </button>
              {contactStatus === "success" && (
                <p role="status" className="text-sm font-medium text-[#35D6B0]">
                  Message sent successfully! Thank you for contacting me.
                </p>
              )}
              {contactStatus === "error" && (
                <p role="alert" className="text-sm font-medium text-red-400">
                  Message could not be sent. Please try again in a moment.
                </p>
              )}
            </motion.form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-black/80 px-5 py-9 backdrop-blur-md md:px-10 md:py-10 lg:px-16">
        <style>{`
          @keyframes footer-bulb {
            0%, 100% { opacity: 0.25; }
            50% { opacity: 1; }
          }
        `}</style>

        {/* BULB GLOW LINE */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-px"
          style={{ animation: "footer-bulb 2.8s ease-in-out infinite" }}
        >
          <div className="mx-auto h-[2px] w-2/3 bg-gradient-to-r from-transparent via-[#35D6B0] to-transparent shadow-[0_0_18px_3px_rgba(53,214,176,0.6)]" />
          <div className="mx-auto h-10 w-1/2 bg-[radial-gradient(ellipse_at_top,rgba(53,214,176,0.3)_0%,transparent_70%)]" />
        </div>

        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-3 text-center md:grid-cols-[1fr_auto_1fr] md:gap-6">
          <a
            href="#home"
            className="text-xl font-bold text-white md:justify-self-start md:text-2xl"
          >
            Irappa Shivanand Mali<span className="text-[#35D6B0]">.</span>
          </a>

          <p className="text-sm font-semibold tracking-[0.2em] text-white">
            © {new Date().getFullYear()} Irappa Shivanand Mali. All rights reserved.
          </p>

          <p className="text-sm font-medium text-gray-300 md:justify-self-end">
            Designed &amp; built with <span className="text-[#35D6B0]">♥</span>{" "}
            in India
          </p>
        </div>
      </footer>
    </main>
  );
}

// INTRO
const INTRO_IMAGES = ["/images/profile.png", ...projects.map((p) => p.image)];

type Target = {
  left: number;
  top: number;
  width: number;
  fontSize: string;
  sx: number;
  sy: number;
  dx: number;
  dy: number;
};

const INTRO_TEXT =
  "relative flex whitespace-nowrap font-black leading-none tracking-[0.01em] text-[min(12vw,10svh)] md:text-[min(12vw,18svh)] [--sx:1.1] [--sy:1.35] md:[--sx:1.15] md:[--sy:1.4] [@media(max-height:700px)]:md:[--sx:1.5] [transform:scale(var(--sx),var(--sy))]";

function Chrome({ c }: { c: string }) {
  return (
    <span className="portfolio-3d !inline-block">
      <span className="p3d-extrude">{c}</span>
      <span className="p3d-face">{c}</span>
    </span>
  );
}

// SOUNDS
let ac: AudioContext | null = null;

function tone(
  from: number,
  to: number,
  dur: number,
  delay = 0,
  type: OscillatorType = "sine",
  vol = 0.2
) {
  if (!ac) return;
  const t = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur);
}

const pops = (n: number) => {
  tone(150, 700, 0.4, 0, "sawtooth", 0.06);
  for (let i = 0; i < n; i++)
    tone(500 + i * 150, 950 + i * 150, 0.12, 0.15 + i * 0.1, "triangle");
};

const SOUNDS: Record<number, () => void> = {
  1: () => tone(800, 180, 0.3, 0.1),
  2: () => tone(220, 50, 0.3, 0.45, "triangle", 0.4),
  3: () => tone(220, 900, 0.35),
  4: () => pops(2),
  5: () => pops(3),
  6: () => tone(900, 150, 0.25),
  7: () =>
    heroText
      .split("")
      .forEach((_, i) =>
        tone(400 + i * 70, 400 + i * 70, 0.08, i * 0.05, "square", 0.06)
      ),
};

const finale = () => {
  tone(130, 40, 0.8, 0, "sine", 0.5);
  [523, 659, 784, 1047].forEach((f, i) =>
    tone(f, f, 1.4, i * 0.08, "triangle", 0.15)
  );
};

function Intro({
  onReveal,
  onLand,
}: {
  onReveal: () => void;
  onLand: () => void;
}) {
  const [loaded, setLoaded] = useState(0);
  const [step, setStep] = useState(0);
  const [target, setTarget] = useState<Target | null>(null);

  useEffect(() => {
    let alive = true;
    let count = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) =>
      new Promise((r) => timers.push(setTimeout(r, ms)));

    const tasks: Promise<unknown>[] = [
      ...INTRO_IMAGES.map(
        (src) =>
          new Promise((r) => {
            const img = new Image();
            img.onload = img.onerror = r;
            img.src = src;
          })
      ),
      document.fonts.load("900 1em Outfit"),
      import("./ThreeBackground"),
    ];

    const tracked = tasks.map((t) =>
      t
        .catch(() => {})
        .then(() => {
          count += 1;
          if (alive) setLoaded(Math.round((count / tasks.length) * 100));
        })
    );

    Promise.all([
      Promise.race([Promise.all(tracked), wait(8000)]),
      wait(900),
    ]).then(() => {
      if (!alive) return;
      setLoaded(100);
      setReady(true);
    });

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, []);

  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const ids = [400, 1000, 1600, 2500, 3300, 4100, 4700, 5600].map((ms, i) =>
      setTimeout(() => setStep(i + 1), ms)
    );
    return () => ids.forEach(clearTimeout);
  }, [started]);

  useEffect(() => SOUNDS[step]?.(), [step]);

  useEffect(() => {
    if (target) tone(120, 900, 0.9, 0, "sawtooth", 0.07);
  }, [target]);

  useEffect(() => {
    if (step !== 8) return;
    onReveal();

    const id = setTimeout(() => {
      const h1 = document.querySelector<HTMLElement>("#home .portfolio-3d");
      if (!h1) return onLand();

      const r = h1.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;

      setTarget({
        left: cx - h1.offsetWidth / 2,
        top: cy - h1.offsetHeight / 2,
        width: h1.offsetWidth,
        fontSize: getComputedStyle(h1).fontSize,
        sx: r.width / h1.offsetWidth,
        sy: r.height / h1.offsetHeight,
        dx: window.innerWidth / 2 - cx,
        dy: window.innerHeight / 2 - cy,
      });
    }, 100);

    return () => clearTimeout(id);
  }, [step]);

  const letter = (ch: string, show: boolean, delay: number, from: number) => (
    <motion.span
      key={ch}
      className="inline-block"
      initial={{ opacity: 0, x: from, scale: 0.3 }}
      animate={show ? { opacity: 1, x: 0, scale: 1 } : {}}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay }}
    >
      <Chrome c={ch} />
    </motion.span>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden text-white">
      <motion.div
        className="absolute inset-0 bg-[#050505]"
        animate={{ opacity: target ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* LOADING LINE */}
      {!started && (
        <div className="relative flex flex-col items-center">
          <div className="pointer-events-none absolute -top-24 h-[420px] w-[420px] bg-[radial-gradient(circle,rgba(53,214,176,0.14)_0%,transparent_65%)]" />

          <button
            type="button"
            disabled={!ready}
            aria-label={ready ? "Enter site" : "Loading"}
            onClick={() => {
              ac = new AudioContext();
              setStarted(true);
            }}
            className="group relative flex h-44 w-44 items-center justify-center rounded-full transition-transform duration-300 enabled:hover:scale-105 enabled:active:scale-95"
          >
            {ready && (
              <span className="absolute inset-3 animate-ping rounded-full border border-[#35D6B0]/40 [animation-duration:1.8s]" />
            )}

            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 -rotate-90 drop-shadow-[0_0_10px_rgba(53,214,176,0.7)]"
            >
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1.5"
              />
              <circle
                cx="50"
                cy="50"
                r="46"
                fill="none"
                stroke="#35D6B0"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 - loaded}
                style={{ transition: "stroke-dashoffset 0.4s ease" }}
              />
            </svg>

            <span className="absolute inset-3 rounded-full bg-white/[0.04] transition-colors duration-300 group-enabled:group-hover:bg-[#35D6B0]" />

            {ready ? (
              <span className="relative pl-[0.3em] text-lg font-black tracking-[0.3em] text-white transition-colors group-hover:text-black">
                ENTER
              </span>
            ) : (
              <span className="relative text-4xl font-black text-white">
                {loaded}
                <span className="text-lg text-[#35D6B0]">%</span>
              </span>
            )}
          </button>

          <p className="relative mt-8 text-xl font-bold text-white">
            Irappa Shivanand Mali<span className="text-[#35D6B0]">.</span>
          </p>
          <p
            className={`relative mt-4 flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide ${
              ready
                ? "animate-pulse border-[#35D6B0]/50 bg-[#35D6B0]/10 text-[#35D6B0]"
                : "border-white/10 text-gray-500"
            }`}
          >
            {ready
              ? "🔊 Turn up your volume for the best experience"
              : "Loading portfolio"}
          </p>
        </div>
      )}

      {/* DOT + I + YAS / RU */}
      {step > 0 && step < 7 && (
        <div className={INTRO_TEXT}>
          {["I", "R", "A"].map((c, i) =>
            letter(c, step >= 5, (2 - i) * 0.1, 60)
          )}

          <span className="relative inline-block">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: -400 }}
              animate={
                step >= 5
                  ? { opacity: 1, y: 0, x: [0, -70, 0], rotate: 0 }
                  : step === 4
                  ? { opacity: 1, y: 0, x: [0, 70, 0], rotate: 360 }
                  : step === 3
                  ? { opacity: 1, y: [0, -130, 0] }
                  : step === 2
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <Chrome c="P" />
            </motion.span>

            <span
              className="absolute -bottom-[0.3em] left-1/2 -ml-[0.11em] h-[0.22em] w-[0.22em]"
              style={{
                transform: "scale(calc(1 / var(--sx)), calc(1 / var(--sy)))",
              }}
            >
              <motion.span
                className="block h-full w-full rounded-full bg-[linear-gradient(180deg,#f4f6fa,#a9afbd_40%,#0f1217_50%,#3f9384_58%,#ffffff)] shadow-[0_0_20px_rgba(255,255,255,0.35)]"
                initial={{ y: -400 }}
                animate={
                  step >= 6
                    ? { y: 0, scale: 0, opacity: 0 }
                    : step === 3
                    ? { y: [0, -45, 0], scale: [1, 1.5, 1] }
                    : { y: 0 }
                }
                transition={
                  step === 1
                    ? { type: "spring", stiffness: 220, damping: 10 }
                    : { duration: 0.5 }
                }
              />
            </span>
          </span>

          {["P", "A"].map((c, i) => letter(c, step >= 4, i * 0.1, -60))}
        </div>
      )}

      {/* IRAPPA -> DEVELOPER */}
      {step >= 7 && !target && (
        <div className={INTRO_TEXT}>
          {heroText.split("").map((c, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
            >
              <Chrome c={c} />
            </motion.span>
          ))}
        </div>
      )}

      {/* HOME එකට යනවා */}
      {target && (
        <motion.div
          className="absolute"
          style={{ left: target.left, top: target.top, width: target.width }}
          initial={{
            x: target.dx,
            y: target.dy,
            scaleX: target.sx,
            scaleY: target.sy,
          }}
          animate={{ x: 0, y: 0, scaleX: target.sx, scaleY: target.sy }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
          onAnimationComplete={() => {
            finale();
            onLand();
          }}
        >
          <h1
            className="portfolio-3d whitespace-nowrap font-black leading-none tracking-[0.01em]"
            style={{ fontSize: target.fontSize }}
          >
            <span className="p3d-extrude">{heroText}</span>
            <span className="p3d-face">{heroText}</span>
          </h1>
        </motion.div>
      )}
    </div>
  );
}

function Root() {
  const [stage, setStage] = useState<"intro" | "fly" | "drop" | "done">(
    "intro"
  );

  useEffect(() => {
    if (stage !== "drop") return;
    const id = setTimeout(() => setStage("done"), 1800);
    return () => clearTimeout(id);
  }, [stage]);

  return (
    <>
      {stage !== "intro" && (
        <div
          className={
            stage === "fly"
              ? "intro-wait"
              : stage === "drop"
              ? "intro-drop"
              : ""
          }
        >
          <App />
        </div>
      )}
      {(stage === "intro" || stage === "fly") && (
        <Intro
          onReveal={() => setStage("fly")}
          onLand={() => setStage("drop")}
        />
      )}
    </>
  );
}

export default Root;

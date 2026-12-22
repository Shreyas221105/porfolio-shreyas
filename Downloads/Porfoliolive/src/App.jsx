import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Award,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Braces,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import ProjectArtwork from "./ProjectArtwork.jsx";

const EMAIL = "shreyasmohite221105@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/shreyas-mohite-221105/";
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

const profiles = [
  { name: "LinkedIn", url: LINKEDIN_URL, icon: Linkedin },
  { name: "GitHub", url: "https://github.com/Shreyas221105", icon: Github },
  { name: "LeetCode", url: "https://leetcode.com/u/shreyasm2211/", icon: Braces },
  { name: "Codeforces", url: "https://codeforces.com/profile/shreyas221105", icon: Code2 },
];

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Journey", "#journey"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Blog", "#blog"],
  ["Skills", "#skills"],
  ["Achievements", "#achievements"],
  ["Contact", "#contact"],
];

const education = [
  {
    degree: "B.Tech CS Artificial Intelligence",
    school: "Newton School of Technology",
    period: "2025 — 2029",
    result: "CGPA 7.7",
  },
  {
    degree: "Intermediate · Class XII",
    school: "SM Junior College of Arts, Science and Commerce, Pune",
    period: "2023 — 2024",
    result: "86%",
  },
  {
    degree: "Matriculation · Class X",
    school: "JM Rathi English School and Junior College",
    period: "2021 — 2022",
    result: "96%",
  },
];

const journeyMilestones = [
  {
    id: "matriculation",
    period: "2021 — 2022",
    title: "Building strong foundations",
    subtitle: "Matriculation · Class X",
    detail: "Completed Class X at JM Rathi English School and Junior College with 96%.",
    icon: GraduationCap,
    kind: "EDUCATION",
  },
  {
    id: "intermediate",
    period: "2023 — 2024",
    title: "Exploring what comes next",
    subtitle: "Intermediate · Class XII",
    detail: "Studied at SM Junior College of Arts, Science and Commerce in Pune, earning 86%.",
    icon: BookOpen,
    kind: "EDUCATION",
  },
  {
    id: "founder",
    period: "APR 2024 — NOW",
    title: "Taking an idea from zero",
    subtitle: "Founder · ZENTRIX CAPITALS",
    detail: "Started a technology-focused venture and took on product planning, responsive web development, and end-to-end delivery.",
    icon: BriefcaseBusiness,
    kind: "ENTREPRENEURSHIP",
  },
  {
    id: "engineering",
    period: "2025 — 2029",
    title: "Studying AI, building in public",
    subtitle: "B.Tech CS Artificial Intelligence",
    detail: "Currently studying at Newton School of Technology while exploring AI-powered software, hackathons, robotics, and embedded systems.",
    icon: Cpu,
    kind: "AI & ENGINEERING",
  },
];

const blogPosts = [
  {
    id: "agent-replanning",
    category: "AI & Agents",
    readTime: "4 MIN READ",
    title: "When an AI agent has to re-plan",
    excerpt: "A disruption is only useful to notice when the next decision is clear.",
    body: [
      "Supply-chain problems rarely arrive one at a time. A shipment can be delayed, a route can become unavailable, and an inventory decision can suddenly change the best next move.",
      "This project explores a stateful agent that surfaces at-risk shipments, compares cost and delay trade-offs, and keeps a person in the approval loop. The goal is not just to generate an answer; it is to make the decision and its reasoning easier to follow.",
    ],
  },
  {
    id: "chatbot-context",
    category: "Generative AI",
    readTime: "3 MIN READ",
    title: "Context is part of the conversation",
    excerpt: "Prompt templates and memory can make an LLM chatbot feel much more useful.",
    body: [
      "A chatbot response is only as helpful as the context it can use. Reusable prompt templates make instructions easier to shape, while conversation memory helps a reply stay connected to what came before.",
      "In my LangChain chatbot project, I used these building blocks with LLM APIs and Streamlit to explore context-aware responses and prompt engineering.",
    ],
  },
  {
    id: "sensors-to-software",
    category: "Robotics",
    readTime: "5 MIN READ",
    title: "From sensors to software",
    excerpt: "Line tracking, proximity sensing, motors, and flight controls make code tangible.",
    body: [
      "Embedded projects bring software into the physical world. An IR sensor becomes a signal to interpret, a motor driver turns a decision into movement, and every test reveals something new about the system.",
      "My robotics work includes a line-following robot and a custom RC aircraft. These builds are a hands-on way to explore how software, electronics, and mechanical design fit together.",
    ],
  },
];

const projects = [
  {
    id: "supply-chain-agent",
    group: "ai",
    category: "AGENTIC AI · SUPPLY CHAIN",
    title: "Supply Chain Disruption & Re-Planning Agent",
    description:
      "A stateful AI agent that catches disruptions early, surfaces at-risk shipments, and helps teams choose a smarter plan.",
    details: [
      "Simulates cost and delay across alternative shipping and inventory strategies.",
      "Uses human-in-the-loop approval and persistent decision logs.",
    ],
    tech: ["Python", "LangGraph", "Pandas", "Pydantic", "Streamlit", "Plotly"],
    tone: "violet",
    demo: "https://your-live-demo-url.com",
    repo: "https://github.com/Shreyas221105/supply-chain-disruption-agent",
  },
  {
    id: "talktive-chatbot",
    group: "ai",
    category: "GENERATIVE AI · CONVERSATIONAL",
    title: "AI Chatbot Using LangChain",
    description:
      "A conversational assistant that pairs LLM APIs with thoughtful prompt design to make every exchange feel relevant.",
    details: [
      "Built with reusable prompt templates and conversation memory.",
      "Adds context-aware responses through prompt engineering.",
    ],
    tech: ["Python", "LangChain", "LLM APIs", "Streamlit"],
    tone: "blue",
    demo: "https://your-live-demo-url.com",
    repo: "https://github.com/Shreyas221105/talktive-AI-Chat-bot",
  },
  {
    id: "fixora",
    group: "ai",
    category: "FULL-STACK · SERVICE MARKETPLACE",
    title: "Service Hub — FIXORA",
    description:
      "A responsive home-service platform that brings trusted plumbing, cleaning, and electrical help into one place.",
    details: [
      "Designed service categories, provider details, and booking forms.",
      "Built a modular interface from reusable React components.",
    ],
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    tone: "green",
    demo: "https://your-live-demo-url.com",
    repo: "https://github.com/Shreyas221105/FIXORA",
  },
  {
    id: "budgetstay",
    group: "ai",
    category: "WEB DEVELOPMENT · REACT + VITE",
    title: "BudgetStay",
    description: "A React + Vite project. Explore the repository for implementation details.",
    details: ["Built with the React and Vite development stack."],
    tech: ["React", "Vite", "JavaScript"],
    tone: "blue",
    demo: "https://your-live-demo-url.com",
    repo: "https://github.com/Shreyas221105/budgetstay",
  },
  {
    id: "line-follower",
    group: "robotics",
    category: "AUTONOMOUS ROBOTICS",
    title: "Line Follower Robot — Path & Object Tracking",
    description:
      "An autonomous robot that detects and tracks predefined paths and objects using onboard sensors.",
    details: [
      "Combines line and proximity sensing with motor control for path and object tracking.",
      "Hardware list is ready to adjust to match the final build.",
    ],
    tech: ["Arduino / STM32", "IR sensors", "Object / proximity sensor", "Motor driver", "DC geared motors"],
    tone: "green",
    actions: [
      { label: "Demo video", url: "https://your-line-follower-demo-url.com", icon: ExternalLink },
      { label: "Circuit / wiring diagram", url: "https://your-circuit-diagram-url.com", icon: ExternalLink },
      { label: "GitHub code", url: "https://github.com/your-username/line-follower-robot", icon: Github },
    ],
  },
  {
    id: "rc-plane",
    group: "robotics",
    category: "AEROMODELLING & HARDWARE",
    title: "RC Plane",
    description:
      "Designed and built a custom remote-controlled aircraft alongside embedded systems and sensor-based robotics work.",
    details: [
      "Custom RC aircraft built as a hands-on aeromodelling project.",
      "Hardware list is ready to adjust to match the final build.",
    ],
    tech: ["Arduino / STM32", "Brushless motor", "ESC", "Servo motors", "RC transmitter / receiver", "LiPo battery"],
    tone: "violet",
    actions: [
      { label: "Flight demo video", url: "https://your-flight-demo-url.com", icon: ExternalLink },
      { label: "Build photos", url: "https://your-build-photos-url.com", icon: ExternalLink },
      { label: "Specs / documentation", url: "https://your-rc-plane-documentation-url.com", icon: ExternalLink },
    ],
  },
];

const skillGroups = [
  { title: "Programming", items: ["Python", "C++", "JavaScript", "SQL"] },
  { title: "GenAI & AI", items: ["LLMs", "LangChain", "LangGraph", "LangSmith", "RAG", "Ollama"] },
  { title: "Web development", items: ["React.js", "Node.js", "Express.js", "Django", "HTML", "CSS"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB", "Prisma"] },
  { title: "Libraries", items: ["NumPy", "Pandas"] },
  { title: "Embedded systems", items: ["Arduino", "STM32"] },
  { title: "Tools & platforms", items: ["Git", "GitHub", "Docker", "Streamlit", "Plotly"] },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function SectionHeading({ eyebrow, title, aside }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {aside && <p>{aside}</p>}
    </div>
  );
}

function SocialLinks({ compact = false }) {
  return (
    <div className={`social-links${compact ? " social-links--compact" : ""}`}>
      {profiles.map(({ name, url, icon: Icon }) => (
        <a
          aria-label={name}
          className="social-link"
          href={url}
          key={name}
          rel="noreferrer"
          target="_blank"
          title={name}
        >
          <Icon size={compact ? 17 : 18} strokeWidth={1.7} />
          {!compact && <span>{name}</span>}
        </a>
      ))}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [projectFilter, setProjectFilter] = useState("all");
  const [activeMilestone, setActiveMilestone] = useState("engineering");
  const [blogCategory, setBlogCategory] = useState("All");
  const [activePost, setActivePost] = useState(null);
  const [toast, setToast] = useState("");
  const [theme, setTheme] = useState(() => (
    localStorage.getItem("portfolio-theme-v2") === "dark" ? "dark" : "light"
  ));
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 });
  const filteredProjects = projects.filter(
    (project) => projectFilter === "all" || project.group === projectFilter,
  );
  const filteredPosts = blogPosts.filter(
    (post) => blogCategory === "All" || post.category === blogCategory,
  );
  const selectedMilestone = journeyMilestones.find((milestone) => milestone.id === activeMilestone);
  const MilestoneIcon = selectedMilestone?.icon;
  const selectedPost = blogPosts.find((post) => post.id === activePost);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme-v2", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "light" ? "#f6f7fb" : "#09090b",
    );
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) setActiveSection(`#${visibleSection.target.id}`);
      },
      { rootMargin: "-20% 0px -68% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 3600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    if (!activePost) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") setActivePost(null);
    }
    window.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("dialog-open");
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("dialog-open");
    };
  }, [activePost]);

  function updateSpotlight(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setToast("Email address copied to clipboard.");
    } catch (error) {
      console.error("Could not copy email address:", error);
      setToast("Copy failed. You can select and copy the email address.");
    }
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const subject = encodeURIComponent(`${fields.get("subject")} — ${fields.get("name")}`);
    const body = encodeURIComponent(
      `From: ${fields.get("name")} (${fields.get("email")})\n\n${fields.get("message")}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setToast("Your message draft is ready in your email app.");
    form.reset();
  }

  return (
    <>
      <motion.div aria-hidden="true" className="scroll-progress" style={{ scaleX: scrollProgress }} />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Shreyas Mohite home">
          shreyas<span>.</span>dev
        </a>
        <div className="header-actions">
          <button
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "light"}
            className="theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            type="button"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && (
          <button
            aria-label="Close navigation menu"
            className="nav-scrim"
            onClick={() => setMenuOpen(false)}
            type="button"
          />
        )}
        <nav aria-label="Main navigation" className={menuOpen ? "main-nav main-nav--open" : "main-nav"}>
          {navLinks.map(([label, href]) => (
            <a
              aria-current={activeSection === href ? "location" : undefined}
              className={activeSection === href ? "nav-link nav-link--active" : "nav-link"}
              href={href}
              key={label}
              onClick={() => setMenuOpen(false)}
            >
              {label}
              {activeSection === href && <motion.span className="nav-active-indicator" layoutId="active-nav" />}
            </a>
          ))}
        </nav>
      </header>

      <main className="relative min-h-screen">
        <section className="hero page-shell" id="home">
          <div className="hero-copy">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="availability"
              initial={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.55 }}
            >
              <span className="availability-dot" />
              OPEN TO OPPORTUNITIES
            </motion.div>
            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 22 }}
              transition={{ delay: 0.08, duration: 0.65 }}
            >
              Shreyas
              <br />
              <span>Mohite.</span>
            </motion.h1>
            <motion.p
              animate={{ opacity: 1 }}
              className="hero-role"
              initial={{ opacity: 0 }}
              transition={{ delay: 0.24, duration: 0.6 }}
            >
              Aspiring Generative AI <span>&</span> Software Engineer
            </motion.p>
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="hero-intro"
              initial={{ opacity: 0, y: 16 }}
              transition={{ delay: 0.32, duration: 0.6 }}
            >
              Hands-on experience in Python, LangChain, LLMs, Prompt Engineering,
              Retrieval-Augmented Generation (RAG), and full-stack development. Passionate about
              building scalable AI-powered applications and intelligent systems.
            </motion.p>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.4, duration: 0.55 }}
            >
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="button button-quiet" href="#contact">
                Get in touch <ArrowRight size={15} />
              </a>
            </motion.div>
            <SocialLinks />
          </div>

          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="hero-art"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ delay: 0.26, duration: 0.8 }}
          >
            <div className="art-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-core">
              <span className="core-spark"><Sparkles size={24} /></span>
              <span className="core-label">BUILDING</span>
              <span className="core-title">What’s next?</span>
              <span className="core-code">{"< ideas into impact />"}</span>
            </div>
            <div className="orbit-node node-top"><Bot size={15} /></div>
            <div className="orbit-node node-right"><Code2 size={15} /></div>
            <div className="orbit-node node-bottom"><Atom size={15} /></div>
            <div className="art-caption"><span>FIG. 01</span> Curious by design</div>
            <div className="art-index">SM<span>—</span>01</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="page-shell">
            <SectionHeading
              aside="Curiosity is the starting point. Building is where the learning happens."
              eyebrow="A LITTLE ABOUT ME"
              title="Building with purpose."
            />
            <div className="about-grid">
              <motion.div
                className="about-copy"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
              >
                <span className="about-mark">“</span>
                <p>
                  I’m a B.Tech Computer Science (AI) student who loves learning by making. My
                  interests span generative AI, software engineering, and the little details that
                  make technology genuinely useful.
                </p>
                <p>
                  Outside the classroom, I founded ZENTRIX CAPITALS and have taken on hackathons,
                  robotics projects, and ideas that start with “what if?” I’m here to keep learning
                  and build things that matter.
                </p>
                <a className="text-link" href="#journey">A bit more about my journey <ArrowUpRight size={15} /></a>
              </motion.div>
              <div className="education">
                <div className="subsection-label"><GraduationCap size={17} /> EDUCATION</div>
                {education.map((item, index) => (
                  <motion.article
                    className="education-card"
                    initial="hidden"
                    key={item.degree}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.1 } } }}
                  >
                    <div className="education-card-top">
                      <span className="education-period">{item.period}</span>
                      <span className="education-result">{item.result}</span>
                    </div>
                    <h3>{item.degree}</h3>
                    <p>{item.school}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="journey section-wrap" id="journey">
          <div className="page-shell">
            <SectionHeading
              aside="A few turning points that brought me from learning the basics to building with AI and hardware."
              eyebrow="THE PATH SO FAR"
              title="My journey."
            />
            <div className="journey-layout">
              <div aria-label="Journey milestones" className="journey-track" role="tablist">
                {journeyMilestones.map((milestone, index) => (
                  <button
                    aria-selected={activeMilestone === milestone.id}
                    className={activeMilestone === milestone.id ? "journey-stop journey-stop--active" : "journey-stop"}
                    key={milestone.id}
                    onClick={() => setActiveMilestone(milestone.id)}
                    role="tab"
                    type="button"
                  >
                    <span className="journey-stop-node">{String(index + 1).padStart(2, "0")}</span>
                    <span className="journey-stop-copy">
                      <small>{milestone.period}</small>
                      <strong>{milestone.title}</strong>
                    </span>
                    <ChevronRight className="journey-stop-arrow" size={16} />
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                {selectedMilestone && (
                  <motion.article
                    animate={{ opacity: 1, x: 0 }}
                    className="journey-detail"
                    exit={{ opacity: 0, x: 12 }}
                    initial={{ opacity: 0, x: -12 }}
                    key={selectedMilestone.id}
                    role="tabpanel"
                  >
                    <div className="journey-detail-top">
                      <span className="journey-detail-icon">{MilestoneIcon && <MilestoneIcon size={21} />}</span>
                      <span className="journey-detail-kind">{selectedMilestone.kind}</span>
                      <span className="journey-detail-date">{selectedMilestone.period}</span>
                    </div>
                    <h3>{selectedMilestone.title}</h3>
                    <strong>{selectedMilestone.subtitle}</strong>
                    <p>{selectedMilestone.detail}</p>
                    <div className="journey-controls">
                      <span>{String(journeyMilestones.findIndex((item) => item.id === activeMilestone) + 1).padStart(2, "0")} <i>/</i> {String(journeyMilestones.length).padStart(2, "0")}</span>
                      <div>
                        <button
                          aria-label="Previous milestone"
                          onClick={() => {
                            const index = journeyMilestones.findIndex((item) => item.id === activeMilestone);
                            setActiveMilestone(journeyMilestones[(index - 1 + journeyMilestones.length) % journeyMilestones.length].id);
                          }}
                          type="button"
                        >
                          <ChevronLeft size={17} />
                        </button>
                        <button
                          aria-label="Next milestone"
                          onClick={() => {
                            const index = journeyMilestones.findIndex((item) => item.id === activeMilestone);
                            setActiveMilestone(journeyMilestones[(index + 1) % journeyMilestones.length].id);
                          }}
                          type="button"
                        >
                          <ChevronRight size={17} />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="experience section-wrap" id="experience">
          <div className="page-shell">
            <SectionHeading
              aside="Small teams, big ideas, and a lot of learning along the way."
              eyebrow="WHERE I’VE BEEN"
              title="Experience."
            />
            <motion.article
              className="experience-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={reveal}
            >
              <div className="experience-timeline"><span /></div>
              <div className="experience-main">
                <div className="experience-kicker">FOUNDER <span>·</span> ENTREPRENEURSHIP</div>
                <h3>ZENTRIX CAPITALS</h3>
                <div className="experience-meta"><span>April 2024 — Present</span><span><MapPin size={13} /> Mumbai, India</span></div>
                <p>
                  Founded and developed a technology-focused venture, owning product planning, web
                  development, and digital solutions from first idea to launch.
                </p>
                <ul>
                  <li>Built responsive web applications with JavaScript, HTML, CSS, React.js, and REST APIs.</li>
                  <li>Led end-to-end development: requirements, implementation, testing, and deployment.</li>
                </ul>
              </div>
              <div className="experience-aside"><span>01</span><span>FOUNDER<br />JOURNEY</span></div>
            </motion.article>
          </div>
        </section>

        <section className="projects section-wrap" id="projects">
          <div className="page-shell">
            <SectionHeading
              aside="AI experiments, software products, and hands-on work in robotics and embedded systems."
              eyebrow="SELECTED WORK"
              title="Projects in motion."
            />
            <div aria-label="Filter projects" className="project-filters" role="tablist">
              {[
                { id: "all", label: "All" },
                { id: "ai", label: "AI & Software" },
                { id: "robotics", label: "Robotics & Embedded Systems" },
              ].map((filter) => (
                <button
                  aria-selected={projectFilter === filter.id}
                  className={projectFilter === filter.id ? "project-filter project-filter--active" : "project-filter"}
                  key={filter.id}
                  onClick={() => setProjectFilter(filter.id)}
                  role="tab"
                  type="button"
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="project-grid">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const actions = project.actions ?? [
                    { label: "Live demo", url: project.demo, icon: ExternalLink },
                    { label: "GitHub repo", url: project.repo, icon: Github },
                  ];
                  return (
                    <motion.article
                      className={`project-card project-card--${project.tone}`}
                      initial={{ opacity: 0, y: 18 }}
                      key={project.id}
                      layout
                      onMouseMove={updateSpotlight}
                      transition={{ duration: 0.32, ease: "easeOut" }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      exit={{ opacity: 0, y: 12, transition: { duration: 0.18 } }}
                    >
                      <div className="project-visual">
                        <ProjectArtwork projectId={project.id} />
                        <span className="project-visual-code">{String(index + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}</span>
                        <span className="project-visual-word">{project.category}</span>
                      </div>
                      <div className="project-content">
                        <div className="project-category">{project.category}</div>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <ul className="project-details">
                          {project.details.map((detail) => <li key={detail}><Check size={14} /> {detail}</li>)}
                        </ul>
                        <div className="tag-list">{project.tech.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                        <div className="project-links">
                          {actions.map(({ label, url, icon: ActionIcon }) => (
                            <a href={url} key={label} rel="noreferrer" target="_blank">
                              <ActionIcon size={14} /> {label} <ArrowUpRight size={13} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="blog section-wrap" id="blog">
          <div className="page-shell">
            <SectionHeading
              aside="Short notes from the things I’m building, exploring, and learning along the way."
              eyebrow="IDEAS IN PROGRESS"
              title="The blog."
            />
            <div aria-label="Filter blog notes" className="blog-filters" role="tablist">
              {["All", "AI & Agents", "Generative AI", "Robotics"].map((category) => (
                <button
                  aria-selected={blogCategory === category}
                  className={blogCategory === category ? "blog-filter blog-filter--active" : "blog-filter"}
                  key={category}
                  onClick={() => setBlogCategory(category)}
                  role="tab"
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="blog-grid">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post, index) => {
                  const PostIcon = post.category === "Robotics" ? Cpu : post.category === "AI & Agents" ? Bot : BookOpen;
                  return (
                    <motion.article
                      className="blog-card"
                      initial={{ opacity: 0, y: 18 }}
                      key={post.id}
                      layout
                      transition={{ duration: 0.3, delay: index * 0.04 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.18 }}
                    >
                      <div className="blog-card-top">
                        <span className="blog-card-icon"><PostIcon size={18} /></span>
                        <span>{post.readTime}</span>
                      </div>
                      <span className="blog-category">{post.category}</span>
                      <h3>{post.title}</h3>
                      <p>{post.excerpt}</p>
                      <button className="blog-read" onClick={() => setActivePost(post.id)} type="button">
                        Read note <ArrowUpRight size={15} />
                      </button>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
            <p className="blog-footnote"><span /> Notes are being written and refined as projects evolve.</p>
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <div className="page-shell">
            <SectionHeading
              aside="Tools I reach for, technologies I’m exploring, and plenty more still to learn."
              eyebrow="MY TOOLKIT"
              title="Skills & technologies."
            />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <motion.article
                  className="skill-card"
                  initial="hidden"
                  key={group.title}
                  onMouseMove={updateSpotlight}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.05 } } }}
                >
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="achievements section-wrap" id="achievements">
          <div className="page-shell">
            <SectionHeading
              aside="The best lessons come from shipping, testing, and trying again."
              eyebrow="MILESTONES & CERTIFICATIONS"
              title="A few things I’m proud of."
            />
            <div className="achievement-grid">
              <motion.article
                className="achievement-card achievement-feature"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={reveal}
              >
                <div className="achievement-icon"><Sparkles size={19} /></div>
                <div className="achievement-count">07<span>+</span></div>
                <h3>Hackathons</h3>
                <p>Participated in 7+ hackathons, building and delivering complete products within strict time constraints.</p>
                <span className="achievement-index">01 / 04</span>
              </motion.article>
              <motion.article
                className="achievement-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.1 } } }}
              >
                <div className="achievement-icon"><Code2 size={19} /></div>
                <span className="achievement-label">BUILD · SHIP · LEARN</span>
                <h3>Hacktober</h3>
                <p>Built and delivered a complete product within the hackathon deadline.</p>
                <span className="achievement-index">02 / 04</span>
              </motion.article>
              <motion.article
                className="achievement-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.2 } } }}
              >
                <div className="achievement-icon"><Award size={19} /></div>
                <span className="achievement-label">CERTIFICATE · VIRTUAL VORTEX 2025</span>
                <h3>Design Lead</h3>
                <p>Served as Design Lead for the Virtual Vortex 2025 competition.</p>
                <span className="achievement-index">03 / 04</span>
              </motion.article>
              <motion.article
                className="achievement-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: 0.3 } } }}
              >
                <div className="achievement-icon"><Atom size={19} /></div>
                <span className="achievement-label">ROBOTICS & EMBEDDED</span>
                <h3>Built to move.</h3>
                <p>Built an RC aircraft and a line-following robot that detects and tracks paths and objects using sensors.</p>
                <span className="achievement-index">04 / 04</span>
              </motion.article>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="page-shell">
            <SectionHeading eyebrow="YOUR NEXT IDEA STARTS HERE" title="Let’s build something intelligent together." />
            <div className="contact-grid">
              <div className="contact-copy">
                <p className="contact-intro">
                  Have an interesting problem, a project in mind, or just want to talk about AI? My
                  inbox is open.
                </p>
                <div className="contact-direct-actions">
                  <a className="contact-direct-link contact-direct-link--primary" href={GMAIL_COMPOSE_URL} rel="noreferrer" target="_blank">
                    <Mail size={15} /> Open Gmail <ArrowUpRight size={14} />
                  </a>
                  <a className="contact-direct-link" href={LINKEDIN_URL} rel="noreferrer" target="_blank">
                    <Linkedin size={15} /> Connect on LinkedIn <ArrowUpRight size={14} />
                  </a>
                </div>
                <div className="contact-email-row">
                  <a className="contact-detail" href={`mailto:${EMAIL}`}>
                    <span className="contact-detail-icon"><Mail size={17} /></span>
                    <span><small>EMAIL ME AT</small>{EMAIL}</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <button className="copy-email" onClick={copyEmail} type="button">
                    <Copy size={14} /> Copy email
                  </button>
                </div>
                <a className="contact-detail" href="tel:+918446255147">
                  <span className="contact-detail-icon"><MessageCircle size={17} /></span>
                  <span><small>GIVE ME A CALL</small>+91 8446255147</span>
                  <ArrowUpRight size={16} />
                </a>
                <div className="contact-socials">
                  <span>FIND ME ELSEWHERE</span>
                  <SocialLinks compact />
                </div>
              </div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-row">
                  <label>Name<input autoComplete="name" name="name" placeholder="Your name" required /></label>
                  <label>Email<input autoComplete="email" name="email" placeholder="you@example.com" required type="email" /></label>
                </div>
                <label>Subject<input name="subject" placeholder="What would you like to talk about?" required /></label>
                <label>Message<textarea name="message" placeholder="Tell me a little about it..." required rows="4" /></label>
                <div className="form-footer">
                  <button className="button button-primary" type="submit">Send a message <Send size={15} /></button>
                </div>
                <p className="form-note">Your default email app opens with the message ready to send.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selectedPost && (
          <motion.div
            animate={{ opacity: 1 }}
            className="blog-dialog-backdrop"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActivePost(null);
            }}
          >
            <motion.article
              aria-labelledby="blog-dialog-title"
              aria-modal="true"
              className="blog-dialog"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              role="dialog"
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
            >
              <div className="blog-dialog-top">
                <span>{selectedPost.category} <i>·</i> {selectedPost.readTime}</span>
                <button aria-label="Close note" autoFocus onClick={() => setActivePost(null)} type="button">
                  <X size={17} />
                </button>
              </div>
              <h2 id="blog-dialog-title">{selectedPost.title}</h2>
              <p className="blog-dialog-lede">{selectedPost.excerpt}</p>
              <div className="blog-dialog-body">
                {selectedPost.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="blog-dialog-foot"><span /> FIELD NOTE · WORK IN PROGRESS</div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-live="polite"
            className="toast"
            exit={{ opacity: 0, y: 12 }}
            initial={{ opacity: 0, y: 16 }}
            role="status"
          >
            <CheckCircle2 size={18} />
            <span>{toast}</span>
            <button aria-label="Dismiss notification" onClick={() => setToast("")} type="button">
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="site-footer page-shell">
        <a className="wordmark" href="#home">shreyas<span>.</span>dev</a>
        <span>© 2026 Shreyas Mohite. All rights reserved.</span>
        <a className="back-top" href="#home">BACK TO TOP <ArrowDownRight size={14} /></a>
      </footer>
    </>
  );
}

export default App;

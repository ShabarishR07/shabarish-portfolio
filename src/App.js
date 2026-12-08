/* eslint-disable react/no-unescaped-entities */
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowDownRight, ArrowUpRight, ChevronDown, Github, Linkedin, Mail,
  Menu, X, MapPin, MoveUpRight, Code2, Database, Server, Wrench,
  ExternalLink, FileText, Sparkles, Check, Send, CircleDot
} from "lucide-react";
import "@/App.css";

const portfolio = {
  socials: { linkedin: "https://www.linkedin.com/in/shabarish-r-ab8a73327/", github: "https://github.com/ShabarishR07"},
  heroRoles: [
  "ASPIRING FULL STACK DEVELOPER",
  "WEB APPLICATION BUILDER",
  "CONTINUOUS LEARNER"
],
  skills: [
    { label: "HTML", value: 95 }, { label: "CSS", value: 90 },
    { label: "JavaScript", value: 50 }, { label: "React", value: 30 }
  ],
  projects: [
    {
      id: "01", name: "LeadPulse AI", type: "INTELLIGENT LEAD SCORING PLATFORM", featured: true,
      description: "An intelligent lead management platform that analyzes customer engagement activities, evaluates potential leads, and helps businesses prioritize sales opportunities through automated scoring and actionable analytics.",
      stack: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "Thymeleaf", "Bootstrap"],
      features: ["Automated lead scoring",
"Hot, Warm & Cold lead classification",
"Customer activity tracking",
"Lead prioritization",
"Customer management and search",
"Dashboard analytics"],
      image: "https://images.unsplash.com/photo-1588091210060-1ee4fab270ae?auto=format&fit=crop&w=1400&q=85",
      github: "https://github.com/ShabarishR07/LeadPulse-AI",
      demo: "https://leadpulse-ai-62iv.onrender.com/",
      accent: "cyan"
    },
    {
      id: "02", name: "Alumni OS", type: "INSTITUTIONAL PLATFORM",
      description: "A Java-based management platform designed to connect students, alumni and administrators through a structured system.",
      stack: ["Java 21", "Spring Boot", "PostgreSQL"],
      features: ["Role-based access", "Approval workflow", "Directory search", "Secure authentication"], 
      image: "/images/alumni-os.png",
      github: "",
      demo: "",
      accent: "cyan"
    },
  ],
  certificates: [
    { title: "INVENTRA", issuer: "Ramco Institute of Technology", year: "2026", file: "/certificates/inventra.jpeg" },
    { title: "Logic Detective", issuer: "Ramco Institute of Technology", year: "2026", file: "/certificates/logic-detective.jpeg" },
  ]
};

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, .36, 1] } } };
const navItems = ["home", "about", "skills", "projects", "experience", "certifications", "contact"];

function SectionHeading({ eyebrow, title, note }) {
  return <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }}>
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>{note && <p>{note}</p>}
  </motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [formState, setFormState] = useState("idle");
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollYProgress } = useScroll();
  const orbY = useTransform(scrollYProgress, [0, .5], [0, 180]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let frame;
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    const sections = navItems.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-35% 0px -55%" });
    sections.forEach((section) => observer.observe(section));
    return () => { cancelAnimationFrame(frame); lenis.destroy(); observer.disconnect(); };
  }, []);

  useEffect(() => { const timer = setInterval(() => setRoleIndex((i) => (i + 1) % portfolio.heroRoles.length), 2400); return () => clearInterval(timer); }, []);
  const currentRole = useMemo(() => portfolio.heroRoles[roleIndex], [roleIndex]);
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };
  const submitContact = (e) => { e.preventDefault(); setFormState("sent"); };

  return <div className="site-shell">
    <motion.div className="progress-line" style={{ scaleX: scrollYProgress }} />
    <nav className={`navbar ${active !== "home" ? "navbar-scrolled" : ""}`} data-testid="main-navigation">
      <button className="brand" onClick={() => scrollTo("home")} data-testid="brand-home-link"><span>S</span>HABARISH<span className="brand-dot">.</span></button>
      <div className="desktop-nav">{navItems.map((item, i) => <button key={item} className={active === item ? "active" : ""} onClick={() => scrollTo(item)} data-testid={`nav-${item}-link`}><span>0{i + 1}</span>{item}</button>)}</div>
      <a
  className="resume-btn"
  href="/SHABARISH-RESUME.pdf"
  target="_blank"
  rel="noopener noreferrer"
  data-testid="resume-download-button"
>
  <FileText size={14} />
  Resume
  <ArrowUpRight size={14} />
</a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} data-testid="mobile-menu-toggle">{menuOpen ? <X /> : <Menu />}</button>
    </nav>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-nav" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} data-testid="mobile-navigation">{navItems.map((item) => <button key={item} onClick={() => scrollTo(item)} data-testid={`mobile-nav-${item}-link`}>{item}<ArrowUpRight size={16} /></button>)}</motion.div>}</AnimatePresence>

    <main>
      <section id="home" className="hero section-pad">
        <div className="hero-grid" />
        <motion.div className="hero-orb" style={{ y: orbY }} />
        <div className="hero-index">01 <span>/</span> 07</div>
        <div className="hero-layout">
        <div className="hero-content">
          <motion.div className="hero-kicker" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}><span className="live-dot" /> HELLO, I'M SHABARISH</motion.div>
          <div className="hero-title-mask"><motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: .35, duration: 1.05, ease: [0.16, 1, .3, 1] }}>Building<br /><em>digital</em> experiences<br />through code<span className="accent">.</span></motion.h1></div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}><span>Currently learning</span><strong key={currentRole}>{currentRole}</strong></motion.div>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25 }}>I build practical digital solutions by combining software engineering, analytical thinking and creative problem-solving.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35 }}><button className="button button-primary" onClick={() => scrollTo("projects")} data-testid="hero-explore-work-button">Explore my work <ArrowDownRight size={17} /></button><button className="button button-ghost" onClick={() => scrollTo("contact")} data-testid="hero-contact-button">Get in touch <ArrowUpRight size={16} /></button></motion.div>
        </div>
        <motion.div
  className="hero-profile"
  initial={{ opacity: 0, x: 40 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, delay: 0.3 }}
>
  <div className="hero-profile-glow" />
  <div className="hero-profile-frame">
    <img
      src="/images/shabarish-profile.png"
      alt="Shabarish - Aspiring Full Stack Developer"
    />
  </div>
  <span className="hero-profile-caption">
    BUILDING · LEARNING · CREATING
  </span>
</motion.div>
</div>
        <motion.div className="hero-side-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}><span>SCROLL TO EXPLORE</span><div className="scroll-line" /></motion.div>
        <div className="hero-socials"><a href={portfolio.socials.linkedin} data-testid="hero-linkedin-link" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={portfolio.socials.github} data-testid="hero-github-link" aria-label="GitHub"><Github size={17} /></a><a href={portfolio.socials.email} data-testid="hero-email-link" aria-label="Email"><Mail size={17} /></a></div>
      </section>

      <div className="marquee" aria-label="Areas of interest"><div className="marquee-track">{["CODE WITH PURPOSE", "LEARN IN PUBLIC", "MAKE IT USEFUL", "CODE WITH PURPOSE", "LEARN IN PUBLIC", "MAKE IT USEFUL"].map((word, i) => <span key={i}>{word} <b>✳</b></span>)}</div></div>

      <section id="about" className="section-pad about-section"><div className="section-number">02 <span>/ 07</span></div><SectionHeading eyebrow="The person behind the code" title={<>Turning curiosity<br /><em>into creation.</em></>} note="A computer science student with a bias toward making things real." /><div className="about-grid"><motion.div className="about-copy" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><p className="lead">I'm Shabarish, a Computer Science and Business Systems student passionate about full-stack engineering.</p><p>I enjoy transforming ideas into meaningful digital solutions through technology, creativity and problem-solving. Every project is a chance to learn a better way to think, build and communicate.</p><div className="interest-list"><div><Code2 size={20} /><span><b>Full Stack Development</b><small>Building functional, responsive web applications.</small></span></div></div></motion.div><motion.div className="about-visual" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><div className="visual-ring ring-one" /><div className="visual-ring ring-two" /><div className="visual-core"><span>CSBS</span><small>2024 — 2028</small></div><span className="visual-label label-a">01 / CURIOUS</span><span className="visual-label label-b">BUILD · LEARN · REPEAT</span></motion.div></div><div className="education-card"><div><span className="card-label">CURRENTLY STUDYING</span><h3>B.Tech — Computer Science<br />& Business Systems</h3></div><div><b>Ramco Institute of Technology</b><span>2024 — 2028</span></div><MapPin size={18} /></div></section>

      <section id="skills" className="section-pad skills-section"><div className="section-number">03 <span>/ 07</span></div><SectionHeading eyebrow="The toolkit" title={<>Technologies I<br /><em>work with.</em></>} note="A growing toolkit, measured honestly — no inflated numbers." /><div className="skills-layout"><div className="progress-skills">{portfolio.skills.map((skill, i) => <motion.div className="skill-row" key={skill.label} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * .08 }} viewport={{ once: true }}><div className="skill-label"><span>{skill.label}</span><b>{skill.value}<small>%</small></b></div><div className="skill-track"><motion.div className="skill-fill" initial={{ width: 0 }} whileInView={{ width: `${skill.value}%` }} transition={{ duration: 1, delay: .15 + i * .08 }} viewport={{ once: true }} /></div></motion.div>)}</div><div className="skill-clusters"><SkillCluster icon={<Server />} title="BACKEND" items={["Node.js", "Express.js", "REST APIs"]} /><SkillCluster icon={<Database />} title="DATABASE" items={["MySQL", "PostgreSQL"]} /><SkillCluster icon={<Wrench />} title="TOOLS & PLATFORMS" items={["Git", "GitHub", "VS Code", "Postman"]} /><SkillCluster icon={<CircleDot />} title="PROFESSIONAL" items={["Problem Solving", "Communication", "Teamwork"]} /></div></div></section>

      <section id="projects" className="section-pad projects-section"><div className="section-number">04 <span>/ 07</span></div><SectionHeading eyebrow="Selected work" title={<>Things I've<br /><em>built.</em></>} note="Ideas turned into interfaces, systems and small steps forward." /><div className="project-list">{portfolio.projects.map((project, i) => <motion.article className={`project-card ${project.featured ? "featured" : ""}`} key={project.id} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} transition={{ delay: i * .12 }} onClick={() => setSelectedProject(project)} data-testid={`project-${project.id}-card`}><div className={`project-art ${project.accent}`}>{project.image && <img src={project.image} alt={'${project.name} project preview'} loading="lazy" />}<div className="project-art-overlay" /><span className="project-id">{project.id} / 0{portfolio.projects.length}</span><span className="project-open"><MoveUpRight size={18} /></span>{project.featured && <span className="featured-tag">FEATURED PROJECT</span>}</div><div className="project-info"><span className="card-label">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="stack-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="text-link" onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }} data-testid={`project-${project.id}-details-button`}>View project details <ArrowUpRight size={15} /></button></div></motion.article>)}</div></section>

      <section id="experience" className="section-pad experience-section"><div className="section-number">05 <span>/ 07</span></div><SectionHeading eyebrow="The journey so far" title={<>Professional<br /><em>journey.</em></>} /><div className="timeline"><TimelineItem year="SUMMER 2026" title="Digital Marketing Intern" org="Bluon Tech" text="A practical chapter in my journey. Details to be shaped through the work." /><TimelineItem year="2024 — 2028" title="B.Tech — CSBS" org="Ramco Institute of Technology" text="Learning the foundations of software, systems and the business thinking around them." /></div></section>

      <section id="certifications" className="section-pad cert-section">
  <div className="section-number">06 <span>/ 07</span></div>

  <SectionHeading
    eyebrow="Proof of learning"
    title={<>Learning &<br /><em>certifications.</em></>}
    note="Small milestones that keep the curiosity moving."
  />

  <div className="cert-grid">
    {portfolio.certificates.map((cert, i) => (
      <motion.article
        className="cert-card"
        key={cert.id}
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ delay: i * 0.12 }}
        data-testid={`certificate-${i + 1}-card`}
      >
        <div className="cert-preview">
          {cert.file ? (
            <img
              src={cert.file}
              alt={`${cert.title} certificate`}
              loading="lazy"
            />
          ) : (
            <div className="cert-placeholder">
              <FileText size={42} />
              <span>CERTIFICATE</span>
            </div>
          )}
        </div>

        <div className="cert-top">
          <span>{cert.id}</span>
          <FileText size={18} />
        </div>

        <div className="cert-content">
          <h3>{cert.title}</h3>
          <p>{cert.issuer} <span>·</span> {cert.year}</p>
        </div>

        <div className="cert-actions">
          {cert.file && (
            <a
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              View Certificate <ArrowUpRight size={14} />
            </a>
          )}

          {cert.credential && (
            <a
              href={cert.credential}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              View Credential <ExternalLink size={14} />
            </a>
          )}
        </div>
      </motion.article>
    ))}
  </div>
</section>

      <section id="contact" className="section-pad contact-section"><div className="section-number">07 <span>/ 07</span></div><div className="contact-grid"><div><SectionHeading eyebrow="Start a conversation" title={<>Let's build<br /><em>something meaningful.</em></>} /><p className="contact-intro">Have a project idea, collaboration opportunity or professional inquiry? Let's connect.</p><div className="contact-details"><a href={portfolio.socials.email} data-testid="contact-email-link"><Mail size={18} /> sabarirsl2007@gmail.com <ArrowUpRight size={15} /></a><span data-testid="contact-location"><MapPin size={18} /> Kovilpatti, Tamil Nadu, India</span></div></div><form className="contact-form" onSubmit={submitContact} data-testid="contact-form"><label>Name<input required name="name" placeholder="Your name" data-testid="contact-name-input" /></label><label>Email<input required type="email" name="email" placeholder="you@example.com" data-testid="contact-email-input" /></label><label>Subject<input required name="subject" placeholder="What's on your mind?" data-testid="contact-subject-input" /></label><label>Message<textarea required name="message" rows="4" placeholder="Tell me a little about it..." data-testid="contact-message-input" /></label>{formState === "sent" ? <div className="form-notice" data-testid="contact-local-notice"><Check size={17} /> Thanks — your message is validated locally. Sending is not configured yet.</div> : <button className="button button-primary form-submit" type="submit" data-testid="contact-submit-button">Validate message <Send size={16} /></button>}</form></div></section>
    </main>
    <footer className="footer"><div><button className="brand" onClick={() => scrollTo("home")} data-testid="footer-brand-link"><span>S</span>HABARISH<span className="brand-dot">.</span></button><p>Designed and developed with curiosity,<br />creativity and code.</p></div><div className="footer-nav">{navItems.slice(1).map((item) => <button key={item} onClick={() => scrollTo(item)} data-testid={`footer-${item}-link`}>{item}</button>)}</div><div className="footer-end"><div><a href={portfolio.socials.linkedin} data-testid="footer-linkedin-link"><Linkedin size={16} /></a><a href={portfolio.socials.github} data-testid="footer-github-link"><Github size={16} /></a></div><span>© {new Date().getFullYear()} SHABARISH</span></div></footer>
    <AnimatePresence>{selectedProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)} data-testid="project-details-modal"><motion.div className="project-modal" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProject(null)} data-testid="project-modal-close-button"><X /></button><span className="eyebrow"><span className="eyebrow-dot" />{selectedProject.type}</span><h2>{selectedProject.name}</h2><p>{selectedProject.description}</p><h4>What it explores</h4><ul>{selectedProject.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul><div className="stack-tags">
  {selectedProject.stack.map((tag) => (
    <span key={tag}>{tag}</span>
  ))}
</div>

<div className="project-links">
  {selectedProject.github && (
    <a
      href={selectedProject.github}
      target="_blank"
      rel="noopener noreferrer"
      className="button button-ghost project-link"
      onClick={(e) => e.stopPropagation()}
    >
      <Github size={17} />
      GitHub Repository
      <ArrowUpRight size={15} />
    </a>
  )}

  {selectedProject.demo && (
    <a
      href={selectedProject.demo}
      target="_blank"
      rel="noopener noreferrer"
      className="button button-primary project-link"
      onClick={(e) => e.stopPropagation()}
    >
      <ExternalLink size={16} />
      Live Demo
      <ArrowUpRight size={15} />
    </a>
  )}
</div></motion.div></motion.div>}</AnimatePresence>
  </div>;
}

function SkillCluster({ icon, title, items }) { return <div className="skill-cluster"><div className="cluster-head">{icon}<span>{title}</span></div><div className="badge-list">{items.map((item) => <span key={item}>{item}</span>)}</div></div>; }
function TimelineItem({ year, title, org, text }) { return <motion.div className="timeline-item" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}><div className="timeline-marker" /><span className="timeline-year">{year}</span><div className="timeline-content"><h3>{title}</h3><b>{org}</b><p>{text}</p></div></motion.div>; }

export default App;
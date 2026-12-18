import Image from "next/image";
import { ArrowUp, ArrowUpRight, Atom, BrainCircuit, Coffee, Container, Database, GraduationCap, Heart, Mail, MapPin, PanelTop, Phone, Server, Smartphone, Terminal, Zap, Plus, X } from "lucide-react";
import { experience, profile, questions } from "./content";
import Hero from "./hero";
import SelectedWork from "./selected-work";
import { Preloader, ResumeButton, ResumeDialog, SiteHeader } from "./site-controls";
import { Action, Chips, emailLink, photoPath, SectionHeading, SocialLinks } from "./ui";

const services = [
  { name: "Full stack web apps", icon: PanelTop, color: "yellow", text: "Build a web product with React, Next.js or Angular and a Spring Boot or FastAPI backend." },
  { name: "Backend & APIs", icon: Server, color: "pink", text: "Design Java 17 services with role-based access, Redis caching and repeatable Docker deployments." },
  { name: "Mobile apps & MVPs", icon: Smartphone, color: "mint", text: "Ship cross-platform iOS and Android apps with React Native and Expo." },
  { name: "AI, RAG & automation", icon: BrainCircuit, color: "blue", text: "Build LLM features, document retrieval and automations that fit your team’s work." },
];

const coreSkills = [
  ["Java 17", Coffee, "pink"], ["Spring Boot", Server, "mint"], ["React", Atom, "cyan"], ["Next.js", PanelTop, "yellow"],
  ["Python", Terminal, "blue"], ["FastAPI", Zap, "mint"], ["MongoDB", Database, "purple"], ["Docker", Container, "blue"],
];

const skillGroups = [
  ["Backend", "yellow", ["Java 17", "Spring Boot", "Microservices", "Python", "FastAPI", "REST APIs"]],
  ["Frontend & Mobile", "pink", ["React", "Next.js", "Angular", "React Native", "Expo", "Tailwind CSS"]],
  ["Databases", "mint", ["MongoDB", "MySQL", "Redis", "Schema design", "Query optimization"]],
  ["Infrastructure", "blue", ["Docker", "Nginx", "CI/CD", "Linux", "Cloud deployments"]],
  ["AI & LLMs", "cyan", ["LLMs", "RAG", "Agentic AI", "Prompt engineering", "AI training"]],
  ["Auth & Security", "purple", ["Spring Security", "JWT", "RBAC", "Secure APIs", "Role management"]],
];

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading id="about-title" label="About me" title="Who I am" description="Full Stack Software Engineer · Software Trainer · AI Trainer"><span className="question-sticker" aria-hidden="true">?</span></SectionHeading>
        <div className="about-grid">
          <article className="ink-card about-bio">
            <div className="about-card-top">
              <span className="quote-mark" aria-hidden="true">“</span>
              <Image src={photoPath} width={80} height={80} alt={profile.name} className="about-photo" />
            </div>
            <p className="about-lead">I build software people use and teach developers how to build their own.</p>
            <p>I work full time as a Full Stack Software Engineer at {profile.employer}, with 3+ years of experience shipping software across web, mobile and backend systems.</p>
            <p>I also work part-time on a freelance basis as a Software Trainer at ToonsCode and as an AI Trainer at {profile.aiCompany}.</p>
          </article>
          <div className="venture-grid">
            <div className="ink-card venture-card" data-color="yellow"><span className="venture-label">Software delivery</span><strong className="venture-number">3+</strong><span>Years shipping & teaching</span></div>
            <div className="ink-card venture-card" data-color="mint"><span className="venture-label">Full-time role</span><strong>Chapterfeed</strong><span>Full Stack Software Engineer</span></div>
            <a href={profile.toonscode} target="_blank" rel="noopener noreferrer" className="ink-card venture-card" data-color="purple"><span className="venture-label">Part-time freelance <ArrowUpRight size={16} aria-hidden="true" /></span><strong>ToonsCode</strong><span>Software Trainer</span></a>
            <div className="ink-card venture-card" data-color="blue"><span className="venture-label">Graduate study</span><strong>IIT Patna</strong><span>MS in AI & Cybersecurity · Pursuing</span></div>
          </div>
        </div>
        <div className="education-strip"><GraduationCap size={21} aria-hidden="true" /><span>MS in AI & Cybersecurity · IIT Patna</span><span>PG Full Stack · NIIT StackRoute</span><span>BCA · Patliputra University, 2019–2022</span></div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section section--cream" aria-labelledby="services-title">
      <div className="shell">
        <SectionHeading id="services-title" label="Work with me" title="How I can help" description="From resilient microservices to web, mobile and AI-powered products." />
        <div className="services-grid">
          {services.map(({ name, icon: Icon, color, text }) => <article className="ink-card service-card accent-stripe" data-color={color} key={name}><span className="card-icon"><Icon size={25} aria-hidden="true" /></span><h3>{name}</h3><p>{text}</p></article>)}
        </div>
        <div className="service-cta ink-card">
          <div><h3>Have a project or role in mind?</h3><p>Tell me what you’re building and where you need help.</p></div>
          <Action href="#contact" variant="dark">Get in touch</Action>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading id="skills-title" label="Skills" title="Tech stack" description="The tools I use to build, test and ship software." />
        <ul className="core-skills">
          {coreSkills.map(([name, Icon, color]) => <li className="ink-card" data-color={color} key={name}><span className="card-icon"><Icon size={21} aria-hidden="true" /></span><strong>{name}</strong></li>)}
        </ul>
        <div className="skill-groups">
          {skillGroups.map(([name, color, stack]) => <article className="ink-card skill-card accent-stripe" data-color={color} key={name}><h3>{name}</h3><Chips values={stack} /></article>)}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section section--dark" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading id="experience-title" label="Experience" title="Work history" description="Engineering, AI training and education." />
        <ol className="timeline">
          {experience.map((item, index) => <li key={item.title}>
            <span className="timeline-node" aria-hidden="true">0{index + 1}</span>
            <article className="timeline-card">
              <div className="timeline-meta">{item.dates && <span>{item.dates}</span>}<span>{item.location}</span><span>{item.engagement}</span>{item.current && <span className="timeline-current">Current</span>}</div>
              <h3>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer">{item.title}<ArrowUpRight size={19} aria-hidden="true" /></a> : item.title}</h3>
              <p className="timeline-role">{item.role}</p>
              <ul className="timeline-points">{item.points.map(point => <li key={point}>{point}</li>)}</ul>
              <Chips values={item.stack} />
            </article>
          </li>)}
        </ol>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="section section--cream" aria-labelledby="faq-title">
      <div className="shell">
        <SectionHeading id="faq-title" label="FAQ" title="Questions" description="About my work, tech stack and collaborating together." />
        <div className="faq-grid">
          <aside className="ink-card faq-aside"><h3>Still have a question?</h3><p>Send a short email about your role, project or technical question.</p><Action variant="dark" href={emailLink}>Email me</Action></aside>
          <div className="ink-card faq-list">
            {questions.map(([question, answer], index) => <details key={question} name="portfolio-faq" open={index === 0 ? true : undefined}>
              <summary><span className="faq-number">0{index + 1}</span><span>{question}</span><span className="faq-toggle"><Plus className="faq-plus" size={18} aria-hidden="true" /><X className="faq-close" size={18} aria-hidden="true" /></span></summary>
              <p>{answer}</p>
            </details>)}
          </div>
        </div>
      </div>
    </section>
  );
}

const contactMethods = [
  { label: "Email", value: profile.email, href: emailLink, icon: Mail, color: "yellow" },
  { label: "Phone", value: profile.phone, href: "tel:" + profile.phone.replaceAll(" ", ""), icon: Phone, color: "mint" },
  { label: "Location", value: profile.location, icon: MapPin, color: "cyan" },
];

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell">
        <SectionHeading id="contact-title" label="Contact" title="Let’s work together" description="Open to remote Java and full-stack roles, AI engineering collaborations, and custom product builds." />
        <div className="contact-grid">
          <ul className="ink-card contact-list">
            {contactMethods.map(({ label, value, href, icon: Icon, color }) => {
              const content = <><span className="card-icon" data-color={color}><Icon size={23} aria-hidden="true" /></span><span className="contact-detail"><span>{label}</span><strong>{value}</strong></span>{href && <ArrowUpRight size={19} aria-hidden="true" />}</>;
              return <li key={label}>{href ? <a href={href}>{content}</a> : <div>{content}</div>}</li>;
            })}
          </ul>
          <article className="contact-cta">
            <span className="status-pill"><span className="status-dot" />Open to opportunities</span>
            <h3>Building something ambitious? <span>Say hello.</span></h3>
            <div className="contact-actions"><Action variant="yellow" href={emailLink}>Send email</Action><ResumeButton /></div>
            <SocialLinks labels />
          </article>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div><a href="#hero" className="footer-wordmark">Abhishek <span>Singh</span></a><p>Full stack · AI · Microservices</p></div>
          <a href="#hero" className="square-button" aria-label="Back to top"><ArrowUp size={23} aria-hidden="true" /></a>
        </div>
        <div className="footer-bottom"><SocialLinks includeWhatsApp /><p>© 2026 {profile.name}</p><p>Made with <Heart size={13} aria-label="love" /> in India</p></div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <>
      <Preloader />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Experience />
        <SelectedWork />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ResumeDialog />
    </>
  );
}

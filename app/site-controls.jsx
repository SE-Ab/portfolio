"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText, Menu, Printer, X } from "lucide-react";
import { experience, profile } from "./content";
import { Action, emailLink } from "./ui";

const navigation = [["hero", "Home"], ["about", "About"], ["services", "Services"], ["skills", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["contact", "Contact"]];

export function Preloader() {
  const [progress, setProgress] = useState(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.location.hash) return;
    try {
      if (window.sessionStorage.getItem("as-intro-seen")) return;
    } catch {}

    let frame;
    let timeout;
    const start = performance.now();
    function tick(now) {
      const percent = Math.min(100, Math.floor((now - start) / 6));
      setProgress(percent);
      if (percent < 100) {
        frame = window.requestAnimationFrame(tick);
        return;
      }
      try { window.sessionStorage.setItem("as-intro-seen", "1"); } catch {}
      timeout = window.setTimeout(() => setProgress(null), 100);
    }
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {progress !== null && <motion.div className="preloader dot-grid" aria-hidden="true" exit={{ opacity: 0 }} transition={{ duration: .23 }}>
        <span className="loader-shape loader-pink" /><span className="loader-shape loader-yellow" />
        <span className="loader-shape loader-mint" /><span className="loader-shape loader-blue" />
        <div className="loader-center">
          <span className="loader-mark">AS</span>
          <div className="loader-track"><span style={{ width: progress + "%" }} /></div>
          <div className="loader-text"><span>Loading...</span><span>{progress}%</span></div>
        </div>
      </motion.div>}
    </AnimatePresence>
  );
}

export function SiteHeader() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id));
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      const depth = document.documentElement.scrollHeight - window.innerHeight;
      const visible = [...sections].reverse().find(section => section.getBoundingClientRect().top <= 130);
      setActive(visible?.id ?? "hero");
      setScrolled(y > 12);
      if (progress.current) progress.current.style.transform = "scaleY(" + (depth > 0 ? Math.min(1, y / depth) : 0) + ")";
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      resize.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={"site-header" + (scrolled ? " site-header--scrolled" : "")} onKeyDown={event => {
        if (event.key === "Escape" && open) {
          closeMenu();
          menuButton.current.focus();
        }
      }}>
        <div className="shell header-inner">
          <a href="#hero" className="brand" aria-label="Abhishek Singh, home" onClick={closeMenu}><span className="brand-mark">AS</span><span>Abhishek</span></a>
          <nav id="site-navigation" className={"site-nav" + (open ? " site-nav--open" : "")} aria-label="Main navigation">
            {navigation.map(([id, label]) => <a key={id} href={"#" + id} aria-current={id === active ? "location" : undefined} onClick={closeMenu}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <ResumeButton label="Résumé" variant="dark" onOpen={closeMenu} />
            <button type="button" className="menu-toggle" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="site-navigation" aria-label={open ? "Close navigation" : "Open navigation"} ref={menuButton}>{open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
          </div>
        </div>
      </header>
      <div className="scroll-progress" aria-hidden="true" ref={progress} />
    </>
  );
}

export function Modal({ dialogRef, titleId, children, className = "", onClose, id }) {
  return (
    <dialog id={id} ref={dialogRef} className={"modal " + className} aria-labelledby={titleId} onClose={onClose} onClick={event => {
      if (event.target === event.currentTarget) dialogRef.current.close();
    }}>
      <div className="modal-inner">
        <button className="square-button modal-close" type="button" aria-label="Close dialog" onClick={() => dialogRef.current.close()} autoFocus><X size={20} aria-hidden="true" /></button>
        {children}
      </div>
    </dialog>
  );
}

export function ResumeButton({ label = "View résumé", variant = "white", onOpen }) {
  function openResume() {
    onOpen?.();
    document.getElementById("resume-dialog").showModal();
    document.getElementById("resume-title").focus();
  }

  return <Action variant={variant} onClick={openResume} icon={variant === "dark" ? ArrowUpRight : FileText}>{label}</Action>;
}

export function ResumeDialog() {
  const dialog = useRef(null);

  return (
      <Modal dialogRef={dialog} titleId="resume-title" className="resume-modal" id="resume-dialog">
        <div className="resume-content">
          <span className="section-label">Résumé</span>
          <h2 id="resume-title" tabIndex={-1}>{profile.name}</h2>
          <p>{profile.role} · Software Trainer</p>
          <p><a href={emailLink}>{profile.email}</a> · {profile.location}</p>
          <h3>Experience</h3>
          <ul>{experience.map(item => <li key={item.title}><strong>{item.role}</strong> · {item.title} · {item.engagement}{item.dates && " (" + item.dates + ")"}</li>)}</ul>
          <h3>Core technologies</h3>
          <p>Java 17, Spring Boot, Python, FastAPI, React, Angular, React Native, MongoDB, Redis, Docker and Nginx.</p>
          <h3>Education</h3>
          <ul><li>MS in AI & Cybersecurity, IIT Patna · Pursuing</li><li>Post Graduate Program in Full Stack Software Engineering, NIIT StackRoute</li><li>Bachelor of Computer Applications, Patliputra University · 2019–2022</li></ul>
        </div>
        <Action className="resume-print" variant="yellow" icon={Printer} onClick={() => window.print()}>Print or save PDF</Action>
      </Modal>
  );
}

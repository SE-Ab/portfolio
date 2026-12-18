"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { profile } from "./content";
import { Action, ScrollCue, SocialLinks } from "./ui";
import { BrowserMockup, showcases } from "./previews";

const interval = 7500;
const motionPreference = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange) {
  const media = window.matchMedia(motionPreference);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

const getMotionPreference = () => window.matchMedia(motionPreference).matches;
const initialMotionPreference = () => false;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, getMotionPreference, initialMotionPreference);
  const section = useRef(null);
  const tabList = useRef(null);
  const preview = showcases[active];
  const autoplay = inView && !paused && !reducedMotion;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setActive(index => (index + 1) % showcases.length), interval);
    return () => window.clearTimeout(timer);
  }, [active, autoplay]);

  function select(index) {
    setPaused(true);
    setActive(index);
  }

  function handleTabKeys(event) {
    const last = showcases.length - 1;
    const targets = {
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowRight: active === last ? 0 : active + 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabList.current.querySelectorAll("[role=tab]")[next].focus();
  }

  return (
    <section id="hero" className="hero" ref={section} aria-labelledby="hero-title">
      <div id="home" className="shell hero-grid">
        <div className="hero-copy">
          <div className="status-pill"><span className="status-dot" />Open to remote roles & projects</div>
          <p className="hero-intro">Hey, I’m <strong>{profile.name}</strong></p>
          <h1 id="hero-title" className="hero-title">
            <span className="sr-only">Abhishek Kumar Singh, Full Stack Software Engineer and AI Trainer</span>
            <span className="hero-keyword" aria-hidden="true"><motion.span key={preview.title} initial={reducedMotion || active === 0 ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}>{preview.title}</motion.span></span>
            <span className="hero-second" aria-hidden="true">That <span>ship.</span></span>
          </h1>
          <p className="hero-bio">Full-time Full Stack Software Engineer at Chapterfeed. I also freelance part-time as a Software Trainer at <a href={profile.toonscode} target="_blank" rel="noopener noreferrer">ToonsCode</a> and as an AI Trainer at {profile.aiCompany}.</p>
          <div className="hero-actions">
            <Action href="#contact" variant="yellow">Start a project</Action>
            <Action href="#projects" icon={ArrowDown}>See my work</Action>
          </div>
          <SocialLinks />
        </div>
        <div className="hero-showcase">
          <div className="showcase-frame dot-grid">
            <div className="showcase-bar">
              <span><span className="showcase-square" /> Product showcase</span>
              {!reducedMotion && <button className="cycle-toggle" type="button" aria-label={paused ? "Resume preview rotation" : "Pause preview rotation"} onClick={() => setPaused(value => !value)}>{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}</button>}
            </div>
            {showcases.map((item, index) => (
              <div key={item.title} id={"preview-panel-" + index} role="tabpanel" aria-labelledby={"preview-tab-" + index} hidden={index !== active} tabIndex={0} onFocus={() => setPaused(true)}>
                {index === active && <motion.div key={item.title} initial={reducedMotion || index === 0 ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .28 }}><BrowserMockup preview={item} /></motion.div>}
              </div>
            ))}
            <div className="showcase-caption"><span>{preview.marker}</span><span>Portfolio preview <ArrowUpRight size={13} aria-hidden="true" /></span></div>
          </div>
          <div className="showcase-tabs" role="tablist" aria-label="Product showcase" ref={tabList} onKeyDown={handleTabKeys}>
            {showcases.map((item, index) => (
              <button key={item.title} type="button" role="tab" id={"preview-tab-" + index} aria-controls={"preview-panel-" + index} aria-selected={index === active} tabIndex={index === active ? 0 : -1} onClick={() => select(index)} onFocus={() => setPaused(true)}>
                {item.title}
                {index === active && <motion.span aria-hidden="true" initial={{ scaleX: autoplay ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: autoplay ? interval / 1000 : 0, ease: "linear" }} key={String(autoplay)} />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div id="proof" className="shell hero-bottom">
        <div className="hero-facts"><span><b>3+</b> years shipping software</span><span><b>Software & AI</b> part-time training</span><span><b>IIT Patna</b> MS in AI & Cybersecurity</span></div>
        <ScrollCue />
      </div>
    </section>
  );
}

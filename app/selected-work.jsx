"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { projects, selectedProjects, workflows } from "./content";
import { FeatureMockup, WorkflowThumbnail } from "./previews";
import { Modal } from "./site-controls";
import { Action, Chips, SectionHeading } from "./ui";

const projectById = Object.fromEntries(projects.map(project => [project.id, project]));

function ProjectLinks({ project, openWorkflow }) {
  const workflow = workflows.find(item => item.project === project.id);
  return (
    <div className="project-actions">
      {project.links.map((link, index) => <Action key={link.href} href={link.href} variant={index === 0 ? "dark" : "white"} external>{link.label}</Action>)}
      {workflow && <Action onClick={() => openWorkflow(workflow)} icon={ArrowRight}>Walkthrough</Action>}
    </div>
  );
}

function ProjectCard({ project, index, openWorkflow }) {
  const feature = index < 2;
  return (
    <article id={project.id} data-color={project.color} className={feature ? "project-feature ink-card" : "project-compact ink-card accent-stripe"}>
      {feature && <div className="project-feature-art dot-grid"><FeatureMockup kind={project.id} /></div>}
      <div className="project-body">
        <div className="project-topline">
          {feature ? <span className="project-category">{project.category}</span> : <span className="project-monogram">{project.mark}</span>}
          <span className="project-index" aria-hidden="true">0{index + 1}</span>
        </div>
        {!feature && <p className="project-category">{project.category}</p>}
        <h3>{project.name}</h3>
        {feature && <span className="project-status">{project.status}</span>}
        <p>{project.description}</p>
        <strong className="project-highlight">{project.highlight}</strong>
        <Chips values={project.capabilities ?? project.stack} label={project.capabilities ? "Features" : undefined} />
        <ProjectLinks project={project} openWorkflow={openWorkflow} />
      </div>
    </article>
  );
}

function WorkflowCarousel({ openWorkflow }) {
  const track = useRef(null);
  const [position, setPosition] = useState({ start: true, end: false });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = track.current;
    function update() {
      const start = element.scrollLeft < 2;
      const end = element.scrollLeft >= element.scrollWidth - element.clientWidth - 2;
      setPosition(previous => previous.start === start && previous.end === end ? previous : { start, end });
    }
    update();
    element.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(element);
    return () => {
      element.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  function scroll(direction) {
    const element = track.current;
    const [first, second] = element.children;
    const distance = second.offsetLeft - first.offsetLeft;
    const left = Math.round(element.scrollLeft / distance + direction) * distance;
    element.scrollTo({ left, behavior: reducedMotion ? "instant" : "smooth" });
  }

  return (
    <div className="workflows">
      <div className="workflow-heading">
        <div><h3 id="workflow-heading">Demos & engineering walkthroughs</h3><p>Explore sample flows from the products I’ve built.</p></div>
        <div className="carousel-actions">
          <button type="button" className="square-button" aria-label="Previous walkthroughs" aria-controls="workflows-track" disabled={position.start} onClick={() => scroll(-1)}><ChevronLeft aria-hidden="true" size={23} /></button>
          <button type="button" className="square-button" aria-label="Next walkthroughs" aria-controls="workflows-track" disabled={position.end} onClick={() => scroll(1)}><ChevronRight aria-hidden="true" size={23} /></button>
        </div>
      </div>
      <ul id="workflows-track" className="workflow-track" aria-labelledby="workflow-heading" ref={track}>
        {workflows.map((workflow, index) => {
          const project = projectById[workflow.project];
          return <li className="workflow-card ink-card" data-color={["pink", "yellow", "purple"][index % 3]} key={workflow.id}>
            <button className="workflow-preview-button" type="button" aria-label={"Preview " + workflow.title} onClick={() => openWorkflow(workflow)}>
              <WorkflowThumbnail workflow={workflow.id} mark={project.mark} />
              <span className="workflow-play"><Play size={19} fill="currentColor" aria-hidden="true" /></span>
            </button>
            <div className="workflow-card-body">
              <span className="project-status">{project.name}</span>
              <h4>{workflow.title}</h4>
              <p>{workflow.description}</p>
              <Chips values={(project.capabilities ?? project.stack).slice(0, 3)} label={project.capabilities ? "Features" : undefined} />
              <Action variant="dark" icon={ArrowRight} onClick={() => openWorkflow(workflow)}>Explore demo</Action>
            </div>
          </li>;
        })}
      </ul>
    </div>
  );
}

export default function SelectedWork() {
  const [workflow, setWorkflow] = useState(null);
  const [step, setStep] = useState(0);
  const dialog = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (workflow && !dialog.current.open) dialog.current.showModal();
  }, [workflow]);

  function openWorkflow(item) {
    setStep(0);
    setWorkflow(item);
  }

  const project = workflow ? projectById[workflow.project] : null;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading id="projects-title" label="Projects" title="Selected work" description="Products for businesses, students and the teams that support them." />
        <div className="feature-grid">{selectedProjects.slice(0, 2).map((item, index) => <ProjectCard key={item.id} project={item} index={index} openWorkflow={openWorkflow} />)}</div>
        <div className="compact-grid">{selectedProjects.slice(2).map((item, index) => <ProjectCard key={item.id} project={item} index={index + 2} openWorkflow={openWorkflow} />)}</div>
        <WorkflowCarousel openWorkflow={openWorkflow} />
      </div>
      <Modal dialogRef={dialog} titleId="workflow-title" onClose={() => setWorkflow(null)}>
        {workflow && <>
          <span className="section-label">{project.name}</span>
          <h2 id="workflow-title">{workflow.title}</h2>
          <p>{workflow.description}</p>
          <ol className="workflow-steps" aria-label="Walkthrough steps">
            {workflow.steps.map(([label], index) => <li key={label}><button type="button" aria-current={step === index ? "step" : undefined} onClick={() => setStep(index)}><b>0{index + 1}</b>{label}</button></li>)}
          </ol>
          <motion.div className="workflow-step-detail dot-grid" role="status" key={step} initial={reducedMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .2 }}>
            <h3>{workflow.steps[step][0]}</h3><p>{workflow.steps[step][1]}</p>
          </motion.div>
          <div className="workflow-modal-actions">
            <Action icon={ArrowLeft} disabled={step === 0} onClick={() => setStep(value => value - 1)}>Previous</Action>
            {step < workflow.steps.length - 1
              ? <Action variant="yellow" icon={ArrowRight} onClick={() => setStep(value => value + 1)}>Next step</Action>
              : <Action variant="yellow" href={project.links[0].href} external>{project.links[0].label}</Action>}
          </div>
        </>}
      </Modal>
    </section>
  );
}

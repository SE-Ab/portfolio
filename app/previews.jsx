import { Activity, ArrowRight, ArrowUpRight, BookOpen, Box, BrainCircuit, CalendarDays, Check, Database, GraduationCap, LayoutDashboard, ReceiptText, Server, Smartphone } from "lucide-react";

export const showcases = [
  { title: "Backend APIs", project: "VP Dental Hospital", address: "vpdentalhospital.com", mode: "api", marker: "Spring Boot · Java 17", heading: "Appointment API", icon: Server, color: "purple", rows: [["API gateway", "Route"], ["Spring Security", "Authorize"], ["Appointments", "Persist"]] },
  { title: "Web Apps", project: "MuvAgain Physiotherapy", address: "muvagainphysio.com", mode: "web", marker: "Clinic website · Appointments", heading: "Request an appointment", icon: CalendarDays, color: "blue", rows: [["Explore clinic services", "Browse"], ["Choose a preferred time", "Request"], ["Clinic follow-up", "Confirm"]] },
  { title: "Mobile Apps", project: "Smart Raseed", address: "Android / Smart Raseed", mode: "receipt", marker: "React Native · Spring Boot", heading: "New receipt", icon: ReceiptText, color: "mint", rows: [["Consultation", "₹850"], ["Supplies", "₹150"], ["Total", "₹1,000"]] },
  { title: "AI / RAG", project: "InAppCode", address: "inappcode.com", mode: "ai", marker: "FastAPI · Gemini · Groq", heading: "Generate an exercise", icon: BrainCircuit, color: "pink", rows: [["Practice request", "Input"], ["Provider selection", "Route"], ["Coding exercise", "Output"]] },
  { title: "Dashboards", project: "Physio Saarthi", address: "physiosaarthi.com", mode: "dashboard", marker: "Courses · Content · Inquiries", heading: "Training operations", icon: LayoutDashboard, color: "yellow", rows: [["Courses and batches", "Manage"], ["Videos and articles", "Publish"], ["Training inquiries", "Review"]] },
];

function WindowDots() {
  return <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>;
}

export function BrowserMockup({ preview }) {
  const Icon = preview.icon;
  return (
    <div className="browser-mock" data-color={preview.color}>
      <div className="browser-chrome">
        <WindowDots />
        <span className="browser-address">{preview.address}</span>
        <span className="browser-caption">Example</span>
      </div>
      <div className="mock-content">
        <div className="mock-sidebar" aria-hidden="true">
          <span className="mock-icon"><Icon size={20} /></span>
          <LayoutDashboard size={15} /><Database size={15} /><Activity size={15} />
        </div>
        <div className="mock-main">
          <div className="mock-meta"><span>{preview.project}</span><span className="mock-demo">Sample data</span></div>
          <p className="mock-heading">{preview.heading}</p>
          {preview.mode === "api"
            ? <div className="mock-request"><span>POST</span><code>/appointments</code><ArrowRight size={16} aria-hidden="true" /></div>
            : <div className="mock-request"><Icon size={16} aria-hidden="true" /><span>{preview.marker}</span></div>}
          <ul className="mock-rows">
            {preview.rows.map(([label, detail], index) => (
              <li key={label}><span className="mock-row-index">0{index + 1}</span><strong>{label}</strong><span>{detail}</span></li>
            ))}
          </ul>
          <div className="mock-foot">
            <span><Check size={13} aria-hidden="true" /> {preview.mode === "api" ? "201 · Created" : "Illustrative workflow"}</span>
            {preview.mode === "api" && <span>Java 17 / Spring Boot</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeatureMockup({ kind }) {
  const clinic = kind === "muvagain";
  const name = clinic ? "MuvAgain" : "Physio Saarthi";
  const Icon = clinic ? CalendarDays : GraduationCap;
  const rows = clinic
    ? [["Preferred date", "Select a day"], ["Time window", "Morning or evening"]]
    : [["Course catalogue", "Clinical training"], ["Training resources", "Videos and articles"]];
  const action = clinic ? "Request a slot" : "View courses";
  return (
    <div className="feature-mockups" aria-hidden="true">
      <div className="feature-desktop">
        <div className="feature-chrome"><WindowDots /><span>{name}</span></div>
        <div className="feature-screen">
          <div className="feature-screen-brand"><Icon size={17} /> {name}</div>
          <strong>{clinic ? "Book an appointment" : "Clinical training"}</strong>
          <div className="feature-widgets">
            <div className="feature-rows">{rows.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}</div>
            <div className="feature-widget"><Icon size={24} /><strong>{clinic ? "Clinic booking" : "In-person training"}</strong><span>{action} <ArrowUpRight size={11} /></span></div>
          </div>
        </div>
      </div>
      <div className="feature-phone">
        <span className="phone-notch" />
        <Icon size={23} />
        <strong>{clinic ? "Appointments" : "Your training"}</strong>
        <span className="phone-line" /><span className="phone-line" />
        <span className="phone-cta">{clinic ? "Book" : "Apply"} <ArrowUpRight size={11} /></span>
      </div>
      <span className="mockup-label"><Box size={13} /> Illustrative mockup</span>
    </div>
  );
}

export function WorkflowThumbnail({ workflow, mark }) {
  const Icon = {
    "physio-booking": CalendarDays, "clinical-training": GraduationCap,
    appointments: CalendarDays, academy: BookOpen, practice: BrainCircuit,
    receipts: ReceiptText, discovery: Smartphone, chat: Activity,
  }[workflow];

  return (
    <div className="workflow-thumbnail" aria-hidden="true">
      <div className="workflow-chrome"><WindowDots /><span>Workflow preview</span></div>
      <div className="workflow-art"><span>{mark}</span><Icon size={32} strokeWidth={1.5} /><i /><i /></div>
    </div>
  );
}

import { ArrowDown, ArrowUpRight, GitFork, Mail, MessageCircle, Network } from "lucide-react";
import { profile } from "./content";

export const emailLink = "mailto:" + profile.email;
export const photoPath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/per.jpg";

export function Action({ href, children, variant = "white", icon = ArrowUpRight, external = false, className = "", ...props }) {
  const Icon = icon;
  const style = "action action--" + variant + " " + className;
  const content = <>{children}{Icon && <Icon size={17} aria-hidden="true" />}</>;

  return href
    ? <a className={style} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>{content}</a>
    : <button className={style} type="button" {...props}>{content}</button>;
}

export function SectionHeading({ id, label, title, description, children }) {
  return (
    <header className="section-heading">
      <span className="section-label">{label}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
      {children}
    </header>
  );
}

export function Chips({ values, label = "Technologies" }) {
  return <ul className="chips" aria-label={label}>{values.map(value => <li key={value}>{value}</li>)}</ul>;
}

export function SocialLinks({ labels = false, includeWhatsApp = false }) {
  return (
    <ul className={"social-links" + (labels ? " social-links--labeled" : "")}>
      <li><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitFork size={18} aria-hidden="true" />{labels && "GitHub"}</a></li>
      <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Network size={18} aria-hidden="true" />{labels && "LinkedIn"}</a></li>
      <li><a href={emailLink} aria-label="Email"><Mail size={18} aria-hidden="true" />{labels && "Email"}</a></li>
      {includeWhatsApp && <li><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={18} aria-hidden="true" /></a></li>}
    </ul>
  );
}

export function ScrollCue() {
  return <a className="scroll-cue" href="#about" aria-label="Scroll to About"><span>Scroll</span><span className="scroll-square"><ArrowDown size={17} aria-hidden="true" /></span></a>;
}

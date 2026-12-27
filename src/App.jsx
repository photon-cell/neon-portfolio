import React, { useEffect, useState } from "react";
import { profile, skills, projects } from "./data";
import "./styles/app.css";

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const paths = {
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 5.1 4.8 4.8 0 0 0 18.9 1S17.7.7 15 2.5a13.3 13.3 0 0 0-7 0C5.3.7 4.1 1 4.1 1A4.8 4.8 0 0 0 4 5.1a5.2 5.2 0 0 0-1.3 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18.1V22"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7m0-10v.01M12 17v-7h3a3 3 0 0 1 3 3v4"/></>,
    twitter: <><path d="M22 5.9a8 8 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8 11.9 11.9 0 0 1-8.6-4.4 4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2.5 19a11.8 11.8 0 0 0 18.2-10 8.4 8.4 0 0 0 1.3-3.1Z"/></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Projects", "Contact"];
  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Go to home"><span className="brand-mark">J.</span><span>PORTFOLIO<span className="brand-dot">/</span></span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        <Icon name={open ? "close" : "menu"} size={22} />
      </button>
      <nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
        {links.map((link, i) => <a key={link} className={i === 0 ? "nav-home" : ""} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's talk <Icon name="arrow" size={15}/></a>
      </nav>
    </header>
  );
}

function useTypingEffect(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let wordIndex = 0, charIndex = 0, deleting = false, timer;
    const tick = () => {
      const word = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      setText(word.slice(0, charIndex));
      let delay = deleting ? 55 : 105;
      if (!deleting && charIndex === word.length) { deleting = true; delay = 1350; }
      else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

function SocialLinks() {
  return <div className="social-links">
    {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>}
    {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>}
  </div>;
}

function Hero() {
  const typed = useTypingEffect(["beautiful interfaces.", "thoughtful experiences.", "modern web apps."]);
  return <section className="hero section-wrap" id="home">
    <div className="hero-copy">
      <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line"/></div>
      <p className="hero-intro">Hey, I'm <span>{profile.firstName}.</span></p>
      <h1>I build digital<br/><span className="gradient-text">experiences</span><br/>that feel <span className="outline-text">different.</span></h1>
      <p className="hero-description"><strong>{profile.role}</strong> passionate about creating beautiful, interactive and responsive digital experiences. I love crafting <span className="typed-text">{typed}<i/></span></p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" size={17}/></a>
        <a className="button button-ghost" href="#contact">Get in touch <Icon name="mail" size={16}/></a>
        <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub <Icon name="github" size={16}/></a>
      </div>
      <div className="hero-bottom"><SocialLinks/><span className="scroll-hint">SCROLL TO EXPLORE <span>↓</span></span></div>
    </div>
    <div className="hero-art" aria-label="Abstract purple and blue gradient artwork">
      <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
      <div className="art-glow"/>
      <div className="art-core"><span className="core-symbol">{"</>"}</span><span className="core-caption">CREATIVE<br/>DEVELOPMENT</span></div>
      <div className="floating-card card-top"><span className="mini-dot"/> CLEAN CODE</div>
      <div className="floating-card card-bottom"><span>✳</span> PIXEL PERFECT</div>
      <span className="art-index">FIG. 001 — DIGITAL CRAFT</span>
    </div>
  </section>;
}

function SectionHeading({ label, title, accent }) {
  return <div className="section-heading"><p className="eyebrow"><span className="heading-mark"/> {label}</p><h2>{title} <span className="gradient-text">{accent}</span></h2></div>;
}

function About() {
  return <section className="section-wrap section-block" id="about">
    <SectionHeading label="A LITTLE ABOUT ME" title="Curious mind." accent="Creative builder."/>
    <div className="about-grid">
      <div className="about-lead"><span className="big-quote">“</span><p>I believe the web should be as intuitive as it is beautiful.</p></div>
      <div className="about-copy">
        <p>I'm John, an aspiring frontend developer who enjoys turning creative ideas into polished, useful digital experiences. I care about the details — from responsive layouts and accessible interactions to the small moments that make a product feel special.</p>
        <p>I'm currently strengthening my foundations in HTML, CSS and JavaScript while learning React and modern frontend workflows. I learn by building, testing and improving real projects one step at a time.</p>
        <div className="about-facts"><div><span>BASED IN</span><strong>{profile.location}</strong></div><div><span>FOCUS</span><strong>Frontend & UI</strong></div><div><span>ALWAYS</span><strong>Learning / Building</strong></div></div>
      </div>
    </div>
  </section>;
}

function Skills() {
  return <section className="section-wrap section-block" id="skills">
    <SectionHeading label="MY TOOLKIT" title="Tools I use to" accent="bring ideas to life."/>
    <div className="skills-grid">{skills.map(skill => <article className="skill-card" key={skill.name}>
      <span className="skill-number">{skill.mark} / 06</span><div className="skill-icon">{skill.name.slice(0, 2)}</div>
      <h3>{skill.name}</h3><p>{skill.level}</p><span className="skill-arrow"><Icon name="arrow"/></span>
    </article>)}</div>
  </section>;
}

function Projects() {
  return <section className="section-wrap section-block" id="projects">
    <div className="projects-heading"><SectionHeading label="SELECTED WORK" title="A few things" accent="I've built."/><p className="projects-note">A selection of concepts and projects that reflect how I think, design and build for the web.</p></div>
    <div className="project-list">{projects.map((project, index) => <article className={`project-card project-${index + 1}`} key={project.number}>
      <div className="project-visual"><div className="visual-window"><div className="window-bar"><i/><i/><i/><span>{project.name.toLowerCase().replaceAll(" ", "-")}.app</span></div><div className="window-content"><div className="mock-sidebar"/><div className="mock-main"><div className="mock-title"/><div className="mock-stats"><i/><i/><i/></div><div className="mock-chart"><span/><span/><span/><span/><span/><span/><span/></div></div></div></div><span className="visual-number">{project.number}</span></div>
      <div className="project-info"><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub <Icon name="arrow" size={15}/></a>}{project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <Icon name="arrow" size={15}/></a>}</div></div>
    </article>)}</div>
  </section>;
}

function Contact() {
  return <section className="section-wrap contact-section section-block" id="contact">
    <div className="contact-panel"><div className="contact-orb"/><p className="eyebrow"><span className="status-dot"/> HAVE A PROJECT IN MIND?</p><h2>Let's make<br/><span className="gradient-text">something great.</span></h2><p className="contact-copy">Have an idea, an opportunity, or just want to say hello? My inbox is always open.</p>{profile.email ? <><a className="button button-primary contact-button" href={`mailto:${profile.email}`}>Say hello <Icon name="arrow" size={17}/></a><div className="contact-email"><Icon name="mail" size={16}/><a href={`mailto:${profile.email}`}>{profile.email}</a></div></> : <a className="button button-primary contact-button" href={profile.github} target="_blank" rel="noreferrer">Connect on GitHub <Icon name="arrow" size={17}/></a>}</div>
    <div className="contact-bottom"><span>LET'S CONNECT</span><SocialLinks/><span>{profile.location}</span></div>
  </section>;
}

function Footer() {
  return <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">J.</span><span>PORTFOLIO<span className="brand-dot">/</span></span></a><span>© {new Date().getFullYear()} {profile.name}. Built with intention.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>;
}

export default function App() {
  return <><div className="site-noise"/><Navbar/><main><Hero/><div className="section-divider"/><About/><div className="section-divider"/><Skills/><div className="section-divider"/><Projects/><Contact/></main><Footer/></>;
}

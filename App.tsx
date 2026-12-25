import React, { useEffect, useState } from 'react';
import { profile } from './profile.js';
import SlimeAssistant from './SlimeAssistant';
import TechBadges from './TechBadges';
import ProjectVisual from './ProjectVisual';
import profilePhoto from './Image.jpg';
import resumeUrl from './D D S S Mahith.pdf?url';
import indicoLogo from './assets/companies/indicolabs.jpeg';
import aicooLogo from './assets/companies/aicoo.jpeg';
import wiseMangoLogo from './assets/companies/wisemango.jpeg';
import wonderkidsLogo from './assets/companies/wonderkids.jpeg';
import luxuryInTasteLogo from './assets/companies/lit.jpeg';
import nullClassLogo from './assets/companies/nullclass.jpeg';
import './style.css';

type IconName = 'github' | 'linkedin' | 'mail' | 'download' | 'send' | 'briefcase' | 'layers' | 'code' | 'graduation' | 'arrow' | 'message' | 'check';
const iconPaths: Record<IconName, React.ReactNode> = {
  github: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.3c0-1 .1-1.5-.5-2.1 3.1-.3 6.3-1.5 6.3-7A5.5 5.5 0 0 0 19.3 5c.2-.7.6-2.1-.2-3.6 0 0-1.2-.4-4 1.5a13.6 13.6 0 0 0-7.2 0C5.1 1 3.9 1.4 3.9 1.4 3.1 2.9 3.5 4.3 3.7 5A5.5 5.5 0 0 0 2.2 9c0 5.5 3.2 6.7 6.3 7-.5.5-.6 1.1-.6 2.1V22" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7m0-10v.2M12 17v-7m0 3c0-4 5-4 5 0v4"/></>,
  mail: <><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/></>,
  briefcase: <><rect x="2.5" y="7" width="19" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-10 0v2h2v-2"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></>,
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
  graduation: <><path d="m2 9 10-5 10 5-10 5L2 9Zm4 3v5c4 4 8 4 12 0v-5m4-3v8"/></>,
  arrow: <><path d="M6 18 18 6M8 6h10v10"/></>,
  message: <><path d="M21 11a9 9 0 0 1-9 9H4l1.5-4A9 9 0 1 1 21 11Z"/></>,
  check: <path d="m5 12 4 4L19 6"/>
};
function Icon({name, size = 18}: {name: IconName; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

const roles = ['AI & ML Engineer', 'Computer Vision Engineer', 'Full-Stack Developer'];
function RotatingRole() {
  const [role, setRole] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setRole(n => (n + 1) % roles.length), 3800);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="role" key={role}>{roles[role]}<span className="caret" aria-hidden="true"/></span>;
}

const sections: {id: string; label: string; icon: IconName}[] = [
  {id:'experience', label:'Experience', icon:'briefcase'},
  {id:'projects', label:'Projects', icon:'layers'},
  {id:'skills', label:'Skills', icon:'code'},
  {id:'education', label:'Education', icon:'graduation'}
];

function ProfileCard() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      let current = '';
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top < 180) current = section.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <aside className="sidebar">
    <div className="profile-card">
      <div className="portrait-frame">
        <img className="portrait" src={profilePhoto} alt="D D S S Mahith outdoors" width="3072" height="3851"/>
      </div>
      <div className="availability"><span/> Open to opportunities</div>
      <h2>D D S S Mahith</h2>
      <div className="socials">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="github"/></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin"/></a>
        <a href={'mailto:'+profile.email} aria-label="Email" title="Email"><Icon name="mail"/></a>
      </div>
      <div className="profile-actions">
        <a className="button secondary" href={resumeUrl} download="D D S S Mahith.pdf"><Icon name="download" size={16}/> Download CV</a>
        <a className="button green" href={'mailto:'+profile.email}><Icon name="send" size={16}/> Contact</a>
      </div>
    </div>
    <nav className="side-nav" aria-label="Portfolio sections">
      <span className="nav-label">On this page</span>
      {sections.map(s => <a key={s.id} href={'#'+s.id} className={active===s.id?'active':''}><Icon name={s.icon} size={17}/>{s.label}<span className="nav-arrow">↗</span></a>)}
    </nav>
  </aside>;
}

function SectionTitle({icon, children}: {icon: IconName; children: React.ReactNode}) {
  return <div className="section-title"><Icon name={icon} size={23}/><h2>{children}</h2></div>;
}

const companyLogos: Record<string, string> = {
  'Indico Labs': indicoLogo,
  'AICOO': aicooLogo,
  'Wise Mango Inc': wiseMangoLogo,
  'Wonderkids': wonderkidsLogo,
  'LuxuryinTaste': luxuryInTasteLogo,
  'NullClass': nullClassLogo,
};
function Experience() {
  return <section id="experience" className="content-section">
    <SectionTitle icon="briefcase">Experience</SectionTitle>
    <div className="card-list">
      {profile.experience.map(job => <article className="experience-card" key={job.company}>
        <div className="job-top">
          <div className="job-identity"><span className={'company-mark'+(job.company==='Wise Mango Inc'?' company-mark--wise':job.company==='LuxuryinTaste'?' company-mark--lit':'')}>{companyLogos[job.company]
            ? <img src={companyLogos[job.company]} alt="" />
            : <span>{job.company.slice(0, 2)}</span>}</span>
            <div><h3>{job.role}</h3><p className="company">{job.company}</p></div>
          </div>
          <span className="date">{job.date}</span>
        </div>
        <ul className="job-highlights">{job.highlights.map(point=><li key={point}>{point}</li>)}</ul>
        <TechBadges items={job.tools.split(' · ')}/>
      </article>)}
    </div>
  </section>;
}

function Projects() {
  const [selected, setSelected] = useState(0);
  const [details, setDetails] = useState(false);
  const project = profile.projects[selected];
  const links: Record<string, {source: string; demo: string}> = {
    VeriSight: {source:'https://github.com/DDSSMahith/VeriSight', demo:'https://verisight-dfd.vercel.app'},
    LexAssist: {source:'https://github.com/DDSSMahith/LexAssist', demo:'https://lexassist-demo.vercel.app'},
  };
  const projectLinks = links[project.name];
  return <section id="projects" className="content-section project-explorer">
    <SectionTitle icon="layers">Selected work</SectionTitle>
    <div className="project-select" aria-label="Choose a project">
      {profile.projects.map((p,i)=><button key={p.name} onClick={()=>{setSelected(i);setDetails(false);}} aria-pressed={selected===i}>
        <span>0{i+1}</span>{p.name}<Icon name="arrow" size={15}/>
      </button>)}
    </div>
    <article className="featured-project">
      <ProjectVisual key={project.name} art={project.art as 'vision'|'legal'|'carbon'}/>
      <div className="project-copy">
        <div className="project-kicker"><span/>{project.category} / {project.date}</div>
        <h3>{project.name}</h3><p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.detail}</p>
        <TechBadges items={project.tools}/>
        <p className="project-result"><Icon name="check" size={16}/>{project.result}</p>
        <div className="project-actions">
          {projectLinks && <><a href={projectLinks.demo} target="_blank" rel="noreferrer">Live demo <Icon name="arrow" size={15}/></a>
            <a href={projectLinks.source} target="_blank" rel="noreferrer"><Icon name="github" size={16}/> Source</a></>}
          <button onClick={()=>setDetails(!details)} aria-expanded={details} aria-controls="project-notes">{details?'Less detail':'Case notes'} <span>{details?'−':'⌄'}</span></button>
        </div>
      </div>
      <div className="project-notes" id="project-notes" hidden={!details}>
        <ul>{project.highlights.map(h=><li key={h}>{h}</li>)}</ul>
      </div>
    </article>
  </section>;
}

export default function App() {
  return <div className="layout" id="top">
    <ProfileCard/>
    <main>
      <section className="intro" aria-label="Introduction">
        <h1>I’m D D S S Mahith,<br/><RotatingRole/><br/>Based in India.</h1>
        <p className="intro-copy">{profile.summary}</p>
        <div className="stats">
          <div><strong>{profile.experience.length}</strong><span>Internships</span></div>
          <div><strong>{profile.projects.length}</strong><span>Selected projects</span></div>
          <div><strong>40k+</strong><span>Potential clients</span></div>
          <div><strong>{profile.cgpa}</strong><span>CGPA / 10</span></div>
        </div>
      </section>
      <Experience/>
      <Projects/>
      <section id="skills" className="content-section">
        <SectionTitle icon="code">Technical skills</SectionTitle>
        <div className="skill-grid">{profile.skills.map(s=><article className="skill-card" key={s.name}><h3>{s.name}</h3><TechBadges items={s.items.split(', ')}/></article>)}</div>
      </section>
      <section id="education" className="content-section">
        <SectionTitle icon="graduation">Education & recognition</SectionTitle>
        <article className="experience-card"><div className="job-top"><div><h3>Woxsen University</h3><p className="company">B.Tech Computer Science · AI & ML</p></div><span className="date">2023 – 2027</span></div><p className="job-detail">CGPA {profile.cgpa}/10 · India</p></article>
        <article className="experience-card recognition"><h3>Leadership & achievements</h3>{profile.achievements.map(a=><p key={a}>{a}</p>)}</article>
        <article className="experience-card recognition"><h3>Certifications</h3>{profile.certifications.map(a=><p key={a}>{a}</p>)}</article>
        <article className="experience-card recognition"><h3>Languages</h3><div className="tools">{profile.languages.map(a=><span key={a}>{a}</span>)}</div></article>
      </section>
      <footer className="footer"><h2>Get in touch</h2><a className="email-link" href={'mailto:'+profile.email}>{profile.email} <Icon name="arrow" size={16}/></a></footer>
    </main>
    <SlimeAssistant/>
  </div>;
}

import React, { useEffect, useState } from 'react';
import { profile } from './profile.js';
import SlimeAssistant from './SlimeAssistant';
import TechBadges from './TechBadges';
import PortfolioIcon from './PortfolioIcons';
import ProjectVisual from './ProjectVisual';
import profilePhoto from './Image.jpg';
import brandMark from './favicon.svg';
import resumeUrl from './D D S S Mahith.pdf?url';
import indicoLogo from './assets/companies/indicolabs.jpeg';
import aicooLogo from './assets/companies/aicoo.jpeg';
import wiseMangoLogo from './assets/companies/wisemango.jpeg';
import wonderkidsLogo from './assets/companies/wonderkids.jpeg';
import luxuryInTasteLogo from './assets/companies/lit.jpeg';
import nullClassLogo from './assets/companies/nullclass.jpeg';
import './style.css';

const companyLogos: Record<string, string> = {
  'Indico Labs': indicoLogo, AICOO: aicooLogo, 'Wise Mango Inc': wiseMangoLogo,
  Wonderkids: wonderkidsLogo, LuxuryinTaste: luxuryInTasteLogo, NullClass: nullClassLogo,
};
const projectLinks: Record<string, { source: string; demo: string }> = {
  VeriSight: {source:'https://github.com/DDSSMahith/VeriSight', demo:'https://verisight-dfd.vercel.app'},
  LexAssist: {source:'https://github.com/DDSSMahith/LexAssist', demo:'https://lexassist-demo.vercel.app'},
};
const navigation = [
  {id:'projects', label:'Work'}, {id:'experience', label:'Experience'},
  {id:'skills', label:'Toolkit'}, {id:'about', label:'About'},
];

function Header() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const update = () => {
      let current = '';
      for (const item of navigation) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top < 150) current = item.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', update, {passive:true});
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className="site-header">
    <div className="header-inner shell">
      <a className="wordmark" href="#top" aria-label="Mahith, back to top">
        <img src={brandMark} alt=""/><span>Mahith<span className="wordmark-dot">.</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map(item=><a href={'#'+item.id} key={item.id} className={active===item.id?'current':''} aria-current={active===item.id?'location':undefined}>{item.label}</a>)}
      </nav>
      <a className="header-contact" href={'mailto:'+profile.email}><PortfolioIcon name="mail" size={16}/> <span>Let’s talk</span></a>
    </div>
  </header>;
}

function PortraitStudy() {
  return <div className="portrait-study" aria-label="Portrait of D D S S Mahith">
    <div className="study-grid"/>
    <svg className="study-orbits" viewBox="0 0 420 340" fill="none" aria-hidden="true">
      <g stroke="#769b7d" strokeOpacity=".45">
        <ellipse cx="208" cy="172" rx="161" ry="132" transform="rotate(-19 208 172)"/>
        <ellipse cx="208" cy="172" rx="181" ry="145" transform="rotate(-19 208 172)"/>
        <ellipse cx="208" cy="172" rx="200" ry="159" transform="rotate(-19 208 172)"/>
        <path d="M22 170h376M208 15v310" strokeDasharray="3 5"/>
      </g>
      <g fill="#a4edb0"><rect x="52" y="120" width="5" height="5"/><rect x="362" y="219" width="5" height="5"/></g>
    </svg>
    <div className="study-label study-label-top"><span className="signal-dot"/> PROFILE STUDY</div>
    <div className="portrait-mount"><img src={profilePhoto} alt="D D S S Mahith outdoors" width="3072" height="3851"/></div>
    <div className="study-label study-label-bottom"><span>FIG. 01</span><span>MAHITH / INDIA</span></div>
    <span className="study-cross cross-one">+</span><span className="study-cross cross-two">+</span>
  </div>;
}

function Hero() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <div className="eyebrow"><span className="eyebrow-line"/> D D S S Mahith <span className="eyebrow-divider">/</span> Engineering portfolio</div>
      <h1 id="hero-title">I build systems that <em>see, reason</em> &amp; automate.</h1>
      <p>AI &amp; ML engineer based in India, building computer vision systems, full-stack applications and workflow automation.</p>
      <div className="hero-actions">
        <a className="primary-action" href="#projects">Explore my work <PortfolioIcon name="right" size={18}/></a>
        <a className="quiet-action" href={resumeUrl} download="D D S S Mahith.pdf"><PortfolioIcon name="download" size={17}/> Download CV</a>
      </div>
    </div>
    <PortraitStudy/>
    <div className="hero-meta">
      <span><PortfolioIcon name="pin" size={16}/> India</span>
      <span><i className="signal-dot"/> Open to opportunities</span>
      <div className="hero-socials">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><PortfolioIcon name="github" size={18}/></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><PortfolioIcon name="linkedin" size={18}/></a>
      </div>
    </div>
  </section>;
}

function SectionHeading({number, title, description}: {number: string; title: string; description: string}) {
  return <div className="section-heading">
    <div><div className="section-index"><span>{number}</span> / PORTFOLIO INDEX</div><h2>{title}</h2></div>
    <p>{description}</p>
  </div>;
}

function Projects({selected, onSelect}: {selected: number; onSelect: (i: number)=>void}) {
  const [details, setDetails] = useState(false);
  const project = profile.projects[selected];
  const links = projectLinks[project.name];
  const select = (i: number) => { onSelect(i); setDetails(false); };
  return <section id="projects" className="portfolio-section shell">
    <SectionHeading number="01" title="Selected work" description="Explore the systems behind the projects."/>
    <div className="project-select" aria-label="Choose a project">
      {profile.projects.map((p,i)=><button key={p.name} onClick={()=>select(i)} aria-pressed={selected===i}>
        <span className="select-number">0{i+1}</span>{p.name}<PortfolioIcon name="arrow" size={15}/>
      </button>)}
    </div>
    <article className="featured-project" key={project.name}>
      <ProjectVisual key={project.name} art={project.art as 'vision'|'legal'|'carbon'}/>
      <div className="project-copy">
        <div className="project-kicker"><span className="signal-dot"/>{project.category} <span> / </span> {project.date}</div>
        <h3>{project.name}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.detail}</p>
        <TechBadges items={project.tools}/>
        <div className="project-result"><PortfolioIcon name="check" size={16}/>{project.result}</div>
        <div className="project-actions">
          {links && <><a href={links.demo} target="_blank" rel="noreferrer">Live demo <PortfolioIcon name="arrow" size={15}/></a>
            <a href={links.source} target="_blank" rel="noreferrer"><PortfolioIcon name="github" size={16}/> Source</a></>}
          <button onClick={()=>setDetails(!details)} aria-expanded={details} aria-controls="project-details">{details?'Less detail':'Case notes'} <PortfolioIcon name="down" size={15}/></button>
        </div>
      </div>
      <div id="project-details" className="project-details" hidden={!details}><h4>Engineering notes</h4><ul>{project.highlights.map(h=><li key={h}>{h}</li>)}</ul></div>
    </article>
  </section>;
}

function Experience({selected, onSelect}: {selected: number; onSelect: (i: number)=>void}) {
  return <section id="experience" className="portfolio-section shell">
    <SectionHeading number="02" title="Experience" description="A closer look at the teams and problems I’ve worked with."/>
    <div className="timeline">
      {profile.experience.map((job,i)=><article className={'timeline-item'+(selected===i?' is-open':'')} key={job.company}>
        <button className="timeline-trigger" onClick={()=>onSelect(selected===i?-1:i)} aria-expanded={selected===i} aria-controls={'job-'+i}>
          <span className={'company-mark'+(job.company==='Wise Mango Inc'?' company-mark--wise':job.company==='LuxuryinTaste'?' company-mark--lit':'')}>
            {companyLogos[job.company]?<img src={companyLogos[job.company]} alt=""/>:job.company.slice(0,2)}
          </span>
          <span className="timeline-name"><strong>{job.company}</strong><span>{job.role}</span></span>
          <span className="timeline-date">{job.date}</span><PortfolioIcon name="down" size={18}/>
        </button>
        <div className="timeline-content" id={'job-'+i} hidden={selected!==i}>
          <ul>{job.highlights.map(h=><li key={h}>{h}</li>)}</ul>
          <TechBadges items={job.tools.split(' · ')}/>
        </div>
      </article>)}
    </div>
  </section>;
}

function Toolkit({openProject, openJob}: {openProject: (i:number)=>void; openJob: (i:number)=>void}) {
  const [group, setGroup] = useState(4);
  const [selected, setSelected] = useState('React');
  const projects = profile.projects.map((p,i)=>({p,i})).filter(({p})=>p.tools.some(t=>t.toLowerCase()===selected.toLowerCase()));
  const jobs = profile.experience.map((p,i)=>({p,i})).filter(({p})=>p.tools.split(' · ').some(t=>t.toLowerCase()===selected.toLowerCase()));
  return <section id="skills" className="portfolio-section shell">
    <SectionHeading number="03" title="Technical toolkit" description="Select a technology to see where it appears in my work."/>
    <div className="toolkit-panel">
      <div className="toolkit-groups" aria-label="Technology categories">
        {profile.skills.map((s,i)=><button key={s.name} onClick={()=>{setGroup(i);setSelected(s.items.split(', ')[0]);}} aria-pressed={group===i}>{s.name}</button>)}
      </div>
      <div className="toolkit-body">
        <div><div className="small-label">{profile.skills[group].name}</div>
          <TechBadges items={profile.skills[group].items.split(', ')} onSelect={setSelected} selected={selected}/></div>
        <div className="toolkit-related"><div className="small-label">Used in / {selected}</div>
          {projects.map(({p,i})=><button key={p.name} onClick={()=>openProject(i)}><span>{p.name}<small>Project</small></span><PortfolioIcon name="arrow" size={16}/></button>)}
          {jobs.map(({p,i})=><button key={p.company} onClick={()=>openJob(i)}><span>{p.company}<small>Experience</small></span><PortfolioIcon name="arrow" size={16}/></button>)}
          {!projects.length && !jobs.length && <p>Part of my toolkit. No specific project or role is tagged with this skill yet.</p>}
        </div>
      </div>
    </div>
  </section>;
}

type Repo = {name: string; html_url: string; description: string|null; language: string|null; updated_at: string};
function GitHubActivity() {
  const [repos, setRepos] = useState<Repo[]|null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/DDSSMahith/repos?sort=updated&per_page=3', {signal:controller.signal})
      .then(r=>{if(!r.ok) throw new Error('GitHub unavailable'); return r.json();})
      .then(data=>{if(Array.isArray(data)) setRepos(data);})
      .catch(()=>{if (!controller.signal.aborted) setFailed(true);});
    return ()=>controller.abort();
  }, []);
  return <div className="github-activity">
    <div className="activity-heading"><PortfolioIcon name="github" size={19}/><h3>From GitHub</h3></div>
    {failed && <p className="activity-message">Recent repositories are temporarily unavailable.</p>}
    {!failed && repos===null && <p className="activity-message">Loading recent repositories…</p>}
    {repos?.length===0 && <p className="activity-message">No public repositories found.</p>}
    {repos?.map(r=><a className="repo-row" href={r.html_url} key={r.name} target="_blank" rel="noreferrer">
      <span><strong>{r.name}</strong><small>{r.language || 'Repository'} · Updated {new Date(r.updated_at).toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'})}</small></span>
      <PortfolioIcon name="arrow" size={15}/>
    </a>)}
    <a className="github-profile-link" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub profile <PortfolioIcon name="arrow" size={15}/></a>
  </div>;
}

function About() {
  return <section id="about" className="portfolio-section shell">
    <SectionHeading number="04" title="Beyond the work" description="Education, recognition and the latest from my GitHub."/>
    <div className="about-grid">
      <div className="about-card"><div className="small-label">Education</div><h3>Woxsen University</h3>
        <p>B.Tech Computer Science · AI &amp; ML</p><span className="about-meta">2023 – 2027 · CGPA {profile.cgpa}/10</span>
        <details><summary>Leadership &amp; achievements</summary><ul>{profile.achievements.map(a=><li key={a}>{a}</li>)}</ul></details>
        <details><summary>Certifications</summary><ul>{profile.certifications.map(a=><li key={a}>{a}</li>)}</ul></details>
        <details><summary>Languages</summary><p>{profile.languages.join(' · ')}</p></details>
      </div>
      <GitHubActivity/>
    </div>
  </section>;
}

export default function App() {
  const [project, setProject] = useState(0);
  const [job, setJob] = useState(0);
  const goTo = (id: string) => {
    if (window.location.hash !== '#'+id) window.history.pushState(null, '', '#'+id);
    document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  };
  return <div id="top">
    <Header/>
    <main>
      <Hero/>
      <Projects selected={project} onSelect={setProject}/>
      <Experience selected={job} onSelect={setJob}/>
      <Toolkit openProject={i=>{setProject(i);goTo('projects');}} openJob={i=>{setJob(i);goTo('experience');}}/>
      <About/>
      <footer className="site-footer shell"><div><div className="small-label">Have a project in mind?</div><h2>Let’s make it work.</h2></div>
        <a className="primary-action" href={'mailto:'+profile.email}>Get in touch <PortfolioIcon name="arrow" size={17}/></a>
      </footer>
    </main>
    <SlimeAssistant featuredProject={profile.projects[project].name}/>
  </div>;
}

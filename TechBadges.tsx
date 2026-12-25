import React from 'react';
import {
  siLangchain, siOpenrouter, siGoogle, siGooglegemini, siScikitlearn, siNumpy,
  siPandas, siScipy, siTensorflow, siKeras, siPytorch, siPlotly, siSpacy,
  siStreamlit, siOpencv, siMediapipe, siUltralytics, siPython, siJavascript,
  siTypescript, siHtml5, siReact, siNextdotjs, siVuedotjs, siExpo, siVite,
  siTailwindcss, siReactrouter, siNodedotjs, siExpress, siFastapi, siDjango,
  siPostgresql, siNeon, siMysql, siMongodb, siSupabase, siDrizzle, siDocker,
  siVercel, siRailway, siN8n, siMake, siGit, siGithub, siUnity
} from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';

const brands: Record<string, SimpleIcon> = {
  'LangChain': siLangchain, 'OpenRouter': siOpenrouter, 'Google GenAI': siGoogle,
  'Gemini': siGooglegemini, 'Scikit-learn': siScikitlearn, 'NumPy': siNumpy,
  'Pandas': siPandas, 'SciPy': siScipy, 'TensorFlow': siTensorflow, 'Keras': siKeras,
  'PyTorch': siPytorch, 'Plotly': siPlotly, 'spaCy': siSpacy, 'Streamlit': siStreamlit,
  'OpenCV': siOpencv, 'MediaPipe': siMediapipe, 'Ultralytics YOLO': siUltralytics,
  'Python': siPython, 'JavaScript': siJavascript, 'TypeScript': siTypescript,
  'HTML5': siHtml5, 'HTML': siHtml5, 'React': siReact, 'React Native': siReact, 'Next.js': siNextdotjs,
  'Vue': siVuedotjs, 'Expo': siExpo, 'Vite': siVite, 'Tailwind CSS': siTailwindcss,
  'React Router': siReactrouter, 'Node.js': siNodedotjs, 'Express': siExpress,
  'FastAPI': siFastapi, 'Django REST': siDjango, 'PostgreSQL': siPostgresql,
  'Neon': siNeon, 'MySQL': siMysql, 'MongoDB': siMongodb, 'Supabase': siSupabase,
  'Drizzle ORM': siDrizzle, 'Docker': siDocker, 'Vercel': siVercel,
  'Railway': siRailway, 'n8n': siN8n, 'Make': siMake, 'Git': siGit,
  'GitHub': siGithub, 'Unity': siUnity,
};

const localMarks: Record<string, string> = {
  'Java': 'java-original.svg', 'C#': 'csharp-original.svg', 'CSS3': 'css3-original.svg',
  'AWS': 'aws.svg', 'Heroku': 'heroku-original.svg',
};

// Keep dark brand marks legible on the portfolio's dark background.
const colors: Record<string, string> = {
  'Next.js': '#e8ece8', 'Express': '#d2d7d2', 'GitHub': '#e8ece8', 'Unity': '#e8ece8',
  'Expo': '#c8c5ff', 'Neon': '#38e8a7', 'React Native': '#61dafb',
  'Pandas': '#a99cf4', 'NumPy': '#8ebdce', 'Django REST': '#78c59b',
  'MySQL': '#83b8d9', 'Ultralytics YOLO': '#8a9bff',
  'Vercel': '#e8ece8', 'Railway': '#c3b7fa', 'Drizzle ORM': '#c5f74f',
};

const concepts: Record<string, string> = {
  'LLM APIs': 'spark', 'RAG': 'database', 'AI automation': 'flow', 'Model evaluation': 'chart',
  'Neural networks': 'network', 'CNNs': 'network', 'Time series': 'chart',
  'Predictive modeling': 'chart', 'Model optimization': 'chart', 'Data visualization': 'chart',
  'Facial recognition': 'scan', 'Image classification': 'scan', 'Deepfake analysis': 'scan',
  'Media analysis': 'scan', 'SQL': 'database', 'REST APIs': 'code', 'APIs': 'code',
  'Backend APIs': 'code', 'Databases': 'database', 'Full stack': 'code', 'AI': 'spark',
  'Computer vision': 'scan', 'Game design': 'code', 'Apify': 'flow',
  'Matplotlib': 'chart', 'CNN': 'network', 'CSS': 'code',
};

const paths: Record<string, React.ReactNode> = {
  spark: <><path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2Z"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 4 16 4 16 0V5M4 12v7c0 4 16 4 16 0v-7"/></>,
  chart: <><path d="M3 20h18M5 16l5-6 4 3 6-9"/><path d="M16 4h4v4"/></>,
  scan: <><path d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5"/><circle cx="12" cy="12" r="3"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6"/>,
  flow: <><rect x="2" y="3" width="7" height="6" rx="2"/><rect x="15" y="15" width="7" height="6" rx="2"/><path d="M9 6h5a4 4 0 0 1 4 4v5"/></>,
  network: <><circle cx="5" cy="12" r="2"/><circle cx="17" cy="5" r="2"/><circle cx="19" cy="18" r="2"/><path d="m7 11 8-5m-8 7 10 4m1-10 1 9"/></>,
};

function TechBadge({ name, onSelect, selected }: { name: string; onSelect?: (name: string) => void; selected?: boolean }) {
  const brand = brands[name];
  const local = localMarks[name];
  const concept = concepts[name] || 'code';
  const color = colors[name] || (brand ? `#${brand.hex}` : '#92c7a5');
  const style = { '--tech-color': color } as React.CSSProperties;
  const content = <>
    {local ? <img className="tech-mark" src={`${import.meta.env.BASE_URL}tech/${local}`} alt="" />
      : brand ? <svg className="tech-mark brand-mark" viewBox="0 0 24 24" aria-hidden="true"><path d={brand.path}/></svg>
      : <svg className="tech-mark concept-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[concept]}</svg>}
    <span>{name}</span>
  </>;
  return onSelect
    ? <button type="button" className="tech-badge" style={style} aria-pressed={selected} onClick={()=>onSelect(name)}>{content}</button>
    : <span className="tech-badge" style={style}>{content}</span>;
}

export default function TechBadges({ items, onSelect, selected }: { items: string[]; onSelect?: (name: string) => void; selected?: string }) {
  return <div className="tools tech-badges">{items.map(name => <TechBadge key={name} name={name} onSelect={onSelect} selected={selected===name}/>)}</div>;
}

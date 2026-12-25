import React, { useState } from 'react';
import visionOverview from './assets/verisight-preview.jpg';
import visionMethod from './assets/verisight-method.jpg';
import visionResponsibility from './assets/verisight-responsibility.jpg';
import lexOverview from './assets/lexassist-preview.jpg';
import lexResearch from './assets/lexassist-research.jpg';
import lexAnalytics from './assets/lexassist-analytics.jpg';

type Art = 'vision' | 'legal' | 'carbon';
const modes: Record<Art, string[]> = {
  vision: ['Overview', 'Method', 'What to know'],
  legal: ['Overview', 'Research', 'Analytics'],
  carbon: ['Identify', 'Impact', 'Alternatives'],
};
const captures: Record<'vision'|'legal', string[]> = {
  vision: [visionOverview, visionMethod, visionResponsibility],
  legal: [lexOverview, lexResearch, lexAnalytics],
};

function CarbonPreview({ mode }: { mode: number }) {
  return <div className="carbon-preview">
    <svg viewBox="0 0 180 210" role="img" aria-label="Illustrated reusable bottle">
      <defs><linearGradient id="bottle" x2="1" y2=".4"><stop stopColor="#538d77"/><stop offset=".45" stopColor="#a8d5ab"/><stop offset="1" stopColor="#527865"/></linearGradient></defs>
      <g fill="none" stroke="#a9d3aa" strokeOpacity=".35"><circle cx="90" cy="105" r="77"/><circle cx="90" cy="105" r="62"/><path d="M8 105h164M90 15v185" strokeDasharray="3 4"/></g>
      <ellipse cx="90" cy="192" rx="43" ry="7" fill="#14271f" opacity=".5"/>
      <path d="M73 29h34v18c0 10 17 18 17 37v88q0 13-13 13H69q-13 0-13-13V84c0-19 17-27 17-37z" fill="url(#bottle)" stroke="#b8d6ad" strokeWidth="1.5"/>
      <rect x="71" y="18" width="38" height="15" rx="4" fill="#334b3e"/>
      <path d="M76 22v8m6-8v8m6-8v8m6-8v8m6-8v8" stroke="#718977"/>
      <path d="M63 87h54v51H63z" fill="#dae1b9"/><path d="M81 116q0-16 19-19-1 18-19 19Zm0 0 12-11" stroke="#43664d" fill="#76966b" strokeWidth="2"/>
    </svg>
    <div className="carbon-readout"><small>OBJECT STUDY / 0{mode+1}</small><strong>{['Reusable bottle','Impact estimate','Alternatives'][mode]}</strong>
      <p>{['Identify an everyday object using image classification.','Combine the predicted object with environmental datasets.','Present lower-impact choices alongside the estimate.'][mode]}</p>
    </div>
  </div>;
}

export default function ProjectVisual({ art }: { art: Art }) {
  const [mode, setMode] = useState(0);
  return <div className={'visual-window visual-'+art}>
    <div className="visual-toolbar"><span className="window-dots"><i/><i/><i/></span><span>{art === 'vision' ? 'VERISIGHT / SITE VIEWS' : art === 'legal' ? 'LEXASSIST / WORKSPACE' : 'CARBON / OBJECT STUDY'}</span><span className="window-indicator">●</span></div>
    <div className="visual-canvas">
      {art === 'carbon' ? <CarbonPreview mode={mode}/> : <img className="site-capture" src={captures[art][mode]} alt={`${art === 'vision' ? 'VeriSight' : 'LexAssist'} website, ${modes[art][mode]} view`}/>}
    </div>
    <div className="visual-controls"><div className="visual-modes">{modes[art].map((label,i)=><button key={label} onClick={()=>setMode(i)} aria-pressed={mode===i}>{label}</button>)}</div><span className="concept-label">{art==='carbon'?'Concept preview':'Site capture'}</span></div>
  </div>;
}

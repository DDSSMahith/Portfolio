import React, { useEffect, useRef, useState } from 'react';
import './slime.css';

type Message = { role: 'user' | 'assistant'; text: string };

function Slime({working = false}: {working?: boolean}) {
  return <svg className={'slime-sprite'+(working?' is-working':'')} viewBox="0 0 36 28" shapeRendering="crispEdges" aria-hidden="true">
    <path className="slime-shadow" d="M6 25h24v1H6z M9 26h18v1H9z" fill="#142b1b"/>
    <g className="slime-body">
      <path fill="#16472b" d="M7 24H5v-1H3v-2H2v-5h1v-3h2v-3h3V8h4V6h4V5h7v1h4v2h3v3h2v3h2v4h1v4h-2v2H7z"/>
      <path fill="#70bc32" d="M7 22H5v-2H4v-4h1v-3h2v-2h3V9h3V7h9v1h4v2h3v3h2v3h1v5h-2v1H7z"/>
      <path fill="#559b29" d="M5 18h2v3h4v1h18v-2h3v2h-2v1H7v-1H5z"/>
      <path fill="#91d449" d="M8 12h2v-2h3V8h8v1h4v2h-4v-1h-6v1h-3v2h-2v2H8z"/>
      <path fill="#b0e66c" d="M14 8h6v1h-6z M10 11h2v1h-2z"/>
      <path fill="#5ba329" d="M26 11h2v2h2v4h-2v-3h-2z M7 17h2v2H7z M10 20h2v1h-2z"/>
      <g className="slime-gaze">
        <g className="slime-eyes" fill="#16472b">
          <path d="M12 14h2v4h-2z M23 14h2v4h-2z"/>
        </g>
        <path fill="#24552b" d="M16 19h5v1h-5z"/>
      </g>
    </g>
    <g className="slime-sparks" fill="#a5ec70">
      <path className="spark-one" d="M2 8h2v2H2z"/>
      <path className="spark-two" d="M31 5h2v2h-2z"/>
      <path className="spark-three" d="M26 2h1v1h-1z"/>
    </g>
  </svg>;
}

export default function SlimeAssistant({featuredProject = 'VeriSight'}: {featuredProject?: string}) {
  const prompts = ['Tell me about '+featuredProject, 'What did Mahith build at Indico Labs?', 'What are his strongest skills?'];
  const [open,setOpen] = useState(false);
  const [busy,setBusy] = useState(false);
  const [input,setInput] = useState('');
  const [messages,setMessages] = useState<Message[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown',onKey);
    return () => window.removeEventListener('keydown',onKey);
  },[open]);
  useEffect(() => {
    const el=messagesRef.current;
    if (el) el.scrollTop=el.scrollHeight;
  },[messages,busy,open]);

  function close() {
    setOpen(false);
    toggleRef.current?.focus();
  }
  async function send(question: string) {
    const text=question.trim();
    if (!text || busy) return;
    const next: Message[]=[...messages,{role:'user' as const,text}].slice(-39);
    setMessages(next); setInput(''); setBusy(true);
    try {
      const response=await fetch('/api/ask',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({messages:next}),
        signal:AbortSignal.timeout(45000)
      });
      if (!response.ok) throw new Error('Unavailable');
      const data=await response.json();
      if (typeof data.answer !== 'string') throw new Error('Invalid response');
      setMessages([...next,{role:'assistant',text:data.answer}]);
    } catch {
      setMessages([...next,{role:'assistant',text:'I couldn’t connect just now. Please try again or use the email link on the portfolio.'}]);
    } finally { setBusy(false); }
  }
  function lookAtPointer(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse') return;
    const rect=event.currentTarget.getBoundingClientRect();
    const x=Math.max(-1,Math.min(1,(event.clientX-(rect.left+rect.width/2))/(rect.width/2)));
    const y=Math.max(-1,Math.min(1,(event.clientY-(rect.top+rect.height/2))/(rect.height/2)));
    event.currentTarget.style.setProperty('--look-x',(x*1.3)+'px');
    event.currentTarget.style.setProperty('--look-y',(y*.8)+'px');
  }
  function resetLook(event: React.PointerEvent<HTMLButtonElement>) {
    event.currentTarget.style.setProperty('--look-x','0px');
    event.currentTarget.style.setProperty('--look-y','0px');
  }

  return <div className="slime-widget">
    {open && <section id="slime-chat-panel" className="slime-panel" role="dialog" aria-label="Portfolio assistant">
      <header className="slime-panel-head">
        <div className="slime-avatar"><Slime working={busy}/></div>
        <div><strong>Portfolio slime</strong><span className="slime-status"><i/>{busy?'Working on it':'Ready to chat'}</span></div>
        <button className="slime-close" onClick={close} aria-label="Close assistant">×</button>
      </header>
      <div className="slime-messages" ref={messagesRef} aria-live="polite">
        <p className="slime-bubble assistant-message">Ask me about Mahith’s experience, projects or skills.</p>
        {messages.length===0 && <div className="slime-prompts">{prompts.map(p=><button key={p} onClick={()=>void send(p)}>{p}</button>)}</div>}
        {messages.map((m,i)=><p key={i} className={'slime-bubble '+m.role+'-message'}>{m.text}</p>)}
        {busy && <div className="slime-thinking" role="status"><span/><span/><span/><em>Working</em></div>}
      </div>
      <form className="slime-form" onSubmit={e=>{e.preventDefault();void send(input)}}>
        <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} maxLength={1000} placeholder="Ask a question…" aria-label="Your question"/>
        <button type="submit" disabled={busy||!input.trim()} aria-label="Send question">↑</button>
      </form>
    </section>}
    <button ref={toggleRef} className={'slime-toggle'+(busy?' working':'')+(open?' opened':'')} onClick={()=>open?close():setOpen(true)}
      onPointerMove={lookAtPointer} onPointerLeave={resetLook} aria-label={open?'Close portfolio assistant':'Open portfolio assistant'}
      aria-expanded={open} aria-controls={open?'slime-chat-panel':undefined}>
      <span className="slime-tooltip">{open?'Close assistant':'Ask the portfolio slime'}</span>
      <Slime working={busy}/>
    </button>
  </div>;
}

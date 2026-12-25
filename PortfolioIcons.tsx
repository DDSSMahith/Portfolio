import React from 'react';

const paths: Record<string, React.ReactNode> = {
  arrow: <><path d="M6 18 18 6M8 6h10v10"/></>,
  right: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
  github: <path d="M9 19c-4 1-4-2-6-3m12 6v-4c0-1-.3-2-1-2 4-.5 7-2 7-7 0-2-.6-3-2-5 .3-1 .3-2-.2-3-2 0-3 1-4 2a15 15 0 0 0-7 0C6 2 5 1 3 1c-.5 1-.5 3 0 4C2 6 1 8 1 10c0 5 4 6 7 6-.7.7-1 2-1 3v3"/>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.2M12 17v-7m0 3c0-4 5-4 5 0v4"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></>,
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-3 6-5 2 3-6 5-2Z"/></>,
};

export default function PortfolioIcon({name, size = 18}: {name: string; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

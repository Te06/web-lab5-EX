import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { sampleClips, useEvidenceMcp } from './hooks/useEvidenceMcp.js';
import styles from './App.module.css';

export function App() {
  const status = useEvidenceMcp();

  return (
    <main className="mx-auto max-w-2xl px-6 py-10 text-slate-900">
      <h1 className="text-2xl font-semibold">WebMCP Tools</h1>
      <p role="status" className={styles.status}>
        <ShieldCheck size={20} aria-hidden="true" />
        {status}
      </p>
      <h2 className="mt-8 text-lg font-semibold">Fictional sample clips</h2>
      <ul className="mt-2 divide-y divide-slate-200">
        {sampleClips.map((clip) => (
          <li key={clip.id} className="py-2">{clip.title} · {clip.player}</li>
        ))}
      </ul>
      <a className="mt-6 inline-block underline" href="./llms.txt">Tool documentation</a>
    </main>
  );
}

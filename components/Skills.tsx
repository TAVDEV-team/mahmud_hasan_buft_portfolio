"use client";
import { useState } from "react";
import { skills } from "./data";
export default function Skills() {
  const [tab, setTab] = useState(Object.keys(skills)[0]);
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 border-b border-white/10 pb-4">
        <div className="mb-4 grid grid-cols-2 gap-2 text-xs sm:flex sm:justify-end">
          {Object.keys(skills).map((k) => (
            <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`w-full border px-3 py-2 text-center transition-colors sm:w-auto sm:px-4 ${tab === k ? "border-accent bg-accent text-white" : "border-white/10 bg-surface hover:border-accent hover:text-accent"}`}>{k}</button>
          ))}
        </div>
        <h2 className="font-serif text-4xl">What I Bring to a Team</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills[tab].map(([t, d], i) => (
          <div key={t} className={`border border-white/10 bg-surface p-4 ${i === 6 ? "lg:col-span-2" : ""}`}>
            <h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

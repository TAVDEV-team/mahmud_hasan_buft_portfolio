"use client";
import { useState } from "react";
import { skills } from "./data";
export default function Skills() {
  const [tab, setTab] = useState(Object.keys(skills)[0]);
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <h2 className="font-serif text-4xl">What I Bring to a Team</h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {Object.keys(skills).map((k) => (
            <button key={k} onClick={() => setTab(k)} aria-pressed={tab === k} className={`border px-4 py-2 transition-colors ${tab === k ? "border-accent bg-accent text-white" : "border-white/10 bg-surface hover:border-accent hover:text-accent"}`}>{k}</button>
          ))}
        </div>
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

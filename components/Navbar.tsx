"use client";
import { useState } from "react";
import { links } from "./data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const items = links.map((l) => (
    <a
      key={l}
      href={
        l === "Works"
          ? "/works"
          : `/#${l === "Skills" ? "capabilities" : l.toLowerCase()}`
      }
      onClick={() => setOpen(false)}
      className="transition-colors hover:text-accent"
    >
      {l}
    </a>
  ));
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 text-sm">
        <a href="/" className="font-semibold">Mahmud Hasan</a>
        <div className="hidden gap-6 md:flex">{items}</div>
        <a href="/#contact" className="hidden bg-accent px-4 py-2 text-white transition-colors hover:bg-accent-dark md:block">Get in Touch</a>
        <button className="border border-white/20 px-3 py-1 md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      </nav>
      {open && <div className="flex flex-col gap-3 px-6 pb-4 text-sm md:hidden">{items}</div>}
    </header>
  );
}

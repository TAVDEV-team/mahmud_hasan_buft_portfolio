import Image from "next/image";

type PhotoProps = { src: string; alt: string; className?: string; position?: string; priority?: boolean };
type HeadingProps = { eyebrow: string; title: string };

export const wrap = "mx-auto max-w-6xl px-6 py-16";
export const card = "border border-white/10 bg-surface p-4";
export const small = "text-sm text-muted";
export const Photo = ({ src, alt, className = "", position = "object-center", priority = false }: PhotoProps) => (
  <div className={`relative overflow-hidden ${className}`}><Image src={src} alt={alt} fill priority={priority} quality={90} sizes="(max-width: 768px) 100vw, 600px" className={`object-cover ${position}`} /></div>
);
export const Heading = ({ eyebrow, title }: HeadingProps) => (
  <div className="mb-8 border-b border-white/10 pb-4"><p className="text-xs uppercase tracking-widest text-accent">{eyebrow}</p><h2 className="font-serif text-4xl">{title}</h2></div>
);

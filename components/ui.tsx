import Image from "next/image";

type PhotoProps = { name: string; alt: string; className?: string; position?: string };
type HeadingProps = { eyebrow: string; title: string };

export const wrap = "mx-auto max-w-6xl px-6 py-16";
export const card = "border border-neutral-200 bg-white p-4";
export const small = "text-sm text-neutral-600";
export const Photo = ({ name, alt, className = "", position = "object-center" }: PhotoProps) => (
  <div className={`relative ${className}`}><Image src={`/img/${name}.jpg`} alt={alt} fill quality={90} sizes="(max-width: 768px) 100vw, 600px" className={`object-cover ${position}`} /></div>
);
export const Heading = ({ eyebrow, title }: HeadingProps) => (
  <div className="mb-8 border-b pb-4"><p className="text-xs uppercase tracking-widest text-neutral-500">{eyebrow}</p><h2 className="font-serif text-4xl">{title}</h2></div>
);

import { wrap, card, small, Photo, Heading } from "./ui";
import { awards, roles } from "./data";

export default function Leadership() {
  return (
    <section id="leadership" className="bg-mist">
          <div className={wrap}>
            <Heading eyebrow="Recognition & campus impact" title="Leadership in Action" />
            <div className="grid gap-4 md:grid-cols-3">
              {awards.map(([i, r, t, d]) => (
                <article key={t} className="border bg-white"><Photo name={i} alt={t} className="aspect-[3/2]" /><div className="p-4"><p className="text-xs uppercase text-neutral-500">{r}</p><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p></div></article>
              ))}
              {roles.map(([r, t, d]) => (
                <article key={t} className={card}><p className="text-xs uppercase text-neutral-500">{r}</p><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p></article>
              ))}
            </div>
          </div>
        </section>
  );
}

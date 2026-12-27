import { wrap, card, small, Photo, Heading } from "./ui";
import { awards, roles } from "./data";

export default function Leadership() {
  return (
    <section id="leadership" className="bg-mist">
          <div className={wrap}>
            <Heading eyebrow="Recognition & campus impact" title="Leadership in Action" />
            <div className="grid gap-4 md:grid-cols-3">
              {awards.map(([src, r, t, d]) => (
                <article key={t} className="border border-white/10 bg-surface"><Photo src={src} alt={t} className="aspect-[3/2]" /><div className="p-4"><p className="text-xs uppercase text-muted">{r}</p><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p></div></article>
              ))}
              {roles.map(([r, t, d, src]) => (
                <article key={t} className={card}>
                  {Array.isArray(src) ? (
                    <div className="mb-4 grid grid-cols-2 gap-2">
                      {src.map((imageSrc, index) => (
                        <Photo
                          key={imageSrc}
                          src={imageSrc}
                          alt={`${t} - volunteer photo ${index + 1}`}
                          className="aspect-[3/4]"
                        />
                      ))}
                    </div>
                  ) : src ? (
                    <Photo src={src} alt={t} className="mb-4 aspect-[3/2]" />
                  ) : null}
                  <p className="text-xs uppercase text-muted">{r}</p><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
  );
}

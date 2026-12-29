import { wrap, card, small, Photo, Heading } from "./ui";
import { awards, leadershipExperiences, roles } from "./data";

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
                  {src ? (
                    <Photo
                      src={src}
                      alt={t}
                      className="mb-4 aspect-[3/2]"
                      position={
                        t === "Tools & Techniques for a Merchandiser 2024"
                          ? "object-[50%_20%]"
                          : "object-center"
                      }
                    />
                  ) : null}
                  <p className="text-xs uppercase text-muted">{r}</p><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p>
                </article>
              ))}
              {leadershipExperiences.map((experience) => (
                <article key={experience.title} className={card}>
                  <Photo
                    src={experience.photo.src}
                    alt={experience.photo.alt}
                    className="mb-4 aspect-[3/2]"
                  />
                  <p className="text-xs uppercase text-muted">Club Leadership</p>
                  <h3 className="font-semibold">{experience.title}</h3>
                  <p className={small}>{experience.story}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
  );
}

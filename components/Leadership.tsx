import Link from "next/link";
import { wrap, card, small, Photo, Heading } from "./ui";
import { awards, leadershipExperiences, roles } from "./data";

type LeadershipProps = {
  featuredOnly?: boolean;
};

export default function Leadership({ featuredOnly = true }: LeadershipProps) {
  return (
    <section id="leadership" className="bg-mist">
          <div className={wrap}>
            {featuredOnly ? (
              <Heading eyebrow="Recognition & campus impact" title="Leadership in Action" />
            ) : (
              <div className="mb-8 border-b border-white/10 pb-4">
                <p className="text-xs uppercase tracking-widest text-accent">
                  Recognition & campus impact
                </p>
                <h1 className="font-serif text-4xl">Leadership in Action</h1>
              </div>
            )}
            <div className="grid gap-4 md:grid-cols-3">
              {awards.map(([src, r, t, d]) => (
                <article key={t} className="border border-white/10 bg-surface"><Photo src={src} alt={t} className="aspect-[3/2]" /><div className="p-4"><p className="text-xs uppercase text-muted">{r}</p><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p></div></article>
              ))}
              {(featuredOnly ? roles.slice(0, 1) : roles).map(([r, t, d, src]) => (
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
              {(featuredOnly ? [] : leadershipExperiences).map((experience) => (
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
            {featuredOnly ? (
              <Link
                href="/leadership"
                className="mt-6 inline-flex text-sm font-medium text-accent transition-colors hover:text-ink"
              >
                View all leadership <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : null}
          </div>
        </section>
  );
}

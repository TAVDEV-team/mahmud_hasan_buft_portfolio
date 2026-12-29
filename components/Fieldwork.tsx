import Link from "next/link";
import { wrap, card, small, Photo, Heading } from "./ui";
import { experienceProjects, factories } from "./data";

export default function Fieldwork() {
  return (
    <section id="fieldwork" className={wrap}>
          <Heading eyebrow="Industrial fieldwork" title="On the Factory Floor" />
          <div className="grid gap-4 lg:grid-cols-2">
            <Photo src="/img/factory.jpg" alt="Factory visit" className="min-h-80" />
            <div className="grid gap-4 sm:grid-cols-2">
              {factories.map(([tag, t, d, f]) => (
                <article key={t} className={`${card} flex flex-col gap-2`}><p className="text-xs uppercase text-muted">{tag}</p><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p><p className="mt-auto font-mono text-xs">{f}</p></article>
              ))}
            </div>
          </div>
          {/* <div className="mt-12">
            <h3 className="mb-5 font-serif text-3xl">Hands-on Practice</h3>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-6">
              {experienceProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/works/${project.slug}`}
                  className="text-sm font-medium text-accent transition-colors hover:text-ink"
                >
                  {project.title} <span aria-hidden="true">&rarr;</span>
                </Link>
              ))}
            </div>
          </div> */}
        </section>
  );
}

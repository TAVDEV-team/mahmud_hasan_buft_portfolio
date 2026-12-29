import Link from "next/link";
import type { WorkProject } from "./data";
import { Photo } from "./ui";

type FeaturedWorkProjectProps = {
  project: WorkProject;
};

export default function FeaturedWorkProject({
  project,
}: FeaturedWorkProjectProps) {
  return (
    <article className="grid overflow-hidden border border-white/10 bg-surface lg:grid-cols-12">
      <Photo
        src={project.cover.src}
        alt={project.cover.alt}
        className="aspect-[4/3] lg:col-span-6 lg:aspect-auto"
      />

      <div className="flex flex-col justify-between gap-8 p-6 md:p-8 lg:col-span-6">
        <div>
          <div className="mb-5 flex flex-wrap gap-2 text-xs uppercase tracking-wide">
            {project.tags?.map((tag) => (
              <span
                key={tag}
                className="border border-white/10 px-3 py-1 text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="font-serif text-3xl">{project.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {project.story}
          </p>

          {project.details ? (
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
              {project.details.slice(0, 2).map((detail) => (
                <div key={detail.label}>
                  <dt className="text-muted">{detail.label}</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <Link
          href={`/works/${project.slug}`}
          className="inline-flex w-fit items-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
        >
          Learn More
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

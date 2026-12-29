import Link from "next/link";
import type { WorkProject } from "./data";
import { Photo } from "./ui";

type WorkProjectCardsProps = {
  projects: WorkProject[];
  layout?: "works" | "experience";
};

const cardSizeClasses = {
  large: "md:col-span-2 lg:col-span-7",
  medium: "md:col-span-1 lg:col-span-5",
  small: "md:col-span-1 lg:col-span-4",
};

const photoAspectClasses = {
  large: "aspect-[16/9]",
  medium: "aspect-[4/3]",
  small: "aspect-[4/3]",
};

export default function WorkProjectCards({
  projects,
  layout = "works",
}: WorkProjectCardsProps) {
  return (
    <div
      className={`grid gap-4 ${
        layout === "experience"
          ? "md:grid-cols-2"
          : "md:grid-cols-2 lg:grid-cols-12"
      }`}
    >
      {projects.map((project) => (
        <article
          key={project.slug}
          className={`overflow-hidden border border-white/10 bg-surface ${
            layout === "experience"
              ? "md:col-span-1"
              : cardSizeClasses[project.cardSize]
          }`}
        >
          <Link
            href={`/works/${project.slug}`}
            aria-label={`View ${project.title} project`}
            className="group flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Photo
              src={project.cover.src}
              alt={project.cover.alt}
              className={`w-full ${photoAspectClasses[project.cardSize]}`}
            />
            <div className="flex flex-1 flex-col p-5">
              {project.label ? (
                <p className="mb-2 w-fit border border-accent/40 px-3 py-1 text-xs uppercase tracking-wide text-accent">
                  {project.label}
                </p>
              ) : null}
              <h3 className="font-serif text-2xl transition-colors group-hover:text-accent">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.story}
              </p>
              <span className="mt-5 text-sm font-medium text-accent">
                View Project <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

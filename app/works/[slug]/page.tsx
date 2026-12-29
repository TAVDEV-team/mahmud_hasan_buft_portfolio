import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import Navbar from "../../../components/Navbar";
import { workProjects } from "../../../components/data";
import { Photo, wrap } from "../../../components/ui";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(workProjects).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = workProjects[slug];

  if (!project) {
    notFound();
  }

  return {
    title: project.title,
    description: project.story,
    alternates: {
      canonical: `/works/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Md Mahmud Hasan Bhuiyan`,
      description: project.story,
      url: `/works/${project.slug}`,
      images: [
        {
          url: project.cover.src,
          alt: project.cover.alt,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = workProjects[slug];

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <article className={wrap}>
          <header className="space-y-8">
            <div className="max-w-3xl">
              <Link
                href="/works"
                className="mb-6 inline-block text-sm text-accent transition-colors hover:text-ink"
              >
                &larr; Back to Works
              </Link>
              {project.label ? (
                <p className="mb-3 text-xs uppercase tracking-widest text-accent">
                  {project.label}
                </p>
              ) : null}
              <h1 className="font-serif text-4xl leading-tight md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                {project.story}
              </p>
            </div>
            {project.details ? (
              <dl className="grid grid-cols-1 gap-4 border border-white/10 bg-surface p-6 text-sm sm:grid-cols-3">
                {project.details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-muted">{detail.label}</dt>
                    <dd className="mt-1 font-semibold">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <Photo
              src={project.cover.src}
              alt={project.cover.alt}
              className="aspect-[4/3] max-h-[600px] w-full md:aspect-[16/8]"
              priority
            />
          </header>

          {project.photoSections ? (
            <div className="mt-16 space-y-16 md:mt-20 md:space-y-20">
              {project.photoSections.map((section) => (
                <section key={section.title} className="space-y-6">
                  <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                    {section.title}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {section.photos.map((photo) => (
                      <figure
                        key={photo.src}
                        className="overflow-hidden border border-white/10 bg-surface"
                      >
                        <Photo
                          src={photo.src}
                          alt={photo.alt}
                          className="aspect-[4/3]"
                        />
                      </figure>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <section className="mt-12 md:mt-16">
              <h2 className="mb-6 border-b border-white/10 pb-3 font-serif text-3xl">
                Project Photos
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.photos
                  .filter((photo) => photo.src !== project.cover.src)
                  .map((photo) => (
                    <figure
                      key={photo.src}
                      className="overflow-hidden border border-white/10 bg-surface"
                    >
                      <Photo
                        src={photo.src}
                        alt={photo.alt}
                        className="aspect-[4/3]"
                      />
                    </figure>
                  ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { workProjects } from "../../components/data";
import FeaturedWorkProject from "../../components/FeaturedWorkProject";
import WorkProjectCards from "../../components/WorkProjectCards";
import { Photo, wrap } from "../../components/ui";

export const metadata: Metadata = {
  title: "Selected Works",
  description:
    "Selected apparel merchandising and product development work by Md Mahmud Hasan Bhuiyan.",
  alternates: {
    canonical: "/works",
  },
  openGraph: {
    title: "Selected Works | Md Mahmud Hasan Bhuiyan",
    description:
      "Apparel merchandising, product development and technical portfolio work.",
    url: "/works",
  },
};

const BASE_PATH = "/projects/untamed_roots";

export default function WorksPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <section className={wrap}>
          <div className="mb-8 border-b border-white/10 pb-4">
            <p className="text-xs uppercase tracking-widest text-accent">Portfolio</p>
            <h1 className="font-serif text-4xl">Selected Works</h1>
          </div>

          <article className="grid overflow-hidden border border-white/10 bg-surface lg:grid-cols-12">
            <div className="grid grid-cols-3 lg:col-span-6">
              <Photo
                src={`${BASE_PATH}/model_photos/IMG_2381.jpg`}
                alt="Untamed Roots emerald fashion photoshoot, look 1"
                className="aspect-[3/4] lg:aspect-auto"
                position="object-[50%_25%]"
              />
              <Photo
                src={`${BASE_PATH}/model_photos/IMG_2507.jpg`}
                alt="Untamed Roots emerald fashion photoshoot, look 2"
                className="aspect-[3/4] lg:aspect-auto"
                position="object-[50%_25%]"
              />
              <Photo
                src={`${BASE_PATH}/model_photos/IMG_2546.jpg`}
                alt="Untamed Roots emerald fashion photoshoot, look 3"
                className="aspect-[3/4] lg:aspect-auto"
                position="object-[50%_25%]"
              />
            </div>

            <div className="flex flex-col justify-between gap-8 p-7 md:p-10 lg:col-span-6">
              <div>
                <div className="mb-5 flex flex-wrap gap-2 text-xs">
                  <span className="border border-accent/40 px-3 py-1 text-accent">
                    Product Development
                  </span>
                  <span className="border border-white/10 px-3 py-1 text-muted">
                    BUFT
                  </span>
                  <span className="border border-white/10 px-3 py-1 text-muted">
                    Tech Pack
                  </span>
                </div>

                <h2 className="font-serif text-4xl">Untamed Roots</h2>
                <p className="mt-4 leading-relaxed text-muted">
                  A 24-page high-fashion cosplay collection developed from
                  rainforest-inspired mood boards, Pantone color stories, and
                  digital croquis through technical drawings and an on-location
                  photoshoot.
                </p>
              </div>

              <Link
                href="/works/untamed-roots"
                className="inline-flex w-fit items-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
              >
                View Case Study
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </article>
          <div className="mt-12">
            <FeaturedWorkProject project={workProjects.tshirt} />
          </div>
          <div className="mt-4">
            <WorkProjectCards
              projects={[
                workProjects["shawl-production"],
                workProjects["chemical-lab"],
              ]}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

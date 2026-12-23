import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Heading, Photo, wrap } from "../../components/ui";

export const metadata: Metadata = {
  title: "Works | Md Mahmud Hasan Bhuiyan",
  description:
    "Selected apparel merchandising and product development work by Md Mahmud Hasan Bhuiyan.",
};

const BASE_PATH = "/projects/untamed_roots";

export default function WorksPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <section className={wrap}>
          <Heading eyebrow="Portfolio" title="Selected Works" />

          <article className="grid overflow-hidden border border-white/10 bg-surface lg:grid-cols-12">
            <Photo
              src={`${BASE_PATH}/Screenshot From 2026-12-23 09-42-21.png`}
              alt="Untamed Roots emerald velvet gown photoshoot"
              className="aspect-[4/3] lg:col-span-6 lg:aspect-auto"
            />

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
        </section>
      </main>
      <Footer />
    </>
  );
}

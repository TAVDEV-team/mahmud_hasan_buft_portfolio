import Link from "next/link";
import { workProjects } from "./data";
import { Heading, Photo, wrap } from "./ui";
import FeaturedWorkProject from "./FeaturedWorkProject";

const BASE_PATH = "/projects/untamed_roots";

export default function Works() {
  return (
    <section id="works" className="bg-mist">
      <div className={wrap}>
        <Heading eyebrow="Selected Projects" title="My Works" />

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

          <div className="flex flex-col justify-between gap-8 p-6 md:p-8 lg:col-span-6">
          <div>
              <div className="mb-5 flex flex-wrap gap-2 text-xs uppercase tracking-wide">
                <span className="border border-accent/40 px-3 py-1 text-accent">
                Product Development
                </span>
                <span className="border border-white/10 px-3 py-1 text-muted">
                BUFT · AMM02123203
                </span>
                <span className="border border-white/10 px-3 py-1 text-muted">
                Tech Pack &amp; Photoshoot
                </span>
              </div>

              <h3 className="font-serif text-3xl">Untamed Roots</h3>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                A 24-page high-fashion cosplay collection developed from
                rainforest-inspired mood boards, Pantone color stories, and
                digital croquis through flat technical drawings, fabric specs, and
                an on-location photoshoot.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
                <div>
                  <dt className="text-muted">Hero Style</dt>
                  <dd className="mt-1 font-mono text-xs text-ink">
                    BR-MH-S/S-003/28
                  </dd>
                </div>
                <div>
                  <dt className="text-muted">Primary Fabric</dt>
                  <dd className="mt-1 font-semibold text-ink">
                    180–220 GSM Velvet
                  </dd>
                </div>
              </dl>
            </div>

            <Link
              href="/works/untamed-roots"
              className="inline-flex w-fit items-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
            >
              Learn More
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </article>
        <div className="mt-12">
          <FeaturedWorkProject project={workProjects.tshirt} />
        </div>
      </div>
    </section>
  );
}
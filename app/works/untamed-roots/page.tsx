import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { card, small, wrap } from "../../../components/ui";

export const metadata: Metadata = {
  title: "Untamed Roots | Md Mahmud Hasan Bhuiyan",
  description:
    "24-page product development portfolio covering trend analysis, digital drawings, technical specifications, and photoshoot for Untamed Roots.",
};

const BASE = "/projects/untamed_roots";

const colorSwatches = [
  { name: "Deep Emerald Green", hex: "#075A3B", tone: "Dark & Rich" },
  { name: "Forest Green", hex: "#315C38", tone: "Deep & Natural" },
  { name: "Leaf Green", hex: "#75A94F", tone: "Fresh & Bright" },
];

const measurements = [
  { sl: 1, point: "Lengths", value: "28" },
  { sl: 2, point: "Bust", value: "34" },
  { sl: 3, point: "Waist", value: "28" },
  { sl: 4, point: "Hip", value: "36" },
  { sl: 5, point: "Shoulder", value: "14" },
];

const digitalDrawings = [
  {
    src: `${BASE}/Screenshot From 2026-12-23 10-09-59.png`,
    alt: "Digital drawing sheet 1 with layered green and leopard-print silhouettes",
  },
  {
    src: `${BASE}/Screenshot From 2026-12-23 10-09-45.png`,
    alt: "Digital drawing sheet 2 with emerald evening and draped silhouettes",
  },
];

const photoshootGallery = [
  {
    src: `${BASE}/Screenshot From 2026-12-23 09-42-21.png`,
    title: "Look 01 - Jungle Queen Gown",
    caption: "Deep emerald velvet with an off-shoulder neckline and thigh-high slit.",
  },
  {
    src: `${BASE}/Screenshot From 2026-12-23 09-43-16.png`,
    title: "Look 02 - Draped Emerald Two-Piece",
    caption: "Asymmetrical green velvet co-ord with floral shoulder and waist accents.",
  },
  {
    src: `${BASE}/Screenshot From 2026-12-23 09-42-52.png`,
    title: "Look 03 - Leopard Tiered Mini",
    caption: "Sleeveless animal-print dress with a tiered ruffled skirt.",
  },
];

export default function UntamedRootsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <article className={wrap}>
          <header className="space-y-8">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs uppercase tracking-widest text-accent">
                BUFT · Course AMM02123203
              </p>
              <h1 className="font-serif text-5xl leading-tight md:text-6xl">
                Untamed Roots
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                A high-fashion cosplay product development portfolio inspired by
                the tropical rainforest, moving from trend research and color
                direction through digital croquis, technical drawings, and an
                on-location photoshoot.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-6 border border-white/10 bg-surface p-6 text-sm md:grid-cols-4">
              <div>
                <dt className="text-muted">Team</dt>
                <dd className="mt-1 font-semibold">
                  Md Mahmud Hasan Bhuiyan, Sabrina Sharif &amp; Mourin Purification
                </dd>
              </div>
              <div>
                <dt className="text-muted">Submitted To</dt>
                <dd className="mt-1 font-semibold">
                  Tasnuva Tasnim, Lecturer, Dept. of AMM
                </dd>
              </div>
              <div>
                <dt className="text-muted">Style No. &amp; Size Range</dt>
                <dd className="mt-1 font-semibold">
                  BR-MH-S/S-003/28 · S-XXL (Sample: S)
                </dd>
              </div>
              <div>
                <dt className="text-muted">Season</dt>
                <dd className="mt-1 font-semibold">
                  S/S-27 (Brief) / S/S-2028 (Tech Pack)
                </dd>
              </div>
            </dl>

            <div className="overflow-hidden border border-white/10 bg-surface">
              <img
                src={`${BASE}/Screenshot From 2026-12-23 09-42-21.png`}
                alt="Untamed Roots hero look - emerald velvet off-shoulder gown"
                className="h-auto max-h-[600px] w-full object-cover"
              />
            </div>
          </header>

          <div className="mt-16 space-y-16 md:mt-20 md:space-y-20">
            <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Concept &amp; Theme Direction
                </h2>
                <p className={small}>
                  The jungle theme represents freedom, strength, and eco-conscious
                  design. Silhouettes draw on hanging vines, roots, and layered
                  foliage, paired with animal motifs and organic trims such as leaf
                  applique, lace, tassels, fringe, and wooden buttons.
                </p>
                <p className={small}>
                  Target fabrics focus on natural cotton, silk, chiffon, linen,
                  and the hero 180-220 GSM mid-weight woven velvet used for the
                  primary gown.
                </p>
              </div>

              <div className="space-y-4 lg:col-span-6">
                <h3 className="border-b border-white/10 pb-3 text-xs uppercase tracking-widest text-accent">
                  Primary Color Library
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {colorSwatches.map((swatch) => (
                    <div key={swatch.hex} className="overflow-hidden border border-white/10 bg-surface">
                      <div className="h-24 w-full" style={{ backgroundColor: swatch.hex }} />
                      <div className="p-3.5 text-sm">
                        <p className="font-semibold">{swatch.name}</p>
                        <p className="mt-0.5 text-xs text-muted">{swatch.tone}</p>
                        <p className="mt-1.5 font-mono text-xs text-muted">{swatch.hex}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className={card}>
                <h2 className="mb-4 border-b border-white/10 pb-3 font-serif text-2xl">
                  Target Customer Profile
                </h2>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  <div><dt className="text-muted">Demographics</dt><dd className="mt-0.5 font-medium">Female · Age 20-25</dd></div>
                  <div><dt className="text-muted">Location</dt><dd className="mt-0.5 font-medium">Mirpur, Dhaka</dd></div>
                  <div><dt className="text-muted">Occupation</dt><dd className="mt-0.5 font-medium">Professional Model</dd></div>
                  <div><dt className="text-muted">Income / Lifestyle</dt><dd className="mt-0.5 font-medium">~35,000 · Upper Middle Class</dd></div>
                  <div><dt className="text-muted">Build</dt><dd className="mt-0.5 font-medium">5&apos;6&quot; · 51 kg</dd></div>
                  <div><dt className="text-muted">Style &amp; Personality</dt><dd className="mt-0.5 font-medium">Extrovert · Liberal · Bold</dd></div>
                </dl>
              </div>

              <div className={card}>
                <h2 className="mb-4 border-b border-white/10 pb-3 font-serif text-2xl">
                  Collection Specifications
                </h2>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  <div><dt className="text-muted">Collection Name</dt><dd className="mt-0.5 font-medium">Untamed Roots</dd></div>
                  <div><dt className="text-muted">Category</dt><dd className="mt-0.5 font-medium">High Fashion Cosplay</dd></div>
                  <div><dt className="text-muted">Fabric Component</dt><dd className="mt-0.5 font-medium">Natural Woven Velvet</dd></div>
                  <div><dt className="text-muted">Weight &amp; GSM</dt><dd className="mt-0.5 font-medium">Mid-weight · 180-220 GSM</dd></div>
                  <div><dt className="text-muted">Thickness / Stretch</dt><dd className="mt-0.5 font-medium">Medium / Medium</dd></div>
                  <div><dt className="text-muted">Opacity</dt><dd className="mt-0.5 font-medium">High</dd></div>
                </dl>
              </div>
            </section>

            <section className="space-y-6">
              <div>
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Design Development - Digital Drawings
                </h2>
                <p className="mt-3 text-sm text-muted">
                  Initial range explorations blending draped emerald silhouettes
                  and bold leopard-print statements.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {digitalDrawings.map((item) => (
                  <div key={item.src} className="overflow-hidden border border-white/10 bg-surface p-2">
                    <img src={item.src} alt={item.alt} className="h-auto w-full object-contain" />
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div>
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Flat Sketch &amp; Tech Pack
                </h2>
                <p className="mt-3 text-sm text-muted">
                  Style BR-MH-S/S-003/28, front and back technical specification
                  sheet for the hero Jungle dress, sample size S.
                </p>
              </div>
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                <div className="overflow-hidden border border-white/10 bg-surface p-2 lg:col-span-8">
                  <img
                    src={`${BASE}/Screenshot From 2026-12-23 10-09-28.png`}
                    alt="Flat drawing and technical specification sheet"
                    className="h-auto w-full object-contain"
                  />
                </div>
                <div className="overflow-hidden border border-white/10 bg-surface lg:col-span-4">
                  <div className="border-b border-white/10 px-5 py-4">
                    <h3 className="text-sm font-semibold">Sample Measurements (Size S)</h3>
                  </div>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left text-muted">
                        <th className="px-5 py-2.5 font-medium">SL</th>
                        <th className="px-2 py-2.5 font-medium">Point</th>
                        <th className="px-5 py-2.5 text-right font-medium">Measurement</th>
                      </tr>
                    </thead>
                    <tbody>
                      {measurements.map((row) => (
                        <tr key={row.sl} className="border-b border-white/10 last:border-b-0">
                          <td className="px-5 py-2.5 text-muted">{row.sl}</td>
                          <td className="px-2 py-2.5 font-medium">{row.point}</td>
                          <td className="px-5 py-2.5 text-right font-mono">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div>
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Final Photoshoot
                </h2>
                <p className="mt-3 text-sm text-muted">
                  Three finished silhouettes presented through an on-location
                  jungle editorial.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {photoshootGallery.map((look) => (
                  <figure key={look.src} className="flex flex-col overflow-hidden border border-white/10 bg-surface">
                    <div className="aspect-[4/3] overflow-hidden bg-mist">
                      <img src={look.src} alt={look.title} className="h-full w-full object-cover" />
                    </div>
                    <figcaption className="p-4 text-sm">
                      <p className="font-semibold">{look.title}</p>
                      <p className="mt-1 text-muted">{look.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
              <Link href="/works" className="text-sm text-muted transition-colors hover:text-accent">
                &larr; Back to Works
              </Link>
              <Link href="/#fieldwork" className="text-sm text-accent transition-colors hover:text-ink">
                Explore Factory Fieldwork &rarr;
              </Link>
            </footer>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

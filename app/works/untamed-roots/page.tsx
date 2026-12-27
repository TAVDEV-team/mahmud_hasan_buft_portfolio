
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { card, small, wrap } from "../../../components/ui";

export const metadata: Metadata = {
  title: "Untamed Roots | Md Mahmud Hasan Bhuiyan",
  description:
    "Untamed Roots is a 24-page high-fashion cosplay product development portfolio inspired by Katy Perry's Roar and the concept Discover a Soul in Nature. Featuring trend direction, material selection, digital drawings, technical specifications, and a final photoshoot.",
  alternates: {
    canonical: "/works/untamed-roots",
  },
  openGraph: {
    title: "Untamed Roots | Md Mahmud Hasan Bhuiyan",
    description:
      "A nature-inspired apparel product development and tech pack project.",
    url: "/works/untamed-roots",
    images: [
      {
        url: "/projects/untamed_roots/Screenshot From 2026-12-23 09-42-21.png",
        alt: "Untamed Roots emerald velvet fashion look",
      },
    ],
  },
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
    caption:
      "Deep emerald velvet with an off-shoulder neckline and thigh-high slit.",
  },
  {
    src: `${BASE}/Screenshot From 2026-12-23 09-43-16.png`,
    title: "Look 02 - Draped Emerald Two-Piece",
    caption:
      "Asymmetrical green velvet co-ord with floral shoulder and waist accents.",
  },
  {
    src: `${BASE}/Screenshot From 2026-12-23 09-42-52.png`,
    title: "Look 03 - Leopard Tiered Mini",
    caption:
      "Sleeveless animal-print dress with a tiered ruffled skirt.",
  },
];

export default function UntamedRootsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <article className={wrap}>
          {/* Project Introduction */}
          <header className="space-y-8">
            <div className="max-w-3xl">
              <p className="mb-3 text-xs uppercase tracking-widest text-accent">
                BUFT · Course AMM02123203
              </p>

              <h1 className="font-serif text-5xl leading-tight md:text-6xl">
                Untamed Roots
              </h1>

              <p className="mt-2 text-sm uppercase tracking-widest text-accent">
                Discover a Soul in Nature
              </p>

              <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                Untamed Roots is a high-fashion cosplay product development
                portfolio inspired by the tropical rainforest and the
                empowering message of Katy Perry&apos;s song <em>Roar</em>.
                Translating themes of courage, individuality, and
                self-expression into nature-inspired fashion, the project
                explores the relationship between personal strength and the
                untamed beauty of the natural world.
              </p>

              <p className="mt-4 border-l-4 border-accent pl-5 text-base leading-relaxed text-ink md:text-lg">
                As a core team member and project leader, Mahmud coordinated
                the team&apos;s creative direction, sourcing decisions,
                technical development and final presentation. He helped convert
                an original concept into a complete fashion portfolio and
                on-location photoshoot.
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-6 border border-white/10 bg-surface p-6 text-sm md:grid-cols-4">
              <div>
                <dt className="text-muted">Team</dt>
                <dd className="mt-1 font-semibold">
                  Md Mahmud Hasan Bhuiyan, Sabrina Sharif &amp; Mourin
                  Purification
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

            <section className="border-l-4 border-accent bg-surface p-6">
              <h2 className="font-serif text-2xl">Leadership &amp; Project Ownership</h2>
              <ul className="mt-4 grid gap-3 text-sm text-muted md:grid-cols-3">
                <li>
                  Coordinated the team&apos;s work across concept development,
                  visual research and portfolio presentation.
                </li>
                <li>
                  Supported key decisions on fabric selection, product details,
                  technical specifications and final look development.
                </li>
                <li>
                  Led the project toward a complete outcome by organizing the
                  technical materials and final photoshoot presentation.
                </li>
              </ul>
            </section>

            <div className="overflow-hidden border border-white/10 bg-surface">
              <img
                src={`${BASE}/Screenshot From 2026-12-23 09-42-21.png`}
                alt="Untamed Roots hero look - emerald velvet off-shoulder gown"
                className="h-auto max-h-[600px] w-full object-cover"
              />
            </div>
          </header>

          <div className="mt-16 space-y-16 md:mt-20 md:space-y-20">
            {/* Creative Direction */}
            <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Concept &amp; Theme Direction
                </h2>

                <p className={small}>
                  The central philosophy of Untamed Roots is{" "}
                  <strong>&quot;Discover a Soul in Nature.&quot;</strong> The
                  tropical rainforest serves as the visual and conceptual
                  foundation of the collection, representing freedom, strength,
                  individuality, and a connection with the natural world.
                </p>

                <p className={small}>
                  A key creative inspiration is Katy Perry&apos;s song{" "}
                  <em>Roar</em>. Its message of finding courage, expressing
                  yourself, and standing confidently as an individual
                  influenced the emotional direction of the collection. These
                  ideas are translated into expressive silhouettes, bold
                  styling, and the untamed visual character of the jungle.
                </p>

                <p className={small}>
                  Design elements draw inspiration from hanging vines, roots,
                  layered foliage, and animal motifs. Organic details such as
                  leaf appliqué, lace, tassels, fringe, and wooden buttons
                  reinforce the connection between the garments and the
                  rainforest environment.
                </p>

                <p className={small}>
                  The overall direction combines the visual richness of nature
                  with the confidence and self-expression represented by{" "}
                  <em>Roar</em>.
                </p>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <h3 className="border-b border-white/10 pb-3 text-xs uppercase tracking-widest text-accent">
                  Primary Color Library
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {colorSwatches.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="overflow-hidden border border-white/10 bg-surface"
                    >
                      <div
                        className="h-24 w-full"
                        style={{ backgroundColor: swatch.hex }}
                      />

                      <div className="p-3.5 text-sm">
                        <p className="font-semibold">{swatch.name}</p>
                        <p className="mt-0.5 text-xs text-muted">
                          {swatch.tone}
                        </p>
                        <p className="mt-1.5 font-mono text-xs text-muted">
                          {swatch.hex}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Material Selection */}
            <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Material Selection &amp; Fabric Sourcing
                </h2>

                <p className={small}>
                  Fabric selection played an important role in achieving the
                  visual identity of Untamed Roots. The material direction
                  explored natural cotton, silk, chiffon, and linen, alongside
                  the primary fabric selected for the hero garment: emerald
                  green velvet.
                </p>

                <p className={small}>
                  Emerald velvet was selected for its naturally lustrous
                  surface. Its ability to reflect light gives the fabric a
                  distinctive shine, helping the garment stand out while
                  complementing the rich green colour palette of the rainforest
                  concept.
                </p>

                <p className={small}>
                  The fabric was sourced from Islampur, Bangladesh. Its rich
                  emerald tone and light-reflecting surface supported the
                  intended visual character of the collection.
                </p>
              </div>

              <div className={`${card} space-y-5 lg:col-span-5`}>
                <div>
                  <p className="text-xs uppercase tracking-widest text-accent">
                    Hero Material
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">
                    Emerald Green Velvet
                  </h3>
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-muted">Fabric Type</dt>
                    <dd className="text-right font-medium">
                      Natural Woven Velvet
                    </dd>
                  </div>

                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-muted">Weight</dt>
                    <dd className="text-right font-medium">
                      Mid-weight · 180–220 GSM
                    </dd>
                  </div>

                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-muted">Thickness / Stretch</dt>
                    <dd className="text-right font-medium">Medium / Medium</dd>
                  </div>

                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-muted">Opacity</dt>
                    <dd className="text-right font-medium">High</dd>
                  </div>

                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Sourcing Location</dt>
                    <dd className="text-right font-medium">
                      Islampur, Bangladesh
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Target Customer and Collection Specifications */}
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className={card}>
                <h2 className="mb-4 border-b border-white/10 pb-3 font-serif text-2xl">
                  Target Customer Profile
                </h2>

                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  <div>
                    <dt className="text-muted">Demographics</dt>
                    <dd className="mt-0.5 font-medium">
                      Female · Age 20-25
                    </dd>
                  </div>

                  <div>
                    <dt className="text-muted">Location</dt>
                    <dd className="mt-0.5 font-medium">Mirpur, Dhaka</dd>
                  </div>

                  <div>
                    <dt className="text-muted">Occupation</dt>
                    <dd className="mt-0.5 font-medium">Professional Model</dd>
                  </div>

                  <div>
                    <dt className="text-muted">Income / Lifestyle</dt>
                    <dd className="mt-0.5 font-medium">
                      ~35,000 · Upper Middle Class
                    </dd>
                  </div>

                  <div>
                    <dt className="text-muted">Build</dt>
                    <dd className="mt-0.5 font-medium">5&apos;6&quot; · 51 kg</dd>
                  </div>

                  <div>
                    <dt className="text-muted">Style &amp; Personality</dt>
                    <dd className="mt-0.5 font-medium">
                      Extrovert · Liberal · Bold
                    </dd>
                  </div>
                </dl>
              </div>

              <div className={card}>
                <h2 className="mb-4 border-b border-white/10 pb-3 font-serif text-2xl">
                  Collection Specifications
                </h2>

                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  <div>
                    <dt className="text-muted">Collection Name</dt>
                    <dd className="mt-0.5 font-medium">Untamed Roots</dd>
                  </div>

                  <div>
                    <dt className="text-muted">Category</dt>
                    <dd className="mt-0.5 font-medium">
                      High Fashion Cosplay
                    </dd>
                  </div>

                  <div>
                    <dt className="text-muted">Fabric Component</dt>
                    <dd className="mt-0.5 font-medium">
                      Natural Woven Velvet
                    </dd>
                  </div>

                  <div>
                    <dt className="text-muted">Weight &amp; GSM</dt>
                    <dd className="mt-0.5 font-medium">
                      Mid-weight · 180–220 GSM
                    </dd>
                  </div>

                  <div>
                    <dt className="text-muted">Thickness / Stretch</dt>
                    <dd className="mt-0.5 font-medium">
                      Medium / Medium
                    </dd>
                  </div>

                  <div>
                    <dt className="text-muted">Opacity</dt>
                    <dd className="mt-0.5 font-medium">High</dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Budget */}
            <section className="space-y-6">
              <div>
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Project Budget
                </h2>

                <p className="mt-3 text-sm text-muted">
                  The project budget covers the main fabric purchase and the
                  combined cost of garment stitching and the final photoshoot.
                </p>
              </div>

              <div className={`${card} space-y-6`}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div>
                    <p className="text-sm text-muted">Fabric</p>
                    <p className="mt-2 font-serif text-3xl">৳4,000</p>
                    <p className="mt-1 text-xs text-muted">
                      Emerald velvet · Islampur
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-muted">
                      Stitching &amp; Photoshoot
                    </p>
                    <p className="mt-2 font-serif text-3xl">৳12,000</p>
                    <p className="mt-1 text-xs text-muted">
                      Combined cost
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-muted">Total Project Cost</p>
                    <p className="mt-2 font-serif text-3xl text-accent">
                      ৳16,000
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Total recorded budget
                    </p>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-xs text-muted">
                    <span>Budget distribution</span>
                    <span>BDT 16,000</span>
                  </div>

                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-accent"
                      style={{ width: "25%" }}
                    />
                    <div
                      className="h-full bg-white/40"
                      style={{ width: "75%" }}
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                      Fabric · 25%
                    </span>

                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                      Stitching &amp; Photoshoot · 75%
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Digital Drawings */}
            <section className="space-y-6">
              <div>
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Design Development - Digital Drawings
                </h2>

                <p className="mt-3 text-sm text-muted">
                  Initial range explorations blending draped emerald
                  silhouettes and bold leopard-print statements. The digital
                  drawings translate the collection&apos;s rainforest direction
                  into garment shapes, colour combinations, and design details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {digitalDrawings.map((item) => (
                  <div
                    key={item.src}
                    className="overflow-hidden border border-white/10 bg-surface p-2"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Development */}
            <section className="space-y-6">
              <div>
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Flat Sketch &amp; Tech Pack
                </h2>

                <p className="mt-3 text-sm text-muted">
                  Style BR-MH-S/S-003/28, front and back technical
                  specification sheet for the hero Jungle dress, sample size S.
                  The technical sheet documents the garment construction
                  reference and sample measurements.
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
                    <h3 className="text-sm font-semibold">
                      Sample Measurements (Size S)
                    </h3>
                  </div>

                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-left text-muted">
                        <th className="px-5 py-2.5 font-medium">SL</th>
                        <th className="px-2 py-2.5 font-medium">Point</th>
                        <th className="px-5 py-2.5 text-right font-medium">
                          Measurement
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {measurements.map((row) => (
                        <tr
                          key={row.sl}
                          className="border-b border-white/10 last:border-b-0"
                        >
                          <td className="px-5 py-2.5 text-muted">{row.sl}</td>
                          <td className="px-2 py-2.5 font-medium">
                            {row.point}
                          </td>
                          <td className="px-5 py-2.5 text-right font-mono">
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Final Photoshoot */}
            <section className="space-y-6">
              <div>
                <h2 className="border-b border-white/10 pb-3 font-serif text-3xl">
                  Final Photoshoot
                </h2>

                <p className="mt-3 text-sm text-muted">
                  The final photoshoot presents three finished looks from the
                  collection. Through the styling, silhouettes, and visual
                  presentation, the collection brings its nature-inspired
                  direction and expressive character into a final fashion
                  editorial.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {photoshootGallery.map((look) => (
                  <figure
                    key={look.src}
                    className="flex flex-col overflow-hidden border border-white/10 bg-surface"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-mist">
                      <img
                        src={look.src}
                        alt={look.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <figcaption className="p-4 text-sm">
                      <p className="font-semibold">{look.title}</p>
                      <p className="mt-1 text-muted">{look.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>

            {/* Footer Navigation */}
            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
              <Link
                href="/works"
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                &larr; Back to Works
              </Link>

              <Link
                href="/#fieldwork"
                className="text-sm text-accent transition-colors hover:text-ink"
              >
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

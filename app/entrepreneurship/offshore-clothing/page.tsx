import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { wrap } from "../../../components/ui";

export const metadata: Metadata = {
  title: "Offshore Clothing | Entrepreneurial Journey",
  description:
    "The story behind Offshore Clothing, a Facebook-based fashion venture focused on sourcing, styling, content production and sales.",
  alternates: {
    canonical: "/entrepreneurship/offshore-clothing",
  },
  openGraph: {
    title: "Offshore Clothing | Md Mahmud Hasan Bhuiyan",
    description:
      "Limited-edition fashion sourcing, studio content, Facebook marketing and sales.",
    url: "/entrepreneurship/offshore-clothing",
  },
};

export default function OffshoreClothingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <article className={wrap}>
          <Link href="/#entrepreneurship" className="text-sm text-muted transition-colors hover:text-accent">
            &larr; Back to Entrepreneurial Journey
          </Link>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-widest text-accent">
              Fashion Brand · 2023 – Present
            </p>
            <h1 className="mt-3 font-serif text-4xl">Offshore Clothing</h1>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <p className="text-lg leading-relaxed text-muted">
                  Offshore Clothing was a live fashion venture built around discovering what customers wanted before bringing each product to market.
                </p>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Limited Editions and Trending Products</h2>
                  <p className="leading-relaxed text-muted">
                    The venture focused on limited-edition clothing and products that were trending at the time. Designs and looks were identified through market trends, customer preferences and available fashion styles.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Sourcing from Manufacturers and Buyers</h2>
                  <p className="leading-relaxed text-muted">
                    Products were sourced from buyers, manufacturers and other commercial suppliers. This created a direct sourcing process based on availability, price, quality and demand rather than stocking a large general inventory.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">From Studio to Facebook Market</h2>
                  <p className="leading-relaxed text-muted">
                    Sourced products were brought to the studio, where they were styled and presented through makeup, photography and video content. The finished visuals were used for social media marketing, and Facebook pages were used for both promotion and sales.
                  </p>
                </section>
              </div>

              <aside className="border border-white/10 bg-surface p-6 lg:col-span-4">
                <p className="text-xs uppercase tracking-widest text-accent">Project Highlights</p>
                <dl className="mt-5 space-y-5 text-sm">
                  <div>
                    <dt className="text-muted">Sales Channel</dt>
                    <dd className="mt-1 font-semibold">Facebook pages</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Content</dt>
                    <dd className="mt-1 font-semibold">Makeup, photoshoot and video</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Sourcing</dt>
                    <dd className="mt-1 font-semibold">Manufacturers and fashion buyers</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Strategy</dt>
                    <dd className="mt-1 font-semibold">Trend-led limited editions</dd>
                  </div>
                </dl>

                <a
                  href="https://www.facebook.com/share/1J8JBjHX9X/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex bg-accent px-4 py-2 text-sm text-white transition-colors hover:bg-accent-dark"
                >
                  Visit Facebook Page
                </a>
              </aside>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

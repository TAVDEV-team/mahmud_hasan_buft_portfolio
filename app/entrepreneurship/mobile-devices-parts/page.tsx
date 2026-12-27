import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { wrap } from "../../../components/ui";

export const metadata: Metadata = {
  title: "Mobile Devices & Parts Venture | Entrepreneurial Journey",
  description:
    "The story of a mobile devices and parts resale venture focused on low-cost sourcing and profitable retail sales.",
  alternates: {
    canonical: "/entrepreneurship/mobile-devices-parts",
  },
  openGraph: {
    title: "Mobile Devices & Parts Venture | Md Mahmud Hasan Bhuiyan",
    description:
      "Mobile and replacement-parts sourcing, negotiation and direct customer resale.",
    url: "/entrepreneurship/mobile-devices-parts",
  },
};

export default function MobileDevicesPartsPage() {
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
              Mobile Retail · 2021 – 2022
            </p>
            <h1 className="mt-3 font-serif text-4xl">
              Mobile Devices & Parts Venture
            </h1>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <p className="text-lg leading-relaxed text-muted">
                  This venture connected low-cost mobile sourcing with regular customer demand, turning small price differences into repeatable resale profit.
                </p>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Buying Below Retail</h2>
                  <p className="leading-relaxed text-muted">
                    New and used smartphones, along with replacement parts, were sourced from retailers and resale suppliers at low purchase prices. Supplier negotiation and available market price were key parts of every purchase.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Reselling to Regular Customers</h2>
                  <p className="leading-relaxed text-muted">
                    Purchased devices and parts were offered to individual customers at standard retail or negotiated market prices. The difference between sourcing cost and selling price created a practical profit margin.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Core Business Skills</h2>
                  <p className="leading-relaxed text-muted">
                    The venture developed experience in supplier negotiation, inventory selection, pricing, direct customer communication and assessing demand for both complete devices and replacement parts.
                  </p>
                </section>
              </div>

              <aside className="border border-white/10 bg-surface p-6 lg:col-span-4">
                <p className="text-xs uppercase tracking-widest text-accent">Project Highlights</p>
                <dl className="mt-5 space-y-5 text-sm">
                  <div>
                    <dt className="text-muted">Products</dt>
                    <dd className="mt-1 font-semibold">New and used mobiles, replacement parts</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Sourcing</dt>
                    <dd className="mt-1 font-semibold">Retailers and resale suppliers</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Customer Base</dt>
                    <dd className="mt-1 font-semibold">Regular individual customers</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Main Capability</dt>
                    <dd className="mt-1 font-semibold">Negotiation and resale pricing</dd>
                  </div>
                </dl>

                <a
                  href="https://www.facebook.com/share/g/1AL2R14Z51/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex bg-accent px-4 py-2 text-sm text-white transition-colors hover:bg-accent-dark"
                >
                  View Facebook Activity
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

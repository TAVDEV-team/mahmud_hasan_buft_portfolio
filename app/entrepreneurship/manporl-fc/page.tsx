import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { wrap } from "../../../components/ui";

export const metadata: Metadata = {
  title: "Manporl FC Jersey Production | Entrepreneurial Journey",
  description:
    "The story of producing four jersey editions for a sixteen-member school football club that became Manporl FC.",
  alternates: {
    canonical: "/entrepreneurship/manporl-fc",
  },
  openGraph: {
    title: "Manporl FC Jersey Production | Md Mahmud Hasan Bhuiyan",
    description:
      "Four custom jersey editions coordinated for a sixteen-member football club.",
    url: "/entrepreneurship/manporl-fc",
  },
};

export default function ManporlFcPage() {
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
              Custom Jersey Production · High School, Class 8–10
            </p>
            <h1 className="mt-3 font-serif text-4xl">Manporl FC</h1>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <p className="text-lg leading-relaxed text-muted">
                  What began as a school football team became a sixteen-member football club named Manporl FC. Mahmud led the coordination of four jersey editions for the team.
                </p>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Design and Material Selection</h2>
                  <p className="leading-relaxed text-muted">
                    Mahmud searched for suitable jersey concepts, evaluated design options and selected the design and fabric direction for each edition. The process required balancing the team&apos;s visual identity, player needs and production constraints.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Working with the Manufacturer</h2>
                  <p className="leading-relaxed text-muted">
                    He coordinated the selected designs and materials with a clothing manufacturer in Cumilla, placing and receiving orders for all four jersey editions.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="font-serif text-3xl">Prototype Review and Quality Control</h2>
                  <p className="leading-relaxed text-muted">
                    Mahmud checked the materials and reviewed the first demo for every jersey edition. He coordinated corrections and verified the delivered garments before distribution to the sixteen team members.
                  </p>
                </section>
              </div>

              <aside className="border border-white/10 bg-surface p-6 lg:col-span-4">
                <p className="text-xs uppercase tracking-widest text-accent">Project Highlights</p>
                <dl className="mt-5 space-y-5 text-sm">
                  <div>
                    <dt className="text-muted">Team</dt>
                    <dd className="mt-1 font-semibold">16 football club members</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Output</dt>
                    <dd className="mt-1 font-semibold">4 jersey editions</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Responsibility</dt>
                    <dd className="mt-1 font-semibold">Design, sourcing and production coordination</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Quality Check</dt>
                    <dd className="mt-1 font-semibold">Materials, demos and final delivery</dd>
                  </div>
                </dl>

                <a
                  href="https://www.facebook.com/share/14mfvkfWBgz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex bg-accent px-4 py-2 text-sm text-white transition-colors hover:bg-accent-dark"
                >
                  Visit Manporl FC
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

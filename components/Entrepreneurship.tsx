import Link from "next/link";
import { card, Heading } from "./ui";

const ventures = [
  {
    period: "2023 – Present",
    title: "Fashion Brand",
    description:
      "Co-building and operating an independent fashion brand alongside undergraduate studies at BUFT—applying merchandising, sourcing, and product-development fundamentals in a live market.",
    href: "/entrepreneurship/offshore-clothing",
    facebook: "https://www.facebook.com/share/1J8JBjHX9X/",
  },
  {
    period: "2021 – 2022",
    title: "Future Gadgets",
    description:
      "Sourced and sold new and used mobile devices and replacement parts, building practical experience in supplier negotiation, pricing, inventory, and direct customer sales.",
    href: "/entrepreneurship/mobile-devices-parts",
    facebook: "https://www.facebook.com/share/g/1AL2R14Z51/",
  },
  {
    period: "2018 - Present",
    title: "Manporl FC",
    description:
      "Led custom jersey production for a sixteen-member school football club—coordinating designs, fabrics, manufacturing, quality checks, and four jersey editions.",
    href: "/entrepreneurship/manporl-fc",
    facebook: "https://www.facebook.com/share/14mfvkfWBgz/",
  },
];

export default function Entrepreneurship() {
  return (
    <section id="entrepreneurship" className="mx-auto max-w-6xl px-6 py-16">
      <Heading
        eyebrow="Hands-on sourcing, sales, and brand building before and alongside BUFT."
        title="Entrepreneurial Journey"
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {ventures.map((venture) => (
          <article
            key={venture.title}
            className={`${card} flex min-h-72 flex-col border-l-4 border-l-accent`}
          >
            <p className="text-xs uppercase tracking-wider text-accent">
              {venture.period}
            </p>
            <h3 className="mt-3 font-serif text-2xl text-ink">
              {venture.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {venture.description}
            </p>
            <Link
              href={venture.href}
              className="mt-auto pt-5 text-sm font-medium text-accent transition-colors hover:text-ink"
            >
              Read the Story <span aria-hidden="true">&rarr;</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

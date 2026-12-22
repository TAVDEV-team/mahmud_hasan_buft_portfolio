import { contact } from "./data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-16">
          <div className="flex flex-wrap items-center justify-between gap-6 bg-ink p-8 text-white">
            <div className="max-w-xl"><h2 className="font-serif text-3xl">Let’s Connect on Apparel Merchandising</h2><p className="mt-2 text-sm text-neutral-300">Available for merchandising internships, sourcing coordination and entry-level roles in Dhaka’s apparel and textile sector.</p></div>
            <div className="flex flex-wrap gap-3 text-sm">
              <a href={`mailto:${contact.email}`} className="bg-white px-4 py-2 text-ink">{contact.email}</a>
              <a href={`tel:${contact.phone}`} className="border px-4 py-2">{contact.phone}</a>
            </div>
          </div>
        </section>
  );
}

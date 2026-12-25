import { contact } from "./data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-16">
          <div className="flex flex-wrap items-center justify-between gap-6 border-l-4 border-accent bg-surface p-8 text-ink">
            <div className="max-w-xl"><h2 className="font-serif text-3xl">Let’s Connect on Apparel Merchandising</h2><p className="mt-2 text-sm text-neutral-300">Available for merchandising internships, sourcing coordination and entry-level roles in Dhaka’s apparel and textile sector.</p></div>
            <div className="flex flex-wrap gap-3 text-sm">
              <a href={`mailto:${contact.email}`} className="bg-accent px-4 py-2 text-white transition-colors hover:bg-accent-dark">{contact.email}</a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${contact.phone}`}
                className="border border-white/40 px-4 py-2 transition-colors hover:border-white"
              >
                {contact.phone}
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/40 px-4 py-2 transition-colors hover:border-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
  );
}

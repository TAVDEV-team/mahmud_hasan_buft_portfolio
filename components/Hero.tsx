import { wrap, small, Photo } from "./ui";

export default function Hero() {
  return (
    <section className={`${wrap} grid items-center gap-10 md:grid-cols-5`}>
          <div className="md:col-span-3">
            <p className="inline-block border border-accent/30 bg-mist px-3 py-1 text-xs uppercase text-accent">Apparel Merchandising & Management · Dhaka</p>
            <h1 className="my-5 font-serif text-4xl md:text-5xl">From Raw Yarn to Finished Garment.</h1>
            <p className={`${small} max-w-xl`}>I’m <strong>Md Mahmud Hasan Bhuiyan</strong>, an Apparel Merchandising & Management scholar at BUFT bridging textile sourcing, denim washing, production floor quality control and organizational leadership.</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href="#contact" className="bg-accent px-5 py-3 text-white transition-colors hover:bg-accent-dark">Start a Conversation</a>
              <a href="#fieldwork" className="border border-white/20 bg-surface px-5 py-3 transition-colors hover:border-accent hover:text-accent">Explore Factory Fieldwork</a>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {[["3.62 CGPA", "BUFT Apparel Merchandising · 2023–Present"], ["4 Factories", "Denim, Washing & Sourcing"], ["5 Roles", "Campus & National Events"]].map(([a, b]) => (
                <div key={a}><dt className="font-serif text-2xl">{a}</dt><dd className="text-xs text-muted">{b}</dd></div>
              ))}
            </dl>
          </div>
          <figure className="border border-white/10 bg-mist md:col-span-2">
            <Photo src="/img/hero.jpeg" position="object-[50%_34%] scale-[1.22]" alt="Md Mahmud Hasan Bhuiyan" className="aspect-[4/5]" priority />
            <figcaption className="flex justify-between p-3 text-xs text-muted"><span>Md Mahmud Hasan Bhuiyan</span><span>Dhanmondi, Dhaka</span></figcaption>
          </figure>
        </section>
  );
}

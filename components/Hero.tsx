import { wrap, small, Photo } from "./ui";

export default function Hero() {
  return (
    <section className={`${wrap} grid items-start gap-8 md:grid-cols-5 md:gap-x-10`}>
          <div className="contents md:col-span-3 md:flex md:flex-col md:gap-8">
            <div className="order-1">
            <p className="inline-block border border-accent/30 bg-mist px-3 py-1 text-xs uppercase text-accent">Apparel Merchandising & Management · Dhaka</p>
            <h1 className="my-5 max-w-3xl font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-tight">From Raw Yarn to Finished Garment.</h1>
            <p className={`${small} max-w-xl`}>I’m <strong>Md Mahmud Hasan Bhuiyan</strong>, an Apparel Merchandising & Management scholar at BUFT bridging textile sourcing, denim washing, production floor quality control and organizational leadership.</p>
            </div>
            <div className="order-3 grid grid-cols-2 gap-2 text-xs sm:text-sm">
              <a href="#contact" className="flex min-h-11 items-center justify-center bg-accent px-3 py-2 text-center leading-tight text-white transition-colors hover:bg-accent-dark">Start a Conversation</a>
              <a href="#fieldwork" className="flex min-h-11 items-center justify-center border border-white/20 bg-surface px-3 py-2 text-center leading-tight transition-colors hover:border-accent hover:text-accent">Explore Factory Fieldwork</a>
            </div>
            <dl className="order-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 min-[380px]:grid-cols-3 sm:gap-4">
              {[["3.62 CGPA", "BUFT Apparel Merchandising · 2023–Present"], ["4 Factories", "Denim, Washing & Sourcing"], ["5 Roles", "Campus & National Events"]].map(([a, b]) => (
                <div key={a}><dt className="font-serif text-xl sm:text-2xl">{a}</dt><dd className="text-xs text-muted">{b}</dd></div>
              ))}
            </dl>
          </div>
          <figure className="order-2 border border-white/10 bg-mist md:col-span-2 md:col-start-4 md:row-start-1 md:order-none">
            <Photo src="/img/hero.jpeg" position="object-[50%_34%] scale-[1.22]" alt="Md Mahmud Hasan Bhuiyan" className="aspect-[4/5]" priority />
            <figcaption className="flex flex-wrap justify-between gap-1 p-3 text-xs text-muted"><span>Md Mahmud Hasan Bhuiyan</span><span>Dhanmondi, Dhaka</span></figcaption>
          </figure>
    </section>
  );
}

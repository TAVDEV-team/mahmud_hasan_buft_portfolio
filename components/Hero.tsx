import { wrap, small, Photo } from "./ui";

export default function Hero() {
  return (
    <section className={`${wrap} grid items-center gap-10 md:grid-cols-5`}>
          <div className="md:col-span-3">
            <p className="inline-block border bg-mist px-3 py-1 text-xs uppercase">Apparel Merchandising & Management · Dhaka</p>
            <h1 className="my-5 font-serif text-4xl md:text-5xl">From Raw Yarn to Finished Garment.</h1>
            <p className={`${small} max-w-xl`}>I’m <strong>Md Mahmud Hasan Bhuiyan</strong>, an Apparel Merchandising & Management scholar at BUFT bridging textile sourcing, denim washing, production floor quality control and organizational leadership.</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href="#contact" className="bg-ink px-5 py-3 text-white">Start a Conversation</a>
              <a href="#fieldwork" className="border bg-white px-5 py-3">Explore Factory Fieldwork</a>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t pt-6">
              {[["3.62 CGPA", "BUFT Apparel Merchandising"], ["4 Factories", "Denim, Knitting & Sourcing"], ["5 Roles", "Campus & National Events"]].map(([a, b]) => (
                <div key={a}><dt className="font-serif text-2xl">{a}</dt><dd className="text-xs text-neutral-500">{b}</dd></div>
              ))}
            </dl>
          </div>
          <figure className="border bg-mist md:col-span-2">
            <Photo name="hero" position="object-[50%_40%]" alt="Md Mahmud Hasan Bhuiyan" className="aspect-[4/5]" />
            <figcaption className="flex justify-between p-3 text-xs"><span>Md Mahmud Hasan Bhuiyan</span><span>Dhanmondi, Dhaka</span></figcaption>
          </figure>
        </section>
  );
}

import { wrap, card, small, Photo } from "./ui";

export default function About() {
  return (
    <section id="about" className="bg-mist">
          <div className={`${wrap} grid gap-8 md:grid-cols-2`}>
            <div>
              <p className="text-xs uppercase tracking-widest text-accent">Perspective & craft</p>
              <h2 className="mb-4 font-serif text-4xl">Connecting Buyer Vision with Factory Execution</h2>
              <p className={small}>Great apparel merchandising sits at the intersection of clear communication, material knowledge and production discipline. Through my studies at BGMEA University of Fashion & Technology (BUFT) and factory floor visits across Bangladesh’s garment sector, I focus on how concepts move from sourcing and product development to finishing and buyer delivery.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[["Sourcing & Specs", "Understanding raw materials, accessories and buyer requirement alignment."], ["Production & Finishing", "Hands-on exposure to cutting, sewing, washing treatments and quality checking."]].map(([t, d]) => (
                  <div key={t} className={card}><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p></div>
                ))}
              </div>
            </div>
            <div className="grid content-start gap-4 sm:grid-cols-2">
              {[["/img/talk.jpg", "Industry Presentations", "Communicating supply chain insights and merchandising briefs clearly."], ["/img/desk.jpg", "BUFT Podium", "Representing Apparel Merchandising & Management at BUFT."]].map(([src, t, d]) => (
                <div key={src} className="border border-white/10 bg-surface"><Photo src={src} alt={t} className="aspect-[6/5]" /><div className="p-4"><h3 className="font-semibold">{t}</h3><p className={small}>{d}</p></div></div>
              ))}
            </div>
          </div>
        </section>
  );
}

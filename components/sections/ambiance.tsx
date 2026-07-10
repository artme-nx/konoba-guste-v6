const DETAILS = [
  {
    title: "Kameni zidovi",
    text: "Stare kamene zidine stoje netaknute — pravi dalmatinski štih bez ičeg lažnog ili naknadno dodanog.",
  },
  {
    title: "Uljanice i nošnje",
    text: "Po zidovima stare dalmatinske uljanice, tradicionalne narodne nošnje, ribarski alati i pletene košare — svjedoci vremena.",
  },
  {
    title: "Uličica do mora",
    text: "Terasa se širi u kratku kamenu uličicu starog dijela Vodica, na dohvat ruke od ACI marine i mora.",
  },
];

export function AmbianceSection() {
  return (
    <section id="ambijent" className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-24 md:px-8 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <p className="text-label text-ember">Ambijent</p>
            <h2 className="font-display mt-4 text-3xl leading-tight tracking-[var(--tracking-display)] text-foreground md:text-4xl">
              Stara konoba, živa vatra
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Kamen, drvo i žar — ambijent koji se gradio pola stoljeća, gost
              po gost, večer po večer.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:col-span-7 md:col-start-6">
            <figure className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)] border border-border">
              <img
                src="https://images.unsplash.com/photo-1732114993852-3b15eb6387dc?w=1600&q=80&auto=format&fit=crop"
                alt="Uska kamena uličica stare gradske jezgre, večer, s lampicama nad glavom"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="text-label absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/80 to-transparent px-4 py-3 text-[var(--primitive-color-limestone-100)]">
                Terasa u staroj jezgri Vodica
              </figcaption>
            </figure>

            <figure className="relative aspect-square overflow-hidden rounded-[var(--radius-lg)] border border-border">
              <img
                src="https://images.unsplash.com/photo-1750461325543-a19ecd57b3d7?w=1200&q=80&auto=format&fit=crop"
                alt="Žar i ugljen užareni u roštilju, spreman za pečenje"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>

            <div className="flex flex-col justify-center gap-5 rounded-[var(--radius-lg)] border border-border bg-background p-6">
              {DETAILS.slice(0, 2).map((d) => (
                <div key={d.title}>
                  <p className="font-display text-lg text-foreground">{d.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {d.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-8 md:ml-[calc(4/12*100%+2.5rem)]">
          <p className="text-sm leading-relaxed text-muted-foreground md:max-w-2xl">
            {DETAILS[2].text}
          </p>
        </div>
      </div>
    </section>
  );
}

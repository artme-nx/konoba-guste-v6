const CATEGORIES = [
  {
    no: "01",
    title: "S roštilja",
    items: ["Teleći i juneći odresci", "Mješano meso na žaru", "Ražnjići", "Domaće kobasice"],
  },
  {
    no: "02",
    title: "Dinstano i pečeno",
    items: ["Juneći odrezak dinstan na kapuli", "Pečena svinjetina", "Hamburger iz konobe"],
  },
  {
    no: "03",
    title: "Dalmatinski pladnjevi",
    items: ["Dalmatinski pladanj mesa", "Pršut i sir domaće proizvodnje", "Hladna predjela"],
  },
];

export function MenuSection() {
  return (
    <section id="jelovnik" className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-24 md:px-8 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <p className="text-label text-ember">Jelovnik</p>
            <h2 className="font-display mt-4 text-3xl leading-tight tracking-[var(--tracking-display)] text-foreground md:text-4xl">
              Meso je glavni glumac
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Jednostavne, poštene porcije s roštilja — bez suvišnih uređenja,
              onako kako se peče već pola stoljeća. Za točan jelovnik i
              cijene, nazovite konobu ili navratite.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <figure className="mb-8 aspect-[21/9] overflow-hidden rounded-[var(--radius-lg)] border border-border">
              <img
                src="https://images.unsplash.com/photo-1594196908187-c737b8875150?w=1800&q=80&auto=format&fit=crop"
                alt="Meso na žaru iznad ugljena, plamen i dim"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </figure>

            <ul className="divide-y divide-border border-y border-border">
              {CATEGORIES.map((cat) => (
                <li key={cat.no} className="grid gap-4 py-8 sm:grid-cols-[auto_1fr]">
                  <div className="flex items-baseline gap-3 sm:flex-col sm:items-start sm:gap-1">
                    <span className="text-label text-muted-foreground">{cat.no}</span>
                    <span className="font-display text-2xl text-foreground">{cat.title}</span>
                  </div>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base text-muted-foreground sm:justify-end sm:text-right">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WineSection() {
  return (
    <section id="vino" className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 md:grid-cols-12 md:gap-12 md:px-8 md:py-32">
        <figure className="order-last aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border border-border md:order-first md:col-span-5">
          <img
            src="https://images.unsplash.com/photo-1770902971693-8d638e97a496?w=1400&q=80&auto=format&fit=crop"
            alt="Čaše vina postavljene na stolu za večeru"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </figure>

        <div className="md:col-span-6 md:col-start-7">
          <p className="text-label text-wine">Vinska karta</p>
          <h2 className="font-display mt-4 text-3xl leading-tight tracking-[var(--tracking-display)] text-foreground md:text-4xl">
            Iz obiteljskog vinograda
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            Uz meso s roštilja, konoba Gušte nudi bogatu vinsku kartu domaćih
            i regionalnih etiketa — a dio vina dolazi upravo iz obiteljskog
            vinograda. Čaša crnog vina uz odrezak nije dodatak, nego dio
            iste priče koja traje od 1974.
          </p>
          <div className="mt-8 flex items-center gap-3 text-label text-muted-foreground">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-wine" />
            <span>Obiteljski vinograd — domaća crna i bijela vina</span>
          </div>
        </div>
      </div>
    </section>
  );
}

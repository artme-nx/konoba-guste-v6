const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Konoba+Gu%C5%A1te+Mirka+Zore+bb+Vodice";

export function LocationSection() {
  return (
    <section id="kontakt" className="relative isolate overflow-hidden border-t border-border">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1555990538-7d6f0f0b8f07?w=2000&q=80&auto=format&fit=crop)",
        }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-background/88" />

      <div className="mx-auto max-w-6xl px-4 py-24 md:px-8 md:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <p className="text-label text-ember">Kontakt i lokacija</p>
            <h2 className="font-display mt-4 text-3xl leading-tight tracking-[var(--tracking-display)] text-foreground md:text-4xl">
              Nađite nas uz marinu
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:col-span-7 md:col-start-6">
            <div>
              <p className="text-label text-muted-foreground">Adresa</p>
              <p className="mt-2 text-lg text-foreground">Mirka Zore bb</p>
              <p className="text-lg text-foreground">22211 Vodice, Hrvatska</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Stara gradska jezgra, korak od ACI marine Vodice.
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="text-label mt-4 inline-flex items-center gap-2 text-ember transition-colors duration-(--duration-micro) hover:text-[var(--color-ember-bright)]"
              >
                Otvori u Google Mapama
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M3.959 9.5h11.083m0 0L9.501 3.958M15.042 9.5l-5.541 5.54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div>
              <p className="text-label text-muted-foreground">Rezervacije</p>
              <a
                href="tel:+385983360230"
                className="mt-2 block text-lg text-foreground transition-colors duration-(--duration-micro) hover:text-ember"
              >
                +385 98 336 023
              </a>
              <a
                href="mailto:konoba@email.t-com.hr"
                className="mt-1 block text-lg text-foreground transition-colors duration-(--duration-micro) hover:text-ember"
              >
                konoba@email.t-com.hr
              </a>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Radno vrijeme je sezonsko — za rezervaciju stola i točne
                termine najbolje je nazvati konobu izravno.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

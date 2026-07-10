export function AboutSection() {
  return (
    <section id="povijest" className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 md:grid-cols-12 md:gap-12 md:px-8 md:py-32">
        <div className="md:col-span-4">
          <p className="text-label text-ember">Povijest — od 1974.</p>
          <h2 className="font-display mt-4 text-3xl leading-tight tracking-[var(--tracking-display)] text-foreground md:text-4xl">
            Prvi steakhouse u Dalmaciji
          </h2>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:col-span-7 md:col-start-6 md:text-lg">
          <p>
            Konoba Gušte otvorena je u Vodicama davne 1974. godine — po
            neslužbenom, ali dobro poznatom glasu među gostima i vodičima,
            prva prava steakhouse konoba na cijelom dalmatinskom području.
            Vodi je i danas obitelj po kojoj je konoba i dobila ime — Gušte,
            prepoznatljiv i po tradicionalnoj dalmatinskoj kapi koju nosi.
          </p>
          <p>
            Smještena je u kamenoj kući u staroj gradskoj jezgri Vodica, u
            kratkoj uličici među kamenim pročeljima, samo nekoliko koraka od
            ACI marine. Pola stoljeća poslije, žar u konobi gori jednako kao
            i onda — potpisa se ne mijenja, samo se prenosi dalje.
          </p>
          <p className="text-[var(--foreground)]">
            <span className="text-label text-ember">Gušt</span>{" "}
            — dalmatinska riječ za pravi užitak, uživanje za stolom. Ime koje
            se ne mora objašnjavati onima koji su već sjedili na ovoj terasi.
          </p>
        </div>
      </div>
    </section>
  );
}

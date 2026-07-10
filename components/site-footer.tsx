export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-label text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <span>© {new Date().getFullYear()} Konoba Gušte — Vodice</span>
        <span>Mirka Zore bb, 22211 Vodice · +385 98 336 023</span>
        <a href="#pocetak" className="transition-colors duration-(--duration-micro) hover:text-ember">
          Na vrh ↑
        </a>
      </div>
    </footer>
  );
}

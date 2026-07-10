import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/sections/about";
import { AmbianceSection } from "@/components/sections/ambiance";
import { MenuSection } from "@/components/sections/menu";
import { WineSection } from "@/components/sections/wine";
import { LocationSection } from "@/components/sections/location";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="w-full">
        <HeroSection />
        <AboutSection />
        <AmbianceSection />
        <MenuSection />
        <WineSection />
        <LocationSection />
      </main>
      <SiteFooter />
    </>
  );
}

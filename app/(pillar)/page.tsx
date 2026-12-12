import { About } from "@/app/(pillar)/_components/Work";
import { Hero } from "@/app/(pillar)/_components/Hero";
import { Products } from "@/app/(pillar)/_components/Products";
import { SiteFooter } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="top" className="min-h-screen bg-background">
        <div className="mx-auto max-w-[640px] px-6">
          <Hero />

          <div className="flex flex-col gap-12 pb-12">
            <About />
            <Products />
          </div>

          <SiteFooter />
        </div>
      </main>
    </>
  );
}

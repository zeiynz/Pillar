import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { content } from "@/app/(pillar)/content";

export function Navbar() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 top-4 z-50 mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full border border-border/70 bg-background/75 p-1.5 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/65"
    >
      <a
        href="#top"
        aria-label="Back to top"
        className="flex size-8 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image src="/icon.svg" alt="" width={24} height={24} />
      </a>
      <div className="flex items-center gap-0.5">
        <a
          href="#about"
          className="rounded-full px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          About
        </a>
        <a
          href="#products"
          className="rounded-full px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Products
        </a>
      </div>
      <a
        href={`mailto:${content.profile.email}`}
        className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-primary px-3 text-xs text-primary-foreground transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <span className="hidden sm:inline">Contact</span>
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    </nav>
  );
}

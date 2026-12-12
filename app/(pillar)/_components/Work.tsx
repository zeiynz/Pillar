import { Motion } from "@/app/(pillar)/_components/Motion";
import { content } from "@/app/(pillar)/content";

export function About() {
  return (
    <Motion inView>
      <section id="about" className="scroll-mt-24 grid gap-4 md:grid-cols-[96px_1fr] md:gap-x-8">
        <h2 className="text-sm text-muted-foreground">About</h2>
        <div className="space-y-5">
          {content.about.map((paragraph) => (
            <p key={paragraph} className="text-[15px] leading-7">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
    </Motion>
  );
}
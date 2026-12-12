import { Mail } from "lucide-react";
import Image from "next/image";
import {
  SiInstagram,
  SiThreads,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { Motion } from "@/app/(pillar)/_components/Motion";
import { LocalTime } from "@/app/(pillar)/_components/LocalTime";
import { CopyEmail } from "@/app/(pillar)/_components/CopyEmail";
import { content } from "@/app/(pillar)/content";

const socialIcons = {
  threads: SiThreads,
  instagram: SiInstagram,
  youtube: SiYoutube,
};

export function Hero() {
  return (
    <header className="flex flex-col items-center pt-16 pb-12 text-center">
      <Motion delay={0}>
        <LocalTime />
      </Motion>
      <Motion delay={0.06}>
        <Image
          src="/profile.png"
          alt={`${content.profile.name} profile photo`}
          width={72}
          height={72}
          className="mt-5 size-[72px] rounded-full object-cover"
        />
      </Motion>
      <Motion delay={0.12}>
        <h1 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
          {content.profile.name}
        </h1>
      </Motion>
      <Motion delay={0.18}>
        <p className="mt-2 max-w-[420px] text-base text-muted-foreground">
          {content.profile.tagline}
        </p>
      </Motion>
      <Motion delay={0.24} className="mt-5 flex items-center gap-5">
        {content.socials.map((social) => {
          return (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <SocialIcon icon={social.icon} />
            </a>
          );
        })}
      </Motion>
      <Motion delay={0.30} className="mt-6 flex items-center gap-3">
        <a
          href={`mailto:${content.profile.email}`}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 text-sm text-foreground transition-colors duration-150 hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Mail className="size-4" />
          Contact me
        </a>
        <span className="text-sm text-muted-foreground">or</span>
        <CopyEmail email={content.profile.email} />
      </Motion>
      <Motion delay={0.36}>
        <p className="mt-5 font-sans text-xs uppercase tracking-wider text-muted-foreground">
          {content.profile.location} · {content.profile.coordinates}
        </p>
      </Motion>
    </header>
  );
}

function SocialIcon({
  icon,
}: {
  icon: keyof typeof socialIcons;
}) {
  const Icon = socialIcons[icon];
  return <Icon className="size-5" aria-hidden="true" />;
}
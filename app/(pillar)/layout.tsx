import type { ReactNode } from "react";
import { SmoothScroll } from "@/app/(pillar)/_components/SmoothScroll";

export default function PillarLayout({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      {children}
    </SmoothScroll>
  );
}

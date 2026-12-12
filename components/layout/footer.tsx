
"use client";

import { content } from "@/app/(pillar)/content";
import { useSyncExternalStore } from "react";

function getYear() {
  return new Date().getFullYear();
}

function subscribe(callback: () => void) {
  const interval = setInterval(callback, 60_000);
  return () => clearInterval(interval);
}

function getServerYear() {
  return 2026;
}

function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    getYear,
    getServerYear
  );

  return <>{year}</>;
}

export function SiteFooter() {
  return (
    <footer className="py-16 text-center text-xs text-muted-foreground">
      © <CurrentYear /> {content.profile.name}. All rights reserved.
    </footer>
  );
}
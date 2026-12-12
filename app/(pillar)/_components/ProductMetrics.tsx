"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type ProductMetricCounts = {
  slug: string;
  views: number;
  clicks: number;
};

type MetricEvent = "view" | "click";

function isProductMetricCounts(value: unknown): value is ProductMetricCounts {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const counts = value as Record<string, unknown>;
  return (
    typeof counts.slug === "string" &&
    typeof counts.views === "number" &&
    Number.isSafeInteger(counts.views) &&
    counts.views >= 0 &&
    typeof counts.clicks === "number" &&
    Number.isSafeInteger(counts.clicks) &&
    counts.clicks >= 0
  );
}

async function recordMetric(slug: string, event: MetricEvent, keepalive = false) {
  const response = await fetch("/api/product-metrics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug, event }),
    keepalive,
  });

  if (!response.ok) {
    throw new Error(`Product metric request failed (${response.status}).`);
  }
}

function trackProductClick(slug: string) {
  void recordMetric(slug, "click", true).catch((error: unknown) => {
    console.error("Could not record product click.", error);
  });
}

export function ProductCardLink({
  href,
  slug,
  children,
}: {
  href?: string;
  slug: string;
  children: ReactNode;
}) {
  const cardClassName =
    "flex min-h-20 items-center gap-3 rounded-2xl border border-border bg-background p-2";
  if (!href) {
    return <article className={cardClassName}>{children}</article>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackProductClick(slug)}
      className={`${cardClassName} text-foreground no-underline transition-colors duration-150 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
    >
      {children}
    </a>
  );
}

export function ProductMetrics({ slug }: { slug: string }) {
  const metricRef = useRef<HTMLSpanElement>(null);
  const [counts, setCounts] = useState<ProductMetricCounts | null>(null);
  const [status, setStatus] = useState<
    "loading" | "ready" | "setup-needed" | "unavailable"
  >("loading");
  const hasLoggedError = useRef(false);

  useEffect(() => {
    let active = true;
    let requestPending = false;

    const refreshCounts = async () => {
      if (requestPending) {
        return;
      }

      requestPending = true;
      try {
        const response = await fetch(
          `/api/product-metrics?slug=${encodeURIComponent(slug)}`,
          { cache: "no-store" },
        );
        if (!response.ok) {
          if (response.status === 503 && active) {
            setStatus("setup-needed");
          }
          throw new Error(`Product metrics request failed (${response.status}).`);
        }

        const result: unknown = await response.json();
        if (!isProductMetricCounts(result) || result.slug !== slug) {
          throw new Error("Product metrics response was invalid.");
        }

        if (active) {
          setCounts(result);
          setStatus("ready");
        }
      } catch (error) {
        if (active) {
          setStatus((current) =>
            current === "setup-needed" ? current : "unavailable",
          );
          if (!hasLoggedError.current) {
            console.error("Could not load product metrics.", error);
            hasLoggedError.current = true;
          }
        }
      } finally {
        requestPending = false;
      }
    };

    void refreshCounts();
    const intervalId = window.setInterval(() => {
      void refreshCounts();
    }, 5000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [slug]);

  useEffect(() => {
    const element = metricRef.current;
    if (!element) {
      return;
    }

    let active = true;
    let viewRecorded = false;
    let requestPending = false;
    let observer: IntersectionObserver | null = null;
    const recordView = async () => {
      if (!active || viewRecorded || requestPending) {
        return;
      }

      const sessionKey = `pillar-product-view:${slug}`;
      try {
        if (window.sessionStorage.getItem(sessionKey)) {
          viewRecorded = true;
          observer?.disconnect();
          return;
        }
      } catch (error) {
        console.warn("Could not save product view session state.", error);
      }

      requestPending = true;
      try {
        await recordMetric(slug, "view");
        viewRecorded = true;
        try {
          window.sessionStorage.setItem(sessionKey, "1");
        } catch (error) {
          console.warn("Could not save product view session state.", error);
        }
        observer?.disconnect();
      } catch (error) {
        console.error("Could not record product view.", error);
      } finally {
        requestPending = false;
      }
    };

    if (!("IntersectionObserver" in window)) {
      void recordView();
      return () => {
        active = false;
      };
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void recordView();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(element);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [slug]);

  return (
    <span
      ref={metricRef}
      className="mt-2 block font-sans text-xs text-muted-foreground"
      aria-live="polite"
    >
      {status === "unavailable"
        ? "Views unavailable"
        : status === "setup-needed"
          ? "Configure analytics"
          : counts && status === "ready"
            ? `Views ${counts.views.toLocaleString("en-US")}`
            : "Loading views"}
    </span>
  );
}

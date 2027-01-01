"use client";
import { useEffect, useState, useRef } from "react";
import Script from "next/script";
import Link from "next/link";
import { analytics, publisher, slots } from "@/config/publishing";
import { usePathname } from "next/navigation";

const key = "cv-analytics-v1";
export function Preferences() {
  const [choice, choose] = useState("loading");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      choose(localStorage.getItem(key) || "");
    } catch {
      choose("no");
    }
  }, []);
  function save(value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {}
    if (choice === "yes" && value === "no") {
      Object.assign(window, { ["ga-disable-" + analytics]: true });
      for (const name of document.cookie
        .split(";")
        .map((c) => c.trim().split("=")[0])
        .filter((n) => /^_ga($|_)/.test(n))) {
        for (const suffix of ["", "; Domain=" + location.hostname])
          document.cookie = name + "=; Max-Age=0; Path=/" + suffix;
      }
      location.reload();
      return;
    }
    choose(value);
    setOpen(false);
  }
  if (!analytics) return null;
  return (
    <div className="py-3 text-sm">
      {choice === "yes" && (
        <>
          <Script id="cv-statistics">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config','${analytics}',{cookie_domain:'none',allow_google_signals:false});`}</Script>
          <Script
            src={"https://www.googletagmanager.com/gtag/js?id=" + analytics}
          />
        </>
      )}
      <button className="underline" onClick={() => setOpen(true)}>
        Analytics preferences
      </button>
      {(choice === "" || open) && (
        <section
          aria-label="Analytics preferences"
          className="fixed bottom-4 left-4 right-4 z-50 max-w-lg mx-auto cv-panel text-slate-100 shadow-xl"
        >
          <p>
            Allow Google Analytics cookies to measure page views and visits? You
            can change this in the footer.{" "}
            <Link className="underline" href="/privacy">
              Privacy details
            </Link>
          </p>
          <div className="mt-3 flex gap-3">
            <button className="cv-action" onClick={() => save("no")}>
              Decline
            </button>
            <button className="cv-action" onClick={() => save("yes")}>
              Allow analytics
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
// An external certified CMP must supply the TCF API. Never infer permission from a missing signal.
type Listener = (
  d: {
    listenerId: number;
    eventStatus: string;
    gdprApplies?: boolean;
    purpose?: { consents?: Record<number, boolean> };
    vendor?: { consents?: Record<number, boolean> };
  },
  ok: boolean,
) => void;
export function LessonAd({ kind }: { kind: keyof typeof slots }) {
  const adSlot = slots[kind];
  const [nearby, reveal] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!adSlot || !anchor.current || nearby) return;
    if (!("IntersectionObserver" in window)) {
      reveal(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal(true);
      },
      { rootMargin: "400px" },
    );
    observer.observe(anchor.current);
    return () => observer.disconnect();
  }, [adSlot, nearby]);
  const [allowed, set] = useState(false);
  const ref = useRef<HTMLModElement>(null);
  const path = usePathname();
  useEffect(() => {
    if (!adSlot || !nearby) return;
    const api = (
      window as Window & {
        __tcfapi?: (
          action: string,
          version: number,
          cb: Listener,
          arg?: number,
        ) => void;
      }
    ).__tcfapi;
    if (!api) return;
    let id: number | undefined;
    api("addEventListener", 2, (d, ok) => {
      if (!ok || !d) {
        set(false);
        return;
      }
      id = d.listenerId;
      if (!["tcloaded", "useractioncomplete"].includes(d.eventStatus)) return;
      set(
        d.gdprApplies === false ||
          (d.gdprApplies === true &&
            !!d.vendor?.consents?.[755] &&
            [1, 2, 3, 4, 7, 9, 10].every((i) => d.purpose?.consents?.[i])),
      );
    });
    return () => {
      if (id !== undefined) api("removeEventListener", 2, () => {}, id);
    };
  }, [adSlot, nearby]);
  useEffect(() => {
    if (!allowed || !ref.current || ref.current.dataset.requested) return;
    ref.current.dataset.requested = "1";
    const w = window as Window & { adsbygoogle?: object[] };
    (w.adsbygoogle = w.adsbygoogle || []).push({});
  }, [allowed, path]);
  if (!adSlot) return null;
  if (!nearby || !allowed) return <div ref={anchor} aria-hidden="true" />;
  return (
    <aside key={path} className="my-10 text-center text-xs text-slate-400">
      Advertisement
      <Script
        async
        crossOrigin="anonymous"
        src={
          "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
          publisher
        }
      />
      <ins
        ref={ref}
        className="adsbygoogle block min-h-64"
        data-ad-client={publisher}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

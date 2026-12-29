"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Progressive enhancement: content stays visible if scripts or motion are disabled.
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const header = document.querySelector<HTMLElement>(".site-header");
    let bar = document.querySelector<HTMLElement>(".scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.prepend(bar);
    }

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (bar) bar.style.transform = `scaleX(${pct})`;
      if (!reduced) {
        const heroImg = document.querySelector<HTMLElement>(".hero-art img");
        if (heroImg && y < 900) {
          heroImg.style.transform = `translate3d(0, ${Math.round(y * 0.14)}px, 0) scale(1.04)`;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduced || !("IntersectionObserver" in window)) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(items => {
      for (const item of items) {
        if (item.isIntersecting) {
          item.target.classList.add("is-visible");
          observer.unobserve(item.target);
        }
      }
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.08 });

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      } else {
        el.classList.add("reveal-ready");
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);
  return null;
}

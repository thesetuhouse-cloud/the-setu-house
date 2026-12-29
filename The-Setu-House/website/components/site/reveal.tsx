"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Leave server-rendered content visible, including when scripts or motion are disabled.
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(items => {
      for (const item of items) if (item.isIntersecting) {
        item.target.classList.add("enter");
        observer.unobserve(item.target);
      }
    }, { rootMargin: "0px 0px 30px 0px" });
    document.querySelectorAll("[data-reveal]").forEach(el => {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [path]);
  return null;
}

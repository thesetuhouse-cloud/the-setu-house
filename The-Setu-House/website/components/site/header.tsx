"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Calendar, Menu, X } from "lucide-react";
import { bookHref, isExternalBooking, routes } from "@/lib/site";
import { Wordmark } from "./wordmark";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const head = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!head.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    const desktop = window.matchMedia("(min-width: 961px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);
  return <header ref={head} className="site-header">
    <div className="wrap header-inner">
      <Wordmark />
      <div className="top-actions">
        <a href={bookHref}
          target={isExternalBooking ? "_blank" : undefined}
          rel={isExternalBooking ? "noopener noreferrer" : undefined}
          aria-current={!isExternalBooking && path === bookHref ? "page" : undefined}
          className="button navy compact">
          <Calendar size={18} strokeWidth={1.8} aria-hidden="true" />Discuss requirements
        </a>
        <button className="menu-trigger" type="button" ref={trigger} aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="main-nav" aria-label="Primary" className={open ? "open" : ""}>
        {routes.map(([href, label]) => <a key={href} href={href}
          aria-current={path === href ? "page" : undefined}
          onClick={() => setOpen(false)}>{label}</a>)}
        <a href="/contact" aria-current={path === "/contact" ? "page" : undefined}
          onClick={() => setOpen(false)}>Contact</a>
      </nav>
    </div>
  </header>;
}

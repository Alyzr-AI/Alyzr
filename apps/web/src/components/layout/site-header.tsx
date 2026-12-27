"use client";

import { useEffect, useRef, useState } from "react";
import { ClayActor } from "@/components/clay/clay-actor";
import { ClayLogo } from "@/components/clay/clay-logo";
import { growthCallUrl, homeHref, navLinks } from "@/data/navigation";

/**
 * Header: a bar of clay that gets a little shorter once the page scrolls,
 * a pill slides to the hovered or current link, and on small screens
 * the links move into a full-screen sheet.
 */
export function SiteHeader() {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Floating bar + sliding pill + current-section highlight.
  useEffect(() => {
    const nav = navRef.current;
    const wrap = linksRef.current;
    const pill = pillRef.current;
    if (!nav || !wrap || !pill) return;

    const links = [...wrap.querySelectorAll<HTMLAnchorElement>("a")];
    // On a page of its own (not a home section), that page's link is the resting highlight.
    const pageLink = links.find((a) => !a.hash && a.pathname === location.pathname) ?? null;
    let current: HTMLAnchorElement | null = null;

    const moveTo = (a: HTMLAnchorElement | null) => {
      if (!a) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${a.offsetWidth}px`;
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    const setCurrent = (a: HTMLAnchorElement | null) => {
      current = a;
      links.forEach((l) => l.classList.toggle("is-on", l === current));
      if (!wrap.matches(":hover")) moveTo(current);
    };

    const enterHandlers = links.map((a) => {
      const h = () => moveTo(a);
      a.addEventListener("mouseenter", h);
      a.addEventListener("focus", h);
      return h;
    });
    const onLeave = () => moveTo(current);
    wrap.addEventListener("mouseleave", onLeave);

    const onScroll = () => {
      nav.classList.toggle("is-scrolled", scrollY > 24);
      // near the top no section is current
      if (scrollY < innerHeight * 0.5 && current !== pageLink) setCurrent(pageLink);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => moveTo(current);
    addEventListener("resize", onResize);

    // Link widths change once the web font arrives.
    document.fonts.ready.then(onResize);

    const sections = links.filter((a) => a.hash && a.pathname === location.pathname);
    const targets = sections.map((a) => document.querySelector(a.hash)).filter((t): t is Element => Boolean(t));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setCurrent(sections.find((a) => a.hash === `#${e.target.id}`) ?? null);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));

    return () => {
      links.forEach((a, i) => {
        a.removeEventListener("mouseenter", enterHandlers[i]);
        a.removeEventListener("focus", enterHandlers[i]);
      });
      wrap.removeEventListener("mouseleave", onLeave);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, []);

  // Lock page scroll while the mobile sheet is open; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => {
    // Unlock scroll right away so the anchor jump that follows the click works.
    document.body.style.overflow = "";
    setMenuOpen(false);
  };

  return (
    <header className="nav" ref={navRef}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href={homeHref} aria-label="Alyzr home">
          <ClayLogo />
        </a>
        <nav className="nav__links" aria-label="Main" ref={linksRef}>
          <span className="nav__pill" aria-hidden="true" ref={pillRef} />
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="nav__cta2" href={growthCallUrl}>
          <ClayActor sheet="/assets/clay/perch-headphones.webp" className="nav__friend" wait={14} />
          Start a project
          <span className="nav__arrow" aria-hidden="true">
            <svg viewBox="0 0 12 12">
              <path d="M1 6h8M5 2.5 8.5 6 5 9.5" />
            </svg>
          </span>
        </a>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="sheet"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <div className="sheet" id="sheet" hidden={!menuOpen}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={closeMenu}>
            {l.label}
          </a>
        ))}
        <a className="btn btn--primary" href={growthCallUrl} onClick={closeMenu}>
          Start a project
        </a>
      </div>
    </header>
  );
}

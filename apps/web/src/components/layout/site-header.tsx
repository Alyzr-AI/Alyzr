"use client";

import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { ClayActor } from "@/components/clay/clay-actor";
import { ClayLogo } from "@/components/clay/clay-logo";
import { agentsHref, growthCallUrl, homeHref, navLinks } from "@/data/navigation";
import { AgentsMenu } from "./agents-menu";

const Chevron = () => (
  <svg className="nav__chevron" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 4.5 6 8l3.5-3.5" />
  </svg>
);

/**
 * Header: a bar of clay that gets a little shorter once the page scrolls,
 * a pill slides to the hovered or current link, "Agents" drops down a menu with the four
 * characters, and on small screens the links move into a full-screen sheet.
 */
export function SiteHeader() {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const agentsRef = useRef<HTMLDivElement>(null);
  const agentsButton = useRef<HTMLButtonElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [menuOpen, setMenuOpen] = useState(false);
  const [agentsOpen, setAgentsOpen] = useState(false);
  const [sheetAgents, setSheetAgents] = useState(false);

  // Floating bar + sliding pill + current-section highlight.
  useEffect(() => {
    const nav = navRef.current;
    const wrap = linksRef.current;
    const pill = pillRef.current;
    if (!nav || !wrap || !pill) return;

    // data-nav holds where each one leads; the agents one is a button.
    const links = [...wrap.querySelectorAll<HTMLElement>("[data-nav]")];
    const target = (l: HTMLElement) => new URL(l.dataset.nav ?? "", location.href);
    // On a page of its own (not a home section), that page's link is the resting highlight.
    const pageLink = links.find((l) => !target(l).hash && target(l).pathname === location.pathname) ?? null;
    let current: HTMLElement | null = null;

    const moveTo = (a: HTMLElement | null) => {
      if (!a) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = `${a.offsetWidth}px`;
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    const setCurrent = (a: HTMLElement | null) => {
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

    const sections = links.filter((l) => target(l).hash && target(l).pathname === location.pathname);
    const targets = sections.map((l) => document.querySelector(target(l).hash)).filter((t): t is Element => Boolean(t));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          setCurrent(sections.find((l) => target(l).hash === `#${e.target.id}`) ?? null);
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

  // The agents menu: Escape or a press anywhere else closes it.
  useEffect(() => {
    if (!agentsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAgentsOpen(false);
      agentsButton.current?.focus();
    };
    const onPress = (e: Event) => !agentsRef.current?.contains(e.target as Node) && setAgentsOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onPress);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onPress);
    };
  }, [agentsOpen]);

  // With a mouse it opens by pointing. A short wait forgives a pointer that slips off the edge.
  const pointAgents = (e: PointerEvent, open: boolean) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closing.current);
    if (open) setAgentsOpen(true);
    else closing.current = setTimeout(() => setAgentsOpen(false), 180);
  };
  const leaveAgents = (e: FocusEvent) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setAgentsOpen(false);
  };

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
          {navLinks.map((l) =>
            l.href === agentsHref ? (
              <div key={l.href} className="nav__agents" ref={agentsRef} onPointerEnter={(e) => pointAgents(e, true)} onPointerLeave={(e) => pointAgents(e, false)} onBlur={leaveAgents}>
                <button
                  type="button"
                  ref={agentsButton}
                  data-nav={l.href}
                  aria-expanded={agentsOpen}
                  aria-controls="agents-menu"
                  // Pointing already opened it for a mouse; a click must not close it again.
                  onClick={(e) => setAgentsOpen((o) => (e.nativeEvent as globalThis.PointerEvent).pointerType === "mouse" || !o)}
                >
                  {l.label}
                  <Chevron />
                </button>
                <div className="agents-menu" id="agents-menu" hidden={!agentsOpen}>
                  <AgentsMenu onNavigate={() => setAgentsOpen(false)} />
                </div>
              </div>
            ) : (
              <a key={l.href} href={l.href} data-nav={l.href}>
                {l.label}
              </a>
            ),
          )}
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
        {navLinks.map((l) =>
          l.href === agentsHref ? (
            <div key={l.href} className="sheet__agents">
              <button type="button" aria-expanded={sheetAgents} aria-controls="sheet-agents" onClick={() => setSheetAgents((o) => !o)}>
                {l.label}
                <Chevron />
              </button>
              <div className="agents-menu" id="sheet-agents" hidden={!sheetAgents}>
                <AgentsMenu onNavigate={closeMenu} />
              </div>
            </div>
          ) : (
            <a key={l.href} href={l.href} onClick={closeMenu}>
              {l.label}
            </a>
          ),
        )}
        <a className="btn btn--primary" href={growthCallUrl} onClick={closeMenu}>
          Start a project
        </a>
      </div>
    </header>
  );
}

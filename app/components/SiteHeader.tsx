"use client";

/* Native document links are intentional: they avoid client-router interception in the Sites runtime. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { useEffect, useState } from "react";
import { LanguageSelector, T } from "../i18n";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState({ pathname: "", hash: "" });

  useEffect(() => {
    const readLocation = () => setLocation({ pathname: window.location.pathname, hash: window.location.hash });
    readLocation();
    window.addEventListener("hashchange", readLocation);
    window.addEventListener("popstate", readLocation);
    return () => {
      window.removeEventListener("hashchange", readLocation);
      window.removeEventListener("popstate", readLocation);
    };
  }, []);

  function isActive(href: string) {
    const [pathname, hash] = href.split("#");
    if (hash) return location.pathname === pathname && location.hash === `#${hash}`;
    return location.pathname === href;
  }

  const linkProps = (href: string) => ({
    "aria-current": isActive(href) ? "page" as const : undefined,
    onClick: () => setMenuOpen(false),
  });

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Verneda en familia">
        <span className="brand-mark" aria-hidden="true">
          <i />
          <b>V</b>
        </span>
        <span>
          <strong>Verneda</strong>
          <small><T en="with kids" es="en familia" /></small>
        </span>
      </a>

      <nav id="site-navigation" className={`site-nav ${menuOpen ? "menu-open" : ""}`} aria-label="Main navigation / Navegación principal">
        <a href="/#map" {...linkProps("/#map")}><i aria-hidden="true">🗺️</i> <T en="Map" es="Mapa" /></a>
        <a href="/hikes" {...linkProps("/hikes")}><i aria-hidden="true">🥾</i> <T en="Hikes" es="Rutas" /></a>
        <a href="/#basecamp-escapes" {...linkProps("/#basecamp-escapes")}><i aria-hidden="true">🏕️</i> <T en="Near camp" es="Cerca del camping" /></a>
        <a href="/activities" {...linkProps("/activities")}><i aria-hidden="true">🦦</i> <T en="Other activities" es="Otras actividades" /></a>
        <a href="/morning-runs" {...linkProps("/morning-runs")}><i aria-hidden="true">🏃</i> <T en="Morning runs" es="Carreras matinales" /></a>
        <a href="/trail-quest" {...linkProps("/trail-quest")}><i aria-hidden="true">🧩</i> <T en="Kids’ mazes" es="Laberintos infantiles" /></a>
        <a href="/sources" {...linkProps("/sources")}><i aria-hidden="true">🔗</i> <T en="Sources" es="Fuentes" /></a>
      </nav>

      <div className="header-actions">
        <LanguageSelector />
        <button
          type="button"
          className={`site-menu-toggle ${menuOpen ? "open" : ""}`}
          aria-label={menuOpen ? "Cerrar menú / Close menu" : "Abrir menú / Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true"><i /><i /><i /></span>
          <T en={menuOpen ? "Close" : "Menu"} es={menuOpen ? "Cerrar" : "Menú"} />
        </button>
      </div>
    </header>
  );
}

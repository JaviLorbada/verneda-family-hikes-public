"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import BackpackChecklist from "../components/BackpackChecklist";
import Difficulty from "../components/Difficulty";
import { directionsUrl, driveLabel, hikes, peaks, topHikes, type Effort } from "../data";
import { localizeHike, localizePeak } from "../i18n-data";
import { useLanguage } from "../i18n";

type Filter = "all" | "top" | Effort | "park" | "assisted";

const filters: { id: Filter; en: string; es: string }[] = [
  { id: "all", en: "All 18", es: "Las 18" },
  { id: "top", en: "Top six", es: "Top seis" },
  { id: "gentle", en: "Gentle", es: "Fáciles" },
  { id: "steady", en: "Steady", es: "Moderadas" },
  { id: "stretch", en: "Stretch", es: "Exigentes" },
  { id: "park", en: "National Park", es: "Parque Nacional" },
  { id: "assisted", en: "Lift / taxi", es: "Telesilla / taxi" },
];

const defaultPlan = topHikes.map((hike) => hike.id);

function removeHikeQueryParameter() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("hike")) return;
  url.searchParams.delete("hike");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

export default function HikesExplorer() {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState(defaultPlan);
  const [message, setMessage] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [activeHikeId, setActiveHikeId] = useState<string | null>(null);
  const detailDialogRef = useRef<HTMLDivElement>(null);
  const detailsTriggerRef = useRef<HTMLButtonElement | null>(null);
  const localizedHikes = useMemo(() => hikes.map((hike) => localizeHike(hike, language)), [language]);
  const localizedPeaks = useMemo(() => peaks.map((peak) => localizePeak(peak, language)), [language]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const requestedHike = new URLSearchParams(window.location.search).get("hike");
      if (requestedHike && hikes.some((hike) => hike.id === requestedHike)) {
        setActiveHikeId(requestedHike);
      }

      const saved = window.localStorage.getItem("verneda-six-v2");
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as string[];
          const valid = parsed.filter((id) => hikes.some((hike) => hike.id === id)).slice(0, 6);
          if (valid.length) setPlan(valid);
        } catch {
          // Keep the researched default if old local data cannot be read.
        }
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("verneda-six-v2", JSON.stringify(plan));
  }, [hydrated, plan]);

  const visible = useMemo(() => {
    const term = query.trim().toLocaleLowerCase(language === "es" ? "es" : "en");
    return localizedHikes.filter((hike) => {
      const searchText = [hike.name, hike.place, hike.eyebrow, hike.bestFor].join(" ").toLocaleLowerCase(language === "es" ? "es" : "en");
      const matchesTerm = !term || searchText.includes(term);
      const matchesFilter = filter === "all"
        || (filter === "top" && hike.top)
        || (filter === "park" && hike.area === "park")
        || (filter === "assisted" && (hike.lift || Boolean(hike.assistance)))
        || hike.effort === filter;
      return matchesTerm && matchesFilter;
    });
  }, [filter, language, localizedHikes, query]);

  const activeHike = localizedHikes.find((hike) => hike.id === activeHikeId) ?? null;
  const activePeaks = activeHike ? localizedPeaks.filter((peak) => activeHike.peakIds.includes(peak.id)) : [];

  useEffect(() => {
    if (!activeHikeId) return;

    const dialog = detailDialogRef.current;
    const trigger = detailsTriggerRef.current;
    const focusableSelector = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";
    const focusFrame = window.requestAnimationFrame(() => dialog?.querySelector<HTMLElement>(focusableSelector)?.focus());

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveHikeId(null);
        removeHikeQueryParameter();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
      const first = focusable[0];
      const last = focusable.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.documentElement.classList.add("route-dialog-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.classList.remove("route-dialog-open");
      if (document.contains(trigger)) trigger?.focus();
    };
  }, [activeHikeId]);

  function togglePlan(id: string) {
    setMessage("");
    if (plan.includes(id)) {
      setPlan(plan.filter((item) => item !== id));
      return;
    }
    if (plan.length >= 6) {
      setMessage(language === "es" ? "Ya tienes seis rutas guardadas. Quita una antes de añadir otra." : "You already have six hikes saved. Remove one before adding another.");
      document.getElementById("saved-six")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setPlan([...plan, id]);
  }

  function openDetails(id: string, event: ReactMouseEvent<HTMLButtonElement>) {
    detailsTriggerRef.current = event.currentTarget;
    setActiveHikeId(id);
  }

  function closeDetails() {
    setActiveHikeId(null);
    removeHikeQueryParameter();
  }

  return (
    <>
      <section className="saved-plan" id="saved-six" aria-labelledby="saved-title">
        <div className="saved-plan-head">
          <div><p>{language === "es" ? "Se guarda solo en este dispositivo" : "Saved only on this device"}</p><h2 id="saved-title">{language === "es" ? "Mis seis rutas" : "My six hikes"} <span>{plan.length}/6</span></h2></div>
          <button type="button" onClick={() => { setPlan(defaultPlan); setMessage(language === "es" ? "Ya vuelven a estar las seis recomendadas." : "The recommended six are back."); }}>{language === "es" ? "Volver a las recomendadas" : "Reset to the recommendations"}</button>
        </div>
        <div className="saved-plan-grid" aria-live="polite">
          {Array.from({ length: 6 }, (_, index) => {
            const hike = localizedHikes.find((item) => item.id === plan[index]);
            return hike ? (
              <a href={`#${hike.id}`} className={`saved-day effort-edge-${hike.effort}`} key={`${hike.id}-${index}`}>
                <span>{language === "es" ? "Día" : "Day"} {index + 1}</span><strong>{hike.name}</strong><small>{hike.distance.toLocaleString(language === "es" ? "es-ES" : "en-GB")} km · {hike.duration}</small>
              </a>
            ) : <div className="saved-day saved-day-empty" key={`empty-${index}`}><span>{language === "es" ? "Día" : "Day"} {index + 1}</span><strong>{language === "es" ? "Elige una ruta" : "Choose a hike"}</strong><small>{language === "es" ? "Pulsa “Añadir” más abajo" : "Use “Add” below"}</small></div>;
          })}
        </div>
        {message && <p className="plan-message" role="status">{message}</p>}
      </section>

      <div className="route-filters" aria-label={language === "es" ? "Filtrar rutas" : "Filter hikes"}>
        <div className="filter-buttons" role="group" aria-label={language === "es" ? "Categorías de rutas" : "Hike categories"}>
          {filters.map((option) => (
            <button type="button" key={option.id} className={filter === option.id ? "active" : ""} onClick={() => setFilter(option.id)} aria-pressed={filter === option.id}>{language === "es" ? option.es : option.en}</button>
          ))}
        </div>
        <label className="route-search">
          <span aria-hidden="true">⌕</span>
          <span className="sr-only">{language === "es" ? "Buscar rutas" : "Search hikes"}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={language === "es" ? "Busca lago, bosque, cascada…" : "Search lake, forest, waterfall…"} />
        </label>
      </div>

      <div className="route-result-line"><strong>{visible.length} {language === "es" ? (visible.length === 1 ? "ruta" : "rutas") : `route${visible.length === 1 ? "" : "s"}`}</strong><span>{language === "es" ? "Son cifras para planificar con niños; el track exacto puede variar." : "These are planning figures for a family; the exact track may differ."}</span></div>

      <div className="compact-route-grid">
        {visible.map((hike, index) => {
          const selected = plan.includes(hike.id);
          return (
            <article className={`compact-route effort-card-${hike.effort}`} id={hike.id} key={hike.id}>
              <figure className="compact-route-photo">
                <img src={hike.image.src} alt={hike.image.alt} loading={index < 2 ? "eager" : "lazy"} />
                <span className="route-index">{String(hikes.findIndex((item) => item.id === hike.id) + 1).padStart(2, "0")}</span>
              </figure>

              <div className="compact-route-summary">
                <div className="route-badges"><Difficulty effort={hike.effort} />{hike.top && <span className="top-pick-chip">{language === "es" ? "Top seis" : "Top six"}</span>}{hike.area === "park" && <span className="park-chip static-chip">{language === "es" ? "Parque Nacional" : "National Park"}</span>}</div>
                <p>{hike.place}</p>
                <h2>{hike.name}</h2>
                <span className="compact-route-eyebrow">{hike.eyebrow}</span>

                <div className="compact-metrics" aria-label={language === "es" ? `Datos de ${hike.name}` : `${hike.name} route figures`}>
                  <div><span>{language === "es" ? "Distancia" : "Distance"}</span><strong>{hike.distance.toLocaleString(language === "es" ? "es-ES" : "en-GB")} km</strong></div>
                  <div><span>{language === "es" ? "Desnivel" : "Climb"}</span><strong>+{hike.climb} m</strong></div>
                  <div><span>{language === "es" ? "Andando" : "Walking"}</span><strong>{hike.duration}</strong></div>
                  <div><span>{language === "es" ? "Coche" : "Drive"}</span><strong>{driveLabel(hike.drive, language)}</strong></div>
                </div>

                <div className="compact-route-actions">
                  <button className={`plan-toggle ${selected ? "selected" : ""}`} type="button" onClick={() => togglePlan(hike.id)} aria-pressed={selected}>
                    <i aria-hidden="true">{selected ? "✓" : "+"}</i>{selected ? (language === "es" ? "Guardada" : "Saved") : (language === "es" ? "Añadir a mis seis" : "Add to my six")}
                  </button>
                  <button className="route-detail-open" type="button" onClick={(event) => openDetails(hike.id, event)} aria-haspopup="dialog">
                    <span>{language === "es" ? "Ver detalles" : "View details"}</span><b aria-hidden="true">→</b>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {activeHike && (
        <div className="route-detail-overlay">
          <button className="route-detail-backdrop" type="button" onClick={closeDetails} aria-label={language === "es" ? "Cerrar la ficha de la ruta" : "Close hike details"} />
          <div className="route-detail-dialog" ref={detailDialogRef} role="dialog" aria-modal="true" aria-labelledby="route-detail-title">
            <button className="route-detail-close" type="button" onClick={closeDetails} aria-label={language === "es" ? "Cerrar la ficha de la ruta" : "Close hike details"}>×</button>
            <div className="route-detail-scroll">
              <figure className="route-detail-hero">
                {/* eslint-disable-next-line @next/next/no-img-element -- route photography is externally attributed and supplied as a data asset. */}
                <img src={activeHike.image.src} alt={activeHike.image.alt} />
                <figcaption>
                  <div className="route-badges"><Difficulty effort={activeHike.effort} />{activeHike.top && <span className="top-pick-chip">{language === "es" ? "Top seis" : "Top six"}</span>}{activeHike.area === "park" && <span className="park-chip static-chip">{language === "es" ? "Parque Nacional" : "National Park"}</span>}</div>
                  <p>{activeHike.place}</p>
                  <h2 id="route-detail-title">{activeHike.name}</h2>
                  <span>{activeHike.eyebrow}</span>
                </figcaption>
              </figure>

              <div className="route-detail-body">
                <div className="route-dialog-metrics" aria-label={language === "es" ? `Datos de ${activeHike.name}` : `${activeHike.name} route figures`}>
                  <div><span>{language === "es" ? "Distancia" : "Distance"}</span><strong>{activeHike.distance.toLocaleString(language === "es" ? "es-ES" : "en-GB")} km</strong></div>
                  <div><span>{language === "es" ? "Desnivel" : "Climb"}</span><strong>+{activeHike.climb} m</strong></div>
                  <div><span>{language === "es" ? "Andando" : "Walking"}</span><strong>{activeHike.duration}</strong></div>
                  <div><span>{language === "es" ? "Coche" : "Drive"}</span><strong>{driveLabel(activeHike.drive, language)}</strong></div>
                </div>

                <div className="route-dialog-plan-row">
                  <p><span>{language === "es" ? "Salida completa" : "Whole outing"}</span><strong>{activeHike.dayBudget}</strong></p>
                  <button className={`plan-toggle ${plan.includes(activeHike.id) ? "selected" : ""}`} type="button" onClick={() => togglePlan(activeHike.id)} aria-pressed={plan.includes(activeHike.id)}>
                    <i aria-hidden="true">{plan.includes(activeHike.id) ? "✓" : "+"}</i>{plan.includes(activeHike.id) ? (language === "es" ? "Guardada en mis seis" : "Saved in my six") : (language === "es" ? "Añadir a mis seis" : "Add to my six")}
                  </button>
                </div>

                <div className="route-story-grid">
                  <div className="route-logistics">
                    <div><span>{language === "es" ? "Inicio" : "Start"}</span><p>{activeHike.start}</p></div>
                    <div><span>{language === "es" ? "Final" : "End"}</span><p>{activeHike.finish}</p></div>
                    <div><span>{language === "es" ? "¿Telesilla o taxi?" : "Lift or taxi?"}</span><p><b className={activeHike.lift ? "yes" : "no"}>{activeHike.lift ? (language === "es" ? "Sí" : "Yes") : (language === "es" ? "No" : "No")}</b>{activeHike.assistance ? ` · ${activeHike.assistance}` : ""}</p></div>
                    <div><span>{language === "es" ? "Ideal para" : "Best for"}</span><p><strong>{activeHike.bestFor}</strong></p></div>
                  </div>
                  <div className="family-field-note">
                    <span>{language === "es" ? "Con los niños" : "With the kids"}</span>
                    <p>{activeHike.kidNote}</p>
                    <p><strong>{language === "es" ? "Acceso:" : "Access:"}</strong> {activeHike.accessNote}</p>
                  </div>
                </div>

                {activePeaks.length > 0 && (
                  <div className="visible-peaks"><span>{language === "es" ? "Buscad" : "Look for"}</span>{activePeaks.map((peak) => <a href={`#peak-${peak.id}`} onClick={closeDetails} key={peak.id}>🏔️ {peak.name} <small>{peak.elevation.toLocaleString(language === "es" ? "es-ES" : "en-GB")} m</small></a>)}</div>
                )}

                <div className="route-link-row">
                  <a className="primary-route-link" href={directionsUrl(activeHike.mapDestination)} target="_blank" rel="noreferrer">{language === "es" ? "Cómo llegar ↗" : "Driving directions ↗"}</a>
                  <a href={activeHike.sourceUrl} target="_blank" rel="noreferrer">{activeHike.sourceLabel} ↗</a>
                  {activeHike.trails.map((trail) => <a href={trail.url} target="_blank" rel="noreferrer" key={trail.url}>{trail.label} ↗{trail.note && <small>{trail.note}</small>}</a>)}
                </div>

                <BackpackChecklist hike={activeHike} />

                <a className="compact-photo-credit" href={activeHike.image.creditUrl} target="_blank" rel="noreferrer">{language === "es" ? "Foto" : "Photo"}: {activeHike.image.credit} ↗</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {visible.length === 0 && <div className="no-results"><span>🥾</span><strong>{language === "es" ? "No hay ninguna ruta con esos filtros." : "No hike matches those filters."}</strong><button type="button" onClick={() => { setFilter("all"); setQuery(""); }}>{language === "es" ? "Ver las 18" : "Show all 18"}</button></div>}
    </>
  );
}

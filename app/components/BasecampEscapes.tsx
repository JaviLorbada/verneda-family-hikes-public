"use client";

import { useMemo, useState } from "react";
import { microAdventures, type MicroMode } from "../data";
import { useLanguage } from "../i18n";

type EscapeFilter = "all" | MicroMode;

const filters: Array<{ id: EscapeFilter; icon: string; en: string; es: string }> = [
  { id: "all", icon: "✦", en: "All five", es: "Los cinco" },
  { id: "kids", icon: "🧭", en: "With the kids", es: "Con los niños" },
  { id: "run", icon: "🏃", en: "Short runs", es: "Trote corto" },
  { id: "walk", icon: "🌿", en: "Easy walks", es: "Paseos fáciles" },
];

export default function BasecampEscapes() {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<EscapeFilter>("all");
  const visible = useMemo(
    () => microAdventures.filter((adventure) => filter === "all" || adventure.modes.includes(filter)),
    [filter],
  );

  return (
    <section className="basecamp-escapes" id="basecamp-escapes" aria-labelledby="escape-title">
      <div className="escape-contours" aria-hidden="true"><i /><i /><i /></div>
      <div className="shell">
        <div className="escape-heading">
          <div>
            <p className="eyebrow light">
              <span>{language === "es" ? "Cerca del camping" : "Near camp"}</span>{" "}
              {language === "es" ? "sin coger el coche" : "no car needed"}
            </p>
            <h2 id="escape-title">
              {language === "es" ? <><em>¿Todavía queda energía?</em><br />Salimos andando.</> : <><em>Still have some energy?</em><br />Walk out from camp.</>}
            </h2>
          </div>
          <div className="escape-heading-copy">
            <p>{language === "es"
              ? "Cinco paseos o carreras cortas para antes de desayunar, después de una ruta o para una tarde tranquila. Todos salen de Verneda y vuelven al camping."
              : "Five short walks or runs for before breakfast, after a hike or a quiet afternoon. They all leave from Verneda and finish back at camp."}</p>
            <div className="escape-rule"><span>⛺</span><i /><strong>{language === "es" ? "tienda → sendero → tienda" : "tent → trail → tent"}</strong></div>
          </div>
        </div>

        <div className="escape-filters" role="group" aria-label={language === "es" ? "Filtrar aventuras desde el camping" : "Filter adventures from camp"}>
          {filters.map((option) => (
            <button
              type="button"
              key={option.id}
              className={filter === option.id ? "active" : ""}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              <span aria-hidden="true">{option.icon}</span>{language === "es" ? option.es : option.en}
            </button>
          ))}
        </div>

        <div className="escape-grid" aria-live="polite">
          {visible.map((adventure, index) => (
            <details className="escape-card" key={adventure.id}>
              <summary className="escape-card-summary">
                <span className="escape-card-top">
                  <span className="escape-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="escape-summary-toggle"><span>{language === "es" ? "Ver aventura" : "View adventure"}</span><b aria-hidden="true">+</b></span>
                </span>
                <strong className="escape-card-title">{adventure.name[language]}</strong>
                <span className="escape-quick-metrics">
                  <span><small>{language === "es" ? "Distancia" : "Distance"}</small><strong>{adventure.distance}</strong></span>
                  <span><small>{language === "es" ? "Tiempo" : "Time"}</small><strong>{adventure.walkTime}</strong></span>
                  <span><small>{language === "es" ? "Subida" : "Climb"}</small><strong>+{adventure.climb} m</strong></span>
                </span>
              </summary>

              <div className="escape-card-details">
                <span className="escape-eyebrow">{adventure.eyebrow[language]}</span>
                <div className="escape-mode-icons" aria-label={language === "es" ? "Modalidades" : "Ways to do it"}>
                  {adventure.modes.includes("kids") && <span title={language === "es" ? "Paseo con niños" : "Walk with kids"}>🧭</span>}
                  {adventure.modes.includes("run") && <span title={language === "es" ? "Carrera" : "Run"}>🏃</span>}
                  {adventure.modes.includes("walk") && <span title={language === "es" ? "Paseo" : "Walk"}>🌿</span>}
                </div>
                <p className="escape-detail">{adventure.detail[language]}</p>

                {adventure.runTime && <p className="escape-run-time"><small>{language === "es" ? "Corriendo" : "Running"}</small><strong>{adventure.runTime}</strong></p>}

                <div className="escape-route-line">
                  <span aria-hidden="true">◎</span>
                  <div><small>{language === "es" ? "Salida" : "Start"}</small><strong>{adventure.start[language]}</strong></div>
                  <i aria-hidden="true" />
                  <span aria-hidden="true">⌂</span>
                  <div><small>{language === "es" ? "Final" : "Finish"}</small><strong>{adventure.finish[language]}</strong></div>
                </div>

                <div className="escape-mission">
                  <span aria-hidden="true">💎</span>
                  <p><small>{language === "es" ? "Un juego por el camino" : "A game along the way"}</small><strong>{adventure.mission[language]}</strong></p>
                </div>

                <a href={adventure.sourceUrl} target="_blank" rel="noreferrer">
                  {adventure.sourceLabel[language]} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </details>
          ))}
        </div>

        <div className="escape-safety">
          <span aria-hidden="true">△</span>
          <p><strong>{language === "es" ? "Antes de salir." : "Before setting off."}</strong>{" "}
            {language === "es"
              ? "Preguntad en recepción qué acceso está seco y abierto. Seguid el paseo fluvial o el Camin Reiau, manteneos lejos del agua rápida y no uséis la N-230 como atajo a pie."
              : "Ask reception which access is dry and open. Stay on the riverside walk or Camin Reiau, keep back from fast water and do not use the N-230 as a walking shortcut."}</p>
          <a href="#map">{language === "es" ? "Verlas en el mapa →" : "See them on the map →"}</a>
        </div>
      </div>
    </section>
  );
}

"use client";

import { morningRuns, type MorningRunLevel } from "../data";
import { useLanguage } from "../i18n";

function levelLabel(level: MorningRunLevel, language: "en" | "es") {
  if (level === "easy") return language === "es" ? "Suave" : "Easy";
  if (level === "rolling") return language === "es" ? "Con repechos" : "Rolling";
  return language === "es" ? "Montañera" : "Hilly";
}

export default function MorningRuns() {
  const { language } = useLanguage();

  return (
    <section className="morning-runs" id="morning-runs" aria-labelledby="morning-runs-title">
      <div className="run-contours" aria-hidden="true"><i /><i /><i /></div>
      <div className="shell">
        <header className="morning-runs-header">
          <div>
            <p className="eyebrow">
              <span>{language === "es" ? "Carreras matinales" : "Morning runs"}</span>{" "}
              {language === "es" ? "siete salidas desde la tienda" : "seven routes from the tent"}
            </p>
            <h2 id="morning-runs-title">{language === "es" ? "Carreras matinales" : "Morning runs"}</h2>
          </div>
          <div className="run-intro-copy">
            <p>{language === "es"
              ? "Todas salen por la puerta de Verneda y vuelven al camping. Hay tres bastante suaves, tres con más sendero o repechos y una para despertar las piernas de verdad."
              : "Every route leaves through Verneda’s gate and finishes back at camp. Three are fairly easy, three add rougher trail or rolling climbs, and one properly wakes up the legs."}</p>
            <div className="run-summary" aria-label={language === "es" ? "Resumen de las carreras" : "Run summary"}>
              <span><small>{language === "es" ? "Distancia" : "Distance"}</small><strong>6.5–11.7 km</strong></span>
              <span><small>{language === "es" ? "Desnivel" : "Climb"}</small><strong>+74–393 m</strong></span>
              <span><small>{language === "es" ? "Prioridad" : "Priority"}</small><strong>{language === "es" ? "Sendero" : "Trail first"}</strong></span>
            </div>
          </div>
        </header>

        <div className="run-level-key" aria-label={language === "es" ? "Dificultad de las carreras" : "Run difficulty"}>
          <span><i className="legend-run-easy" /> {language === "es" ? "Suave" : "Easy"}</span>
          <span><i className="legend-run-rolling" /> {language === "es" ? "Con repechos" : "Rolling"}</span>
          <span><i className="legend-run-hilly" /> {language === "es" ? "Montañera" : "Hilly"}</span>
        </div>

        <div className="morning-run-grid">
          {morningRuns.map((run, index) => (
            <article className={`morning-run-card run-card-${run.level}`} id={`morning-run-${run.id}`} key={run.id}>
              <div className="run-card-rail" aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i />
                <b>🏃</b>
              </div>
              <div className="run-card-body">
                <div className="run-card-topline">
                  <p>{run.eyebrow[language]}</p>
                  <div>
                    <span className={`run-level run-level-${run.level}`}>{levelLabel(run.level, language)}</span>
                    {run.planned && <span className="run-planned">{language === "es" ? "Combinación propuesta" : "Planned combination"}</span>}
                  </div>
                </div>
                <h3>{run.name[language]}</h3>
                <p className="run-detail">{run.detail[language]}</p>

                <div className="run-metrics">
                  <span><small>{language === "es" ? "Distancia" : "Distance"}</small><strong>{run.distance.toLocaleString(language === "es" ? "es-ES" : "en-GB")} km</strong></span>
                  <span><small>{language === "es" ? "Subida" : "Climb"}</small><strong>+{run.climb} m</strong></span>
                  <span><small>{language === "es" ? "Corriendo" : "Run time"}</small><strong>{run.runTime}</strong></span>
                  <span><small>{language === "es" ? "Formato" : "Shape"}</small><strong>{run.routeType[language]}</strong></span>
                </div>

                <div className="run-route">
                  <span aria-hidden="true">⛺</span>
                  <div><small>{language === "es" ? "Por dónde va" : "Route line"}</small><strong>{run.route[language]}</strong></div>
                </div>

                <div className="run-terrain">
                  <span><small>{language === "es" ? "Terreno" : "Terrain"}</small><strong>{run.terrain[language]}</strong></span>
                  <span><small>{language === "es" ? "Pin del mapa" : "Map pin"}</small><strong>{run.keyPoint[language]}</strong></span>
                </div>

                <div className="run-source-links">
                  {run.sources.map((source) => (
                    <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>
                      {source.label[language]} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="run-safety-note">
          <span aria-hidden="true">⌁</span>
          <div>
            <strong>{language === "es" ? "Antes de salir medio dormido" : "Before heading out half asleep"}</strong>
            <p>{language === "es"
              ? "Guarda el track sin conexión y pregunta en recepción qué acceso al Camin Reiau está más seco. Las cifras cambian un poco entre relojes y tracks. Evita recortar por la N-230 y, si el sendero está embarrado, vuelve por donde has venido."
              : "Save the track offline and ask reception which Camin Reiau gate is driest. Numbers vary a little between watches and tracks. Do not shortcut on the N-230; if the trail is muddy, simply return the way you came."}</p>
          </div>
          <a href="/sources#practical-sources">{language === "es" ? "Ver todas las fuentes →" : "See every source →"}</a>
        </aside>
      </div>
    </section>
  );
}

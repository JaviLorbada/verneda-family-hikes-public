"use client";

import { directionsUrl, driveLabel, type Hike } from "../data";
import { localizeHike } from "../i18n-data";
import { useLanguage } from "../i18n";
import Difficulty from "./Difficulty";

export default function HikeCard({ hike, priority = false, index }: { hike: Hike; priority?: boolean; index?: number }) {
  const { language } = useLanguage();
  const copy = localizeHike(hike, language);
  const detailsHref = `/hikes?hike=${encodeURIComponent(hike.id)}`;
  return (
    <article className={`hike-card effort-card-${hike.effort}`} id={hike.id}>
      <a className="hike-card-open-area" href={detailsHref} aria-label={language === "es" ? `Abrir los detalles de ${copy.name}` : `Open details for ${copy.name}`} />
      <div className="hike-card-photo">
        <img src={hike.image.src} alt={copy.image.alt} loading={priority ? "eager" : "lazy"} />
        <span className="image-shade" />
        {index !== undefined && <b className="route-rank">{String(index + 1).padStart(2, "0")}</b>}
        <Difficulty effort={hike.effort} />
        {hike.area === "park" && <span className="park-chip">{language === "es" ? "Parque Nacional" : "National Park"}</span>}
      </div>

      <div className="hike-card-copy">
        <p className="card-place">{copy.place}</p>
        <h3>{copy.name}</h3>
        <p className="card-eyebrow">{copy.eyebrow}</p>
        <div className="metric-row" aria-label={language === "es" ? `Datos de ${copy.name}` : `${copy.name} route details`}>
          <span><small>{language === "es" ? "Distancia" : "Distance"}</small><strong>{hike.distance.toLocaleString(language === "es" ? "es-ES" : "en-GB")} km</strong></span>
          <span><small>{language === "es" ? "Subida" : "Up"}</small><strong>+{hike.climb} m</strong></span>
          <span><small>{language === "es" ? "A pie" : "Walk"}</small><strong>{copy.duration}</strong></span>
          <span><small>{language === "es" ? "Coche" : "Drive"}</small><strong>{driveLabel(hike.drive, language)}</strong></span>
        </div>
        <div className="hike-card-footer">
          <span>{hike.lift ? (language === "es" ? "Se puede usar telesilla" : "You can use a chairlift") : copy.assistance ?? (language === "es" ? "Se hace toda a pie" : "Walk the whole route")}</span>
          <div>
            <a className="hike-card-directions" href={directionsUrl(hike.mapDestination)} target="_blank" rel="noreferrer">{language === "es" ? "Cómo llegar ↗" : "Directions ↗"}</a>
            <span className="hike-card-details-label">{language === "es" ? "Ver detalles →" : "See details →"}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

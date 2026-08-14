"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BASECAMP } from "../data";
import { useLanguage } from "../i18n";
import {
  WEATHER_CACHE_KEY,
  WEATHER_CACHE_TTL_MS,
  WEATHER_LINKS,
  fetchWeatherForecast,
  formatForecastDate,
  formatForecastHour,
  formatForecastTimestamp,
  getWeatherViewMode,
  planningNote,
  readCachedForecast,
  weatherDescription,
  weatherIcon,
  windyUrl,
  type ForecastDay,
  type WeatherForecast,
  type WeatherLanguage,
} from "../weather";

type WeatherWidgetProps = {
  variant?: "home" | "compact" | "sidebar";
};

type CacheState = "live" | "fresh" | "stale" | "stale-error";

const copy = {
  es: {
    eyebrow: "Tiempo en el camping",
    homeTitle: "Tres días para decidir sin prisas.",
    compactTitle: "Miramos el tiempo antes de elegir ruta.",
    sidebarTitle: "El tiempo, de un vistazo.",
    intro: "Es la previsión del camping, no de la cima. Para una ruta alta conviene abrir también los avisos y la previsión de montaña.",
    now: "Ahora",
    feels: "sensación",
    wind: "viento",
    gust: "rachas",
    rain: "lluvia",
    maxWind: "viento máx.",
    hikingWindow: "Horas que más nos sirven para caminar",
    apparent: "Sensación",
    uv: "UV máx.",
    updated: "Actualizado",
    cached: "Previsión guardada",
    stale: "Última previsión guardada",
    refreshing: "Actualizando…",
    staleMessage: "Open-Meteo no responde ahora mismo. Te enseño la última previsión que quedó guardada en este dispositivo.",
    errorTitle: "Ahora mismo no podemos cargar la previsión.",
    errorBody: "No pasa nada: antes de elegir ruta puedes mirar AEMET, Meteocat o Windy desde aquí.",
    noHours: "No han llegado las horas de esta franja. Mira el detalle oficial antes de salir.",
    today: "Hoy",
    tomorrow: "Mañana",
    afterTomorrow: "Pasado mañana",
    windy: "Ver más detalle en Windy",
    aemet: "AEMET · Vielha",
    aemetMountain: "AEMET · Pirineo Catalán",
    meteocat: "Meteocat · Pirineo y avisos",
    dataBy: "Datos meteorológicos: Open-Meteo.com",
    transformed: "Valores redondeados y agrupados para esta vista.",
    loading: "Cargando la previsión de Camping Verneda",
    showDetails: "Ver horas y avisos",
    hideDetails: "Ocultar el detalle",
  },
  en: {
    eyebrow: "Weather at the campsite",
    homeTitle: "Three days to choose without rushing.",
    compactTitle: "A quick weather look before choosing a hike.",
    sidebarTitle: "Weather at a glance.",
    intro: "This is the campsite forecast, not the summit forecast. For a high route, open the warnings and mountain forecast too.",
    now: "Now",
    feels: "feels like",
    wind: "wind",
    gust: "gusts",
    rain: "rain",
    maxWind: "max wind",
    hikingWindow: "The hours that matter most for walking",
    apparent: "Feels like",
    uv: "Max UV",
    updated: "Updated",
    cached: "Saved forecast",
    stale: "Last saved forecast",
    refreshing: "Refreshing…",
    staleMessage: "Open-Meteo is not responding just now. Here is the last forecast saved on this device.",
    errorTitle: "We cannot load the forecast just now.",
    errorBody: "That is okay: you can check AEMET, Meteocat or Windy here before choosing a hike.",
    noHours: "Those hourly details did not arrive. Check an official forecast before setting out.",
    today: "Today",
    tomorrow: "Tomorrow",
    afterTomorrow: "Day after tomorrow",
    windy: "See more detail on Windy",
    aemet: "AEMET · Vielha",
    aemetMountain: "AEMET · Catalan Pyrenees",
    meteocat: "Meteocat · Pyrenees and warnings",
    dataBy: "Weather data by Open-Meteo.com",
    transformed: "Values rounded and grouped for this view.",
    loading: "Loading the Camping Verneda forecast",
    showDetails: "Show hours and warnings",
    hideDetails: "Hide the detail",
  },
} as const;

let pendingForecast: Promise<WeatherForecast> | null = null;

function requestForecast(): Promise<WeatherForecast> {
  if (!pendingForecast) {
    pendingForecast = fetchWeatherForecast(fetch, BASECAMP.lat, BASECAMP.lng)
      .finally(() => { pendingForecast = null; });
  }
  return pendingForecast;
}

function round(value: number): number {
  return Math.round(value);
}

function formatPrecipitation(value: number, language: WeatherLanguage): string {
  return value.toLocaleString(language === "es" ? "es-ES" : "en-GB", {
    minimumFractionDigits: value > 0 && value < 1 ? 1 : 0,
    maximumFractionDigits: 1,
  });
}

function dayTitle(index: number, language: WeatherLanguage): string {
  const words = copy[language];
  return index === 0 ? words.today : index === 1 ? words.tomorrow : words.afterTomorrow;
}

function WeatherLinks({ language, error = false }: { language: WeatherLanguage; error?: boolean }) {
  const words = copy[language];
  return (
    <div className={`weather-links ${error ? "weather-links-error" : ""}`} aria-label={language === "es" ? "Previsiones y avisos externos" : "External forecasts and warnings"}>
      <a className="weather-windy-link" href={windyUrl(BASECAMP.lat, BASECAMP.lng)} target="_blank" rel="noopener noreferrer">{words.windy} <span aria-hidden="true">↗</span></a>
      <a href={WEATHER_LINKS.aemetTown} target="_blank" rel="noopener noreferrer">{words.aemet} <span aria-hidden="true">↗</span></a>
      <a href={WEATHER_LINKS.aemetMountain} target="_blank" rel="noopener noreferrer">{words.aemetMountain} <span aria-hidden="true">↗</span></a>
      <a href={WEATHER_LINKS.meteocatPyrenees} target="_blank" rel="noopener noreferrer">{words.meteocat} <span aria-hidden="true">↗</span></a>
    </div>
  );
}

function WeatherSkeleton({ language }: { language: WeatherLanguage }) {
  return (
    <div className="weather-skeleton" role="status" aria-busy="true">
      <span className="sr-only">{copy[language].loading}</span>
      <div className="weather-skeleton-current" />
      <div className="weather-skeleton-days">{Array.from({ length: 3 }, (_, index) => <i key={index} />)}</div>
      <div className="weather-skeleton-hours" />
    </div>
  );
}

function WeatherFailure({ language }: { language: WeatherLanguage }) {
  const words = copy[language];
  return (
    <div className="weather-failure" role="alert">
      <span aria-hidden="true">🌦️</span>
      <div><strong>{words.errorTitle}</strong><p>{words.errorBody}</p></div>
      <WeatherLinks language={language} error />
    </div>
  );
}

function CurrentWeather({ forecast, language }: { forecast: WeatherForecast; language: WeatherLanguage }) {
  const words = copy[language];
  const current = forecast.current;
  return (
    <div className="weather-current" aria-label={`${words.now}: ${weatherDescription(current.weatherCode, language)}, ${round(current.temperature)}°C`}>
      <span className="weather-current-icon" aria-hidden="true">{weatherIcon(current.weatherCode)}</span>
      <div><small>{words.now}</small><strong>{round(current.temperature)}°</strong></div>
      <p>{weatherDescription(current.weatherCode, language)}<br />{words.feels} {round(current.apparentTemperature)}° · {words.wind} {round(current.windSpeed)} km/h{current.windGust !== null ? ` · ${words.gust} ${round(current.windGust)}` : ""}</p>
    </div>
  );
}

function DayCard({
  day,
  index,
  selected,
  expanded,
  language,
  onSelect,
  panelId,
}: {
  day: ForecastDay;
  index: number;
  selected: boolean;
  expanded: boolean;
  language: WeatherLanguage;
  onSelect: () => void;
  panelId: string;
}) {
  const words = copy[language];
  const description = weatherDescription(day.weatherCode, language);
  return (
    <button
      type="button"
      className={`weather-day-card ${selected ? "is-selected" : ""}`}
      aria-expanded={expanded}
      aria-controls={panelId}
      aria-label={`${dayTitle(index, language)}, ${formatForecastDate(day.date, language)}. ${description}. ${round(day.temperatureMax)}° / ${round(day.temperatureMin)}°. ${words.rain} ${round(day.rainProbability)}%.`}
      onClick={onSelect}
    >
      <span className="weather-day-top"><span><strong>{dayTitle(index, language)}</strong><small>{formatForecastDate(day.date, language)}</small></span><i aria-hidden="true">{weatherIcon(day.weatherCode)}</i></span>
      <span className="weather-day-temperature">{round(day.temperatureMax)}° <small>/ {round(day.temperatureMin)}°</small></span>
      <span className="weather-day-metrics">
        <span title={words.rain}>☔ {round(day.rainProbability)}% · {formatPrecipitation(day.precipitation, language)} mm</span>
        <span title={words.maxWind}>↗ {round(day.windSpeedMax)} km/h</span>
      </span>
      <span className="weather-day-note">{planningNote(day, language)}</span>
      <span className="weather-card-arrow" aria-hidden="true">↓</span>
      <span className="sr-only">{description}</span>
    </button>
  );
}

function HourlyForecast({ day, index, language, panelId }: { day: ForecastDay; index: number; language: WeatherLanguage; panelId: string }) {
  const words = copy[language];
  const apparentValues = day.hours.map((hour) => hour.apparentTemperature);
  const apparentMin = apparentValues.length ? round(Math.min(...apparentValues)) : null;
  const apparentMax = apparentValues.length ? round(Math.max(...apparentValues)) : null;

  return (
    <section className="weather-hourly" id={panelId} aria-labelledby={`${panelId}-title`}>
      <div className="weather-hourly-heading">
        <div><small>{words.hikingWindow}</small><strong id={`${panelId}-title`}>{dayTitle(index, language)} · 06:00–20:00</strong></div>
        <span aria-hidden="true">⌁ ▲ ⌁</span>
      </div>
      {day.hours.length ? (
        <div className="weather-hourly-strip" aria-label={language === "es" ? "Previsión por horas; desliza para ver todas" : "Hourly forecast; scroll to see every hour"}>
          {day.hours.map((hour) => (
            <article key={hour.time} aria-label={`${formatForecastHour(hour.time)}, ${weatherDescription(hour.weatherCode, language)}, ${round(hour.temperature)}°, ${words.rain} ${round(hour.rainProbability)}%`}>
              <strong>{formatForecastHour(hour.time)}</strong>
              <span aria-hidden="true">{weatherIcon(hour.weatherCode)}</span>
              <b>{round(hour.temperature)}°</b>
              <small>☔ {round(hour.rainProbability)}%</small>
            </article>
          ))}
        </div>
      ) : <p className="weather-no-hours">{words.noHours}</p>}
      <div className="weather-extra-metrics">
        {apparentMin !== null && apparentMax !== null && <span><small>{words.apparent}</small><strong>{apparentMin}–{apparentMax}°</strong></span>}
        {day.windGustMax !== null && <span><small>{words.gust}</small><strong>{round(day.windGustMax)} km/h</strong></span>}
        {day.uvIndexMax !== null && <span><small>{words.uv}</small><strong>{day.uvIndexMax.toLocaleString(language === "es" ? "es-ES" : "en-GB", { maximumFractionDigits: 1 })}</strong></span>}
      </div>
    </section>
  );
}

export default function WeatherWidget({ variant = "home" }: WeatherWidgetProps) {
  const { language } = useLanguage();
  const words = copy[language];
  const isSidebar = variant === "sidebar";
  const isCompact = variant === "compact";
  const isCollapsible = isSidebar || isCompact;
  const [forecast, setForecast] = useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [cacheState, setCacheState] = useState<CacheState>("live");
  const [selectedDay, setSelectedDay] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(!isCollapsible);
  const dayGridRef = useRef<HTMLDivElement>(null);
  const previousCardRects = useRef<DOMRect[] | null>(null);
  const widgetId = `weather-${variant}`;
  const detailsId = `${widgetId}-details`;

  useEffect(() => {
    let active = true;
    const frame = window.requestAnimationFrame(() => {
      const cached = readCachedForecast(window.localStorage.getItem(WEATHER_CACHE_KEY));
      const cacheAge = cached ? Date.now() - new Date(cached.fetchedAt).getTime() : Number.POSITIVE_INFINITY;

      if (cached) {
        setForecast(cached);
        setCacheState(cacheAge <= WEATHER_CACHE_TTL_MS ? "fresh" : "stale");
        setLoading(cacheAge > WEATHER_CACHE_TTL_MS);
      }

      if (cached && cacheAge <= WEATHER_CACHE_TTL_MS) return;

      requestForecast()
        .then((nextForecast) => {
          if (!active) return;
          window.localStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(nextForecast));
          setForecast(nextForecast);
          setCacheState("live");
          setError(false);
        })
        .catch(() => {
          if (!active) return;
          setError(true);
          if (cached) setCacheState("stale-error");
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const mode = getWeatherViewMode({ forecast, loading, error });
  const selected = forecast?.days[selectedDay] ?? null;
  const updateLabel = forecast
    ? `${cacheState === "live" ? words.updated : cacheState === "fresh" ? words.cached : words.stale} · ${formatForecastTimestamp(forecast.fetchedAt, language)}`
    : "";
  const title = isSidebar ? words.sidebarTitle : variant === "compact" ? words.compactTitle : words.homeTitle;

  useLayoutEffect(() => {
    const previous = previousCardRects.current;
    const grid = dayGridRef.current;
    previousCardRects.current = null;
    if (!isCollapsible || !previous || !grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".weather-day-card"));
    cards.forEach((card, index) => {
      if (isCompact && index > 0) return;
      const before = previous[index];
      if (!before) return;
      const after = card.getBoundingClientRect();
      const translateX = before.left - after.left;
      const translateY = before.top - after.top;
      const scaleX = before.width / after.width;
      const scaleY = before.height / after.height;
      if (Math.abs(translateX) < 1 && Math.abs(translateY) < 1 && Math.abs(scaleX - 1) < 0.01 && Math.abs(scaleY - 1) < 0.01) return;

      card.getAnimations().forEach((animation) => animation.cancel());
      card.animate([
        { transform: `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`, transformOrigin: "top left" },
        { transform: "translate(0, 0) scale(1, 1)", transformOrigin: "top left" },
      ], { duration: 360, easing: "cubic-bezier(0.22, 0.8, 0.2, 1)" });
    });
  }, [detailsOpen, isCollapsible, isCompact]);

  function rememberCardLayout() {
    if (!isCollapsible || !dayGridRef.current) return;
    previousCardRects.current = Array.from(dayGridRef.current.querySelectorAll<HTMLElement>(".weather-day-card"))
      .map((card) => card.getBoundingClientRect());
  }

  function selectDay(index: number) {
    if (isSidebar && !detailsOpen) rememberCardLayout();
    setSelectedDay(index);
    if (isCollapsible) setDetailsOpen(true);
  }

  function toggleDetails() {
    rememberCardLayout();
    if (detailsOpen) setSelectedDay(0);
    setDetailsOpen((open) => !open);
  }

  return (
    <section className={`weather-widget weather-widget-${variant}`} aria-labelledby={`${widgetId}-title`} data-weather-state={mode} data-details-open={detailsOpen}>
      <div className="weather-contours" aria-hidden="true"><i /><i /><span>▲</span><b>☁</b></div>
      <header className="weather-widget-header">
        <div className="weather-heading">
          <p className="eyebrow light"><span>{words.eyebrow}</span> Camping Verneda · Pònt d’Arròs</p>
          <h2 id={`${widgetId}-title`}>{title}</h2>
          <p>{words.intro}</p>
          {forecast && <small className="weather-updated">{updateLabel}{loading ? ` · ${words.refreshing}` : ""}</small>}
        </div>
        {forecast && <CurrentWeather forecast={forecast} language={language} />}
      </header>

      {mode === "loading" && !forecast && <WeatherSkeleton language={language} />}
      {mode === "error" && <WeatherFailure language={language} />}

      {forecast && (
        <>
          {cacheState === "stale-error" && <p className="weather-stale-message" role="status">{words.staleMessage}</p>}
          <div className="weather-day-grid" ref={dayGridRef}>
            {forecast.days.map((day, index) => (
              <DayCard
                day={day}
                index={index}
                selected={selectedDay === index}
                expanded={selectedDay === index && detailsOpen}
                language={language}
                onSelect={() => selectDay(index)}
                panelId={detailsId}
                key={day.date}
              />
            ))}
          </div>
          {isCollapsible && (
            <button
              type="button"
              className="weather-expand-toggle"
              aria-expanded={detailsOpen}
              aria-controls={detailsId}
              onClick={toggleDetails}
            >
              <span>{detailsOpen ? words.hideDetails : words.showDetails}</span>
              <b aria-hidden="true">{detailsOpen ? "↑" : "↓"}</b>
            </button>
          )}
          <div className="weather-widget-details-shell" data-open={detailsOpen} aria-hidden={!detailsOpen}>
            <div className="weather-widget-details" id={detailsId}>
              {selected && <HourlyForecast day={selected} index={selectedDay} language={language} panelId={`${widgetId}-hourly`} />}
              <footer className="weather-widget-footer">
                <WeatherLinks language={language} />
                <p><a href={WEATHER_LINKS.openMeteo} target="_blank" rel="noopener noreferrer">{words.dataBy}</a> · <a href={WEATHER_LINKS.openMeteoLicence} target="_blank" rel="noopener noreferrer">CC BY 4.0</a><small>{words.transformed}</small></p>
              </footer>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

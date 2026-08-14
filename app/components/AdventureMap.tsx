"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LayerGroup, Map as LeafletMap, Marker } from "leaflet";
import {
  BASECAMP,
  activities,
  activityIcons,
  directionsUrl,
  driveLabel,
  hikes,
  microAdventures,
  morningRuns,
  peaks,
  usefulPlaces,
  type ActivityCategory,
  type Effort,
  type MorningRunLevel,
  type UsefulPlaceCategory,
} from "../data";
import { localizeActivity, localizeHike, localizePeak } from "../i18n-data";
import { useLanguage } from "../i18n";

type MapKind = "hike" | "micro" | "run" | "activity" | "food" | "shop" | "peak";
type MapFilter = "all" | MapKind;

type MapItem = {
  id: string;
  name: string;
  place: string;
  kind: MapKind;
  lat: number;
  lng: number;
  icon: string;
  effort?: Effort;
  runLevel?: MorningRunLevel;
  category?: ActivityCategory;
  placeCategory?: UsefulPlaceCategory;
  drive?: number;
  travelLabel: string;
  travelShort: string;
  meta: string;
  href: string;
  external?: boolean;
  directions?: string;
};

const filterOptions: { id: MapFilter; en: string; es: string; icon: string }[] = [
  { id: "all", en: "Everything", es: "Todo", icon: "✦" },
  { id: "micro", en: "Near camp", es: "Cerca del camping", icon: "🧭" },
  { id: "run", en: "Morning runs", es: "Carreras matinales", icon: "🏃" },
  { id: "hike", en: "Hikes", es: "Rutas", icon: "🥾" },
  { id: "activity", en: "Kids’ activities", es: "Actividades", icon: "🛶" },
  { id: "food", en: "Food stops", es: "Dónde comer", icon: "🍴" },
  { id: "shop", en: "Supermarkets", es: "Supermercados", icon: "🛒" },
  { id: "peak", en: "Peaks to spot", es: "Cumbres que veremos", icon: "🏔️" },
];

export default function AdventureMap() {
  const { language } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState<MapFilter>("micro");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const requested = new URLSearchParams(window.location.search).get("map");
      if (filterOptions.some((option) => option.id === requested)) {
        setFilter(requested as MapFilter);
        setSelectedId(null);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const items = useMemo<MapItem[]>(() => {
    const hikeItems = hikes.map((source) => {
      const hike = localizeHike(source, language);
      return {
      id: hike.id,
      name: hike.name,
      place: hike.place,
      kind: "hike" as const,
      lat: hike.lat,
      lng: hike.lng,
      icon: "🥾",
      effort: hike.effort,
      drive: hike.drive,
      travelLabel: `${driveLabel(hike.drive, language)} ${language === "es" ? "desde el camping" : "from camp"}`,
      travelShort: driveLabel(hike.drive, language),
      meta: `${hike.distance.toLocaleString(language === "es" ? "es-ES" : "en-GB")} km · +${hike.climb} m · ${hike.duration}`,
      href: `/hikes?hike=${encodeURIComponent(hike.id)}`,
      directions: directionsUrl(hike.mapDestination),
      };
    });

    const activityItems = activities.map((source) => {
      const activity = localizeActivity(source, language);
      return {
      id: activity.id,
      name: activity.name,
      place: activity.place,
      kind: "activity" as const,
      lat: activity.lat,
      lng: activity.lng,
      icon: activityIcons[activity.category],
      category: activity.category,
      drive: activity.drive,
      travelLabel: `${driveLabel(activity.drive, language)} ${language === "es" ? "desde el camping" : "from camp"}`,
      travelShort: driveLabel(activity.drive, language),
      meta: `${activity.age} · ${activity.duration}`,
      href: `/activities#${activity.id}`,
      directions: directionsUrl(activity.mapDestination),
      };
    });

    const peakItems = peaks.map((source) => {
      const peak = localizePeak(source, language);
      return {
      id: `peak-${peak.id}`,
      name: peak.name,
      place: `${peak.elevation.toLocaleString(language === "es" ? "es-ES" : "en-GB")} m`,
      kind: "peak" as const,
      lat: peak.lat,
      lng: peak.lng,
      icon: "🏔️",
      travelLabel: language === "es" ? "Cumbre que se puede ver desde alguna ruta" : "Peak to spot from a hike",
      travelShort: `${peak.elevation.toLocaleString(language === "es" ? "es-ES" : "en-GB")} m`,
      meta: peak.note,
      href: `/hikes#peak-${peak.id}`,
      };
    });

    const microItems = microAdventures.map((adventure) => ({
      id: `micro-${adventure.id}`,
      name: adventure.name[language],
      place: adventure.eyebrow[language],
      kind: "micro" as const,
      lat: adventure.lat,
      lng: adventure.lng,
      icon: adventure.modes.includes("run") ? "🏃" : "🧭",
      drive: 0,
      travelLabel: language === "es" ? "Andando desde la tienda" : "Walk from your tent",
      travelShort: language === "es" ? "Sin coche" : "No car",
      meta: `${adventure.distance} · +${adventure.climb} m · ${language === "es" ? "a pie" : "walk"} ${adventure.walkTime}${adventure.runTime ? ` · ${language === "es" ? "corriendo" : "run"} ${adventure.runTime}` : ""}`,
      href: adventure.sourceUrl,
      external: true,
    }));

    const runItems = morningRuns.map((run) => ({
      id: `run-${run.id}`,
      name: run.name[language],
      place: run.keyPoint[language],
      kind: "run" as const,
      lat: run.lat,
      lng: run.lng,
      icon: "🏃",
      runLevel: run.level,
      drive: 0,
      travelLabel: language === "es" ? "Sale y vuelve al camping" : "Starts and finishes at camp",
      travelShort: language === "es" ? "Desde Verneda" : "Camp door",
      meta: `${run.distance.toLocaleString(language === "es" ? "es-ES" : "en-GB")} km · +${run.climb} m · ${run.runTime} · ${run.terrain[language]}`,
      href: `/morning-runs#morning-run-${run.id}`,
    }));

    const usefulItems = usefulPlaces.map((place) => ({
      id: `useful-${place.id}`,
      name: place.name,
      place: place.place[language],
      kind: place.category === "shop" ? "shop" as const : "food" as const,
      lat: place.lat,
      lng: place.lng,
      icon: place.category === "shop" ? "🛒" : place.category === "mountain" ? "🥣" : "🍽️",
      placeCategory: place.category,
      drive: place.drive,
      travelLabel: place.travel[language],
      travelShort: place.travelShort[language],
      meta: place.detail[language],
      href: place.sourceUrl,
      external: true,
      directions: place.mapDestination && place.drive > 0 ? directionsUrl(place.mapDestination) : undefined,
    }));

    return [...hikeItems, ...microItems, ...runItems, ...activityItems, ...usefulItems, ...peakItems];
  }, [language]);

  const visibleItems = useMemo(
    () => items
      .filter((item) => filter === "all" || item.kind === filter)
      .sort((a, b) => (a.drive ?? 999) - (b.drive ?? 999)),
    [filter, items],
  );

  useEffect(() => {
    let cancelled = false;

    void import("leaflet").then((L) => {
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        zoomControl: true,
        scrollWheelZoom: false,
        worldCopyJump: true,
      }).setView([BASECAMP.lat, BASECAMP.lng], 11);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      [25000, 50000].forEach((radius, index) => {
        L.circle([BASECAMP.lat, BASECAMP.lng], {
          radius,
          color: "#17392f",
          weight: 1,
          dashArray: index ? "5 7" : undefined,
          opacity: index ? 0.2 : 0.25,
          fillOpacity: index ? 0 : 0.025,
          interactive: false,
        }).addTo(map);
      });

      const baseIcon = L.divIcon({
        className: "map-div-icon",
        html: '<span class="map-symbol base-symbol"><span class="map-symbol-glyph">⛺</span></span>',
        iconSize: [42, 42],
        iconAnchor: [21, 21],
      });
      L.marker([BASECAMP.lat, BASECAMP.lng], { icon: baseIcon, zIndexOffset: 1000 })
        .bindTooltip("BASECAMP", { permanent: true, direction: "top", className: "map-base-label", offset: [0, -18] })
        .bindPopup(`<strong>${BASECAMP.name}</strong><br>${BASECAMP.place}`)
        .addTo(map);

      mapRef.current = map;
      setReady(true);
    });

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready || !mapRef.current) return;
    let cancelled = false;

    void import("leaflet").then((L) => {
      if (cancelled || !mapRef.current) return;
      layerRef.current?.remove();
      const layer = L.layerGroup().addTo(mapRef.current);
      layerRef.current = layer;
      const bounds = L.latLngBounds([[BASECAMP.lat, BASECAMP.lng]]);
      let selectedMarker: Marker | null = null;

      visibleItems.forEach((item) => {
        bounds.extend([item.lat, item.lng]);
        const selected = item.id === selectedId;
        const modifier = item.kind === "hike"
          ? `effort-${item.effort}`
          : item.kind === "activity"
            ? `activity-${item.category}`
            : item.kind === "micro"
              ? "micro-symbol"
              : item.kind === "run"
                ? `run-${item.runLevel}`
                : item.kind === "food"
                  ? `food-${item.placeCategory}`
                  : item.kind === "shop"
                    ? "shop-symbol"
                    : "peak-symbol";
        const icon = L.divIcon({
          className: "map-div-icon",
          html: `<span class="map-symbol ${modifier} ${selected ? "is-selected" : ""}"><span class="map-symbol-glyph">${item.icon}</span></span>`,
          iconSize: [selected ? 46 : 38, selected ? 46 : 38],
          iconAnchor: [selected ? 23 : 19, selected ? 23 : 19],
        });
        const marker = L.marker([item.lat, item.lng], {
          icon,
          zIndexOffset: selected ? 800 : item.kind === "peak" ? 100 : 300,
          title: item.name,
        });

        const popup = document.createElement("div");
        popup.className = "map-popup";
        const eyebrow = document.createElement("span");
        eyebrow.textContent = item.kind === "peak"
          ? `${item.place} · ${language === "es" ? "se ve desde algunas rutas" : "visible from some hikes"}`
          : `${item.travelLabel} · ${item.place}`;
        const title = document.createElement("strong");
        title.textContent = item.name;
        const detail = document.createElement("p");
        detail.textContent = item.meta;
        const links = document.createElement("div");
        const guideLink = document.createElement("a");
        guideLink.href = item.href;
        if (item.external) {
          guideLink.target = "_blank";
          guideLink.rel = "noreferrer";
        }
        guideLink.textContent = item.kind === "peak"
          ? (language === "es" ? "Ver desde qué ruta →" : "See which hike to use →")
          : item.kind === "micro"
            ? (language === "es" ? "Abrir track o fuente ↗" : "Open track or source ↗")
            : item.kind === "run"
              ? (language === "es" ? "Ver la carrera →" : "See the run →")
              : item.kind === "food" || item.kind === "shop"
                ? (language === "es" ? "Comprobar fuente ↗" : "Check source ↗")
                : (language === "es" ? "Ver detalles →" : "See details →");
        links.append(guideLink);
        if (item.directions) {
          const directionLink = document.createElement("a");
          directionLink.href = item.directions;
          directionLink.target = "_blank";
          directionLink.rel = "noreferrer";
          directionLink.textContent = language === "es" ? "Cómo llegar ↗" : "Directions ↗";
          links.append(directionLink);
        }
        popup.append(eyebrow, title, detail, links);

        marker.bindPopup(popup, { closeButton: true, maxWidth: 280 });
        marker.on("click", () => setSelectedId(item.id));
        marker.addTo(layer);

        if (selected) {
          selectedMarker = marker;
          if (item.kind !== "peak") {
            L.polyline(
              [[BASECAMP.lat, BASECAMP.lng], [item.lat, item.lng]],
              { color: "#ef6d42", weight: 2, opacity: 0.72, dashArray: "5 8" },
            ).addTo(layer);
          }
        }
      });

      if (selectedMarker) {
        const marker = selectedMarker as Marker;
        const selected = visibleItems.find((item) => item.id === selectedId);
        const closeKind = selected?.kind === "micro" || selected?.kind === "run" || selected?.kind === "food" || selected?.kind === "shop";
        mapRef.current.flyTo(marker.getLatLng(), Math.max(mapRef.current.getZoom(), closeKind ? 12 : 10), { duration: 0.65 });
        marker.openPopup();
      } else if (visibleItems.length) {
        const maxZoom = filter === "micro" || filter === "run" ? 12 : filter === "food" || filter === "shop" ? 11 : filter === "all" ? 9 : 10;
        mapRef.current.fitBounds(bounds, { padding: [38, 38], maxZoom });
      }
    });

    return () => { cancelled = true; };
  }, [filter, language, ready, selectedId, visibleItems]);

  useEffect(() => {
    if (!isFullscreen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFullscreen(false);
    };

    document.documentElement.classList.add("map-fullscreen-open");
    document.body.classList.add("map-fullscreen-open");
    window.addEventListener("keydown", closeOnEscape);
    const fullscreenButton = fullscreenButtonRef.current;
    const focusFrame = window.requestAnimationFrame(() => fullscreenButton?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", closeOnEscape);
      document.documentElement.classList.remove("map-fullscreen-open");
      document.body.classList.remove("map-fullscreen-open");
      if (document.contains(fullscreenButton)) fullscreenButton?.focus();
    };
  }, [isFullscreen]);

  useEffect(() => {
    if (!ready) return;

    const resizeMap = () => mapRef.current?.invalidateSize({ animate: false });
    const resizeFrame = window.requestAnimationFrame(resizeMap);
    const resizeTimer = window.setTimeout(resizeMap, 240);

    return () => {
      window.cancelAnimationFrame(resizeFrame);
      window.clearTimeout(resizeTimer);
    };
  }, [isFullscreen, ready]);

  function chooseFilter(next: MapFilter) {
    setFilter(next);
    setSelectedId(null);
  }

  return (
    <div className={`map-explorer ${isFullscreen ? "is-fullscreen" : ""}`}>
      <div className="map-toolbar" role="group" aria-label={language === "es" ? "Categorías del mapa" : "Map categories"}>
        {filterOptions.map((option) => (
          <button
            type="button"
            key={option.id}
            onClick={() => chooseFilter(option.id)}
            className={filter === option.id ? "active" : ""}
            aria-pressed={filter === option.id}
          >
            <span aria-hidden="true">{option.icon}</span>{language === "es" ? option.es : option.en}
          </button>
        ))}
      </div>

      <div className="map-layout">
        <div className="map-frame">
          <div ref={containerRef} className="map-canvas" role="application" aria-label={language === "es" ? "Mapa interactivo de rutas, carreras matinales, aventuras sin coche, actividades, comida, supermercados y cumbres alrededor de Camping Verneda" : "Interactive map of hikes, morning runs, no-car adventures, family activities, food, supermarkets and mountain peaks around Camping Verneda"} />
          <button
            ref={fullscreenButtonRef}
            type="button"
            className="map-fullscreen-toggle"
            onClick={() => setIsFullscreen((open) => !open)}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen
              ? (language === "es" ? "Salir de pantalla completa" : "Exit full screen")
              : (language === "es" ? "Ver el mapa a pantalla completa" : "View map full screen")}
          >
            <span aria-hidden="true">{isFullscreen ? "×" : "⛶"}</span>
            <strong>{isFullscreen
              ? (language === "es" ? "Cerrar mapa" : "Close map")
              : (language === "es" ? "Pantalla completa" : "Full screen")}</strong>
          </button>
          <div className="map-legend" aria-label={language === "es" ? "Colores de dificultad" : "Difficulty colours"}>
            {filter === "run" ? <>
              <span><i className="legend-run-easy" /> {language === "es" ? "Suave" : "Easy"}</span>
              <span><i className="legend-run-rolling" /> {language === "es" ? "Con repechos" : "Rolling"}</span>
              <span><i className="legend-run-hilly" /> {language === "es" ? "Montañera" : "Hilly"}</span>
            </> : <>
              <span><i className="legend-gentle" /> {language === "es" ? "Fácil" : "Gentle"}</span>
              <span><i className="legend-steady" /> {language === "es" ? "Moderada" : "Steady"}</span>
              <span><i className="legend-stretch" /> {language === "es" ? "Exigente" : "Stretch"}</span>
              <span><b aria-hidden="true">🏔️</b> {language === "es" ? "Cumbre" : "Peak"}</span>
            </>}
          </div>
        </div>

        <aside className="map-list" aria-label={language === "es" ? "Lugares del mapa" : "Map places"}>
          <div className="map-list-heading">
            <span>{language === "es" ? "Desde Verneda" : "From Verneda"}</span>
            <strong>{visibleItems.length} {language === "es" ? "sitios" : "places"}</strong>
          </div>
          <div className="map-list-scroll">
            {visibleItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`map-list-item kind-${item.kind} ${selectedId === item.id ? "selected" : ""}`}
                onClick={() => setSelectedId(item.id)}
              >
                <span className={`list-symbol ${item.kind === "hike" ? `effort-${item.effort}` : item.kind === "activity" ? `activity-${item.category}` : item.kind === "micro" ? "micro-symbol" : item.kind === "run" ? `run-${item.runLevel}` : item.kind === "food" ? `food-${item.placeCategory}` : item.kind === "shop" ? "shop-symbol" : "peak-symbol"}`} aria-hidden="true"><span className="list-symbol-glyph">{item.icon}</span></span>
                <span><strong>{item.name}</strong><small>{item.place}</small></span>
                <b>{item.travelShort}</b>
              </button>
            ))}
          </div>
          <p>{language === "es" ? "En las carreras, el pin marca un punto clave: todas salen y terminan en Verneda. Los tiempos de coche son aproximados y los círculos de 25 y 50 km son distancias en línea recta." : "For runs, the pin marks a key point: every route starts and finishes at Verneda. Drive times are approximate and the 25 km and 50 km rings show straight-line distance."}</p>
        </aside>
      </div>
      <span className="sr-only" aria-live="polite">{isFullscreen
        ? (language === "es" ? "El mapa está a pantalla completa." : "The map is full screen.")
        : (language === "es" ? "El mapa está en la página." : "The map is in the page.")}</span>
    </div>
  );
}

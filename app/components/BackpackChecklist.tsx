"use client";

import { useEffect, useMemo, useState } from "react";
import type { Hike } from "../data";
import { useLanguage } from "../i18n";

type PackItem = { id: string; icon: string; en: string; es: string };

const coreItems: PackItem[] = [
  { id: "water", icon: "💧", en: "Water bottles", es: "Botellas de agua" },
  { id: "food", icon: "🥪", en: "Picnic + trail snacks", es: "Pícnic y meriendas" },
  { id: "rain", icon: "🌧️", en: "Rain shells", es: "Chaquetas de lluvia" },
  { id: "warm", icon: "🧥", en: "Warm layer", es: "Capa de abrigo" },
  { id: "sun", icon: "🧢", en: "Sun hats + sunscreen", es: "Gorras y protector solar" },
  { id: "aid", icon: "🩹", en: "Mini first-aid kit", es: "Botiquín pequeño" },
  { id: "map", icon: "🗺️", en: "Offline route + charged phone", es: "Ruta sin conexión y móvil cargado" },
  { id: "notebook", icon: "✏️", en: "Explorer notebook + pencil", es: "Cuaderno de explorador y lápiz" },
];

const binoculars: PackItem = { id: "binoculars", icon: "🔭", en: "Binoculars for the peaks", es: "Prismáticos para las cumbres" };
const liftPass: PackItem = { id: "lift", icon: "🎟️", en: "Lift tickets / confirmation", es: "Billetes / confirmación del telesilla" };
const taxi: PackItem = { id: "taxi", icon: "🚕", en: "Taxi or access reservation", es: "Reserva de taxi o acceso" };

export default function BackpackChecklist({ hike }: { hike: Hike }) {
  const { language } = useLanguage();
  const items = useMemo(() => {
    const result = [...coreItems];
    if (hike.peakIds.length) result.splice(6, 0, binoculars);
    if (hike.lift) result.push(liftPass);
    else if (/taxi|4×4|regulated|regulado/i.test(hike.assistance ?? "")) result.push(taxi);
    return result;
  }, [hike.assistance, hike.lift, hike.peakIds.length]);
  const [packed, setPacked] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const storageKey = `verneda-backpack-${hike.id}`;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? "[]") as string[];
        setPacked(saved.filter((id) => items.some((item) => item.id === id)));
      } catch {
        setPacked([]);
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [items, storageKey]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(storageKey, JSON.stringify(packed));
  }, [hydrated, packed, storageKey]);

  function toggle(id: string) {
    setPacked((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  const complete = packed.length === items.length;

  return (
    <details className={`backpack-checklist ${complete ? "complete" : ""}`}>
      <summary className="backpack-head">
        <span className="backpack-illustration" aria-hidden="true">🎒</span>
        <div>
          <small>{language === "es" ? "ANTES DE SALIR" : "BEFORE YOU LEAVE"}</small>
          <strong>{language === "es" ? "Repasamos la mochila" : "Check the backpack"}</strong>
          <p>{complete
            ? (language === "es" ? "Todo listo. Solo falta mirar el tiempo." : "All packed. Just check the weather.")
            : (language === "es" ? `${packed.length} de ${items.length} cosas listas` : `${packed.length} of ${items.length} things packed`)}</p>
        </div>
        <span className="backpack-expand">
          <span className="backpack-expand-closed">{language === "es" ? "Abrir lista" : "Open list"}</span>
          <span className="backpack-expand-open">{language === "es" ? "Ocultar" : "Hide"}</span>
          <i aria-hidden="true">⌄</i>
        </span>
      </summary>
      <div className="backpack-body">
        <div className="backpack-body-toolbar">
          <button type="button" onClick={() => setPacked(complete ? [] : items.map((item) => item.id))}>{complete ? (language === "es" ? "Desmarcar todo" : "Clear all") : (language === "es" ? "Marcar todo" : "Mark all packed")}</button>
        </div>
        <div className="backpack-progress" aria-hidden="true"><i style={{ width: `${(packed.length / items.length) * 100}%` }} /></div>
        <div className="backpack-items">
          {items.map((item) => {
            const checked = packed.includes(item.id);
            return (
              <button type="button" key={item.id} className={checked ? "packed" : ""} onClick={() => toggle(item.id)} aria-pressed={checked}>
                <span aria-hidden="true">{item.icon}</span><strong>{language === "es" ? item.es : item.en}</strong><i aria-hidden="true">{checked ? "✓" : "+"}</i>
              </button>
            );
          })}
        </div>
        <p className="backpack-parent-note">{language === "es" ? "A esto hay que sumar medicación, documentos y cualquier cosa que pida el tiempo o la ruta de ese día." : "Also add medication, documents and anything else needed for that day’s weather and route."}</p>
      </div>
    </details>
  );
}

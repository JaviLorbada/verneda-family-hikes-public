"use client";

import type { Activity, LocalizedText } from "../data";
import { localizeActivity } from "../i18n-data";
import { useLanguage } from "../i18n";

/* Native images preserve the existing Sites asset behavior and markup. */
/* eslint-disable @next/next/no-img-element */

type ActivityImageProps = {
  activity: Activity;
  loading?: "eager" | "lazy";
  showCredit?: boolean;
  altText?: LocalizedText;
};

export default function ActivityImage({ activity, loading = "lazy", showCredit = false, altText }: ActivityImageProps) {
  const { language } = useLanguage();
  const image = localizeActivity(activity, language).image;

  if (!image) return null;

  return (
    <>
      <img src={image.src} alt={altText?.[language] ?? image.alt} loading={loading} />
      {showCredit && (
        <a href={image.creditUrl} target="_blank" rel="noreferrer">
          {language === "es" ? "Foto" : "Photo"}: {image.credit} ↗
        </a>
      )}
    </>
  );
}

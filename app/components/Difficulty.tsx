"use client";

import { effortLabel, type Effort } from "../data";
import { useLanguage } from "../i18n";

export default function Difficulty({ effort, compact = false }: { effort: Effort; compact?: boolean }) {
  const { language } = useLanguage();
  return (
    <span className={`difficulty difficulty-${effort} ${compact ? "difficulty-compact" : ""}`}>
      <i aria-hidden="true" />
      {effortLabel(effort, language)}
    </span>
  );
}

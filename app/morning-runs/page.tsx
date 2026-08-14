import type { Metadata } from "next";
import MorningRuns from "../components/MorningRuns";

export const metadata: Metadata = {
  title: "Carreras matinales desde Camping Verneda",
  description: "Siete recorridos de trail de 6 a 12 km que salen y terminan en Camping Verneda.",
};

export default function MorningRunsPage() {
  return (
    <main>
      <MorningRuns />
    </main>
  );
}

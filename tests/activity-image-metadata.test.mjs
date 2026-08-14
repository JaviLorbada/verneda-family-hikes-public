import assert from "node:assert/strict";
import test from "node:test";

import { activities } from "../app/data.ts";
import { activityHeroImageAlt, localizeActivity } from "../app/i18n-data.ts";

const expectedSpanishMetadata = {
  "aran-keeper": "Ilustración en gouache de ciervos, oso, lobo y un ave de montaña en distintos hábitats pirenaicos",
  "fauna-centre": "Ilustración en gouache de una nutria y fauna amenazada de humedales pirenaicos",
  "torrassa-kayak": "Ilustración en gouache de una familia remando con seguridad en las aguas tranquilas del lago de la Torrassa",
};

async function render(path) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("activity-metadata-test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("keeps activity illustration metadata complete in English and Spanish", () => {
  for (const [id, spanishAlt] of Object.entries(expectedSpanishMetadata)) {
    const source = activities.find((activity) => activity.id === id);
    assert.ok(source?.image, `${id} should have an illustration`);

    const english = localizeActivity(source, "en");
    assert.equal(english.image?.alt, source.image.alt);
    assert.equal(english.image?.credit, "Original project illustration");

    const spanish = localizeActivity(source, "es");
    assert.equal(spanish.image?.alt, spanishAlt);
    assert.equal(spanish.image?.credit, "Ilustración original del proyecto");
  }

  assert.deepEqual(activityHeroImageAlt, {
    en: "Wildlife in a wooded habitat at Aran Park",
    es: "Ilustración en gouache de fauna pirenaica en el hábitat boscoso de Aran Park",
  });
});

test("server-renders the Spanish activity illustration metadata on both pages", async () => {
  const [homeResponse, activitiesResponse] = await Promise.all([render("/"), render("/activities")]);
  assert.equal(homeResponse.status, 200);
  assert.equal(activitiesResponse.status, 200);

  const [home, activityPage] = await Promise.all([homeResponse.text(), activitiesResponse.text()]);
  for (const spanishAlt of Object.values(expectedSpanishMetadata)) {
    assert.match(home, new RegExp(spanishAlt));
    assert.match(activityPage, new RegExp(spanishAlt));
  }
  assert.match(activityPage, new RegExp(activityHeroImageAlt.es));
  assert.match(activityPage, /Foto(?:<!-- -->)?: (?:<!-- -->)?Ilustración original del proyecto/);
});

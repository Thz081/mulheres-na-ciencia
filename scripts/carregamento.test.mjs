import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("quiz e mapa estático não baixam os arquivos 3D", async t => {
  const { page, origem } = await abrirSite(t);
  const js = new Set();
  page.on("request", req => {
    if (req.resourceType() === "script" && req.url().startsWith(origem + "/assets/")) {
      js.add(new URL(req.url()).pathname);
    }
  });
  await page.goto(origem + "/quiz");
  await page.getByText("Pergunta 1 de 10").waitFor();
  const bytes = await page.evaluate(() => performance.getEntriesByType("resource")
    .filter(entry => entry.name.startsWith(location.origin + "/assets/") && entry.name.endsWith(".js"))
    .reduce((total, entry) => total + entry.decodedBodySize, 0));
  t.diagnostic(`JavaScript do quiz sem compressão: ${bytes} bytes`);
  assert.ok(bytes > 0 && bytes < 800000, "O quiz deve carregar menos de 800 kB de JavaScript");
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === "webgl2") return null;
      return getContext.call(this, type, ...args);
    };
  });
  await page.goto(origem + "/universo");
  await page.getByText("Explore as cientistas sem animações.").waitFor();
  assert.ok(js.size > 0);
  assert.ok(![...js].some(path => /three\.module-|InteractiveUniverse-|StarField-/.test(path)));
});

test("o universo interativo cria a cena quando há WebGL", async t => {
  const { page, origem } = await abrirSite(t);
  const suporta = await page.evaluate(() => Boolean(document.createElement("canvas").getContext("webgl2")));
  await page.goto(origem + "/universo");
  if (suporta) {
    await page.locator("canvas").waitFor();
    assert.equal(await page.locator("#loading-screen").count(), 0);
    await page.getByText("Carregando universo...").waitFor({ state: "hidden" });
  } else {
    await page.getByText("Explore as cientistas sem animações.").waitFor();
  }
  t.diagnostic(suporta ? "Mapa 3D" : "Mapa estático");
});

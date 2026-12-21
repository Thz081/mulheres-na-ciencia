import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("movimento reduzido permite explorar todos os perfis sem a cena 3D", async t => {
  const { page, origem } = await abrirSite(t);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(origem + "/");
  const viajar = page.getByRole("button", { name: /EMBARCAR NESSA JORNADA/ }).first();
  await viajar.waitFor();
  assert.equal(await page.locator("canvas").count(), 0);
  await viajar.press("Enter");
  await page.getByText("Explore as cientistas sem animações.").waitFor();
  assert.equal(await page.locator("main li a").count(), 15);
  await page.getByRole("link", { name: /Marie Curie/ }).press("Enter");
  await page.locator("h1").filter({ hasText: "Marie Curie" }).first().waitFor();
  assert.equal(await page.getByText(/Laboratório Noturno/).count(), 0);
});

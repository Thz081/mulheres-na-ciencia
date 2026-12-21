import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("menu em tela baixa fecha com Escape e leva ao quiz sem mouse", async t => {
  const { page, origem } = await abrirSite(t);
  await page.setViewportSize({ width: 360, height: 320 });
  await page.goto(origem + "/cientistas");
  const menu = page.getByRole("button", { name: "Abrir menu" });
  const painel = page.getByRole("dialog", { name: "Navegação" });
  await menu.press("Enter");
  await painel.getByRole("link", { name: "Cientistas" }).waitFor();
  assert.equal(await painel.locator('[aria-current="page"]').innerText(), "Cientistas");
  await page.keyboard.press("Escape");
  await painel.waitFor({ state: "hidden" });
  await page.waitForSelector('button[aria-label="Abrir menu"]:focus');
  await page.keyboard.press("Enter");
  await painel.getByRole("link", { name: "Quiz" }).press("Enter");
  await page.getByText("Pergunta 1 de 10").waitFor();
  await painel.waitFor({ state: "hidden" });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("a órbita circular responde à altitude e permite reiniciar pelo teclado", async t => {
  const { page, origem } = await abrirSite(t);
  await page.setViewportSize({ width: 360, height: 700 });
  await page.goto(origem + "/laboratorio");
  await page.getByRole("button", { name: /Calculadora de Órbita/ }).press("Enter");
  const altura = page.getByRole("slider", { name: /Altitude/ });
  const angulo = page.getByRole("slider", { name: /Ângulo orbital/ });
  await altura.press("End");
  await page.getByText(/6,90 km\/s/).waitFor();
  await altura.press("Home");
  for (let i = 0; i < 4; i++) await altura.press("ArrowRight");
  await page.getByText(/7,67 km\/s.*92,4 min/).waitFor();
  for (let i = 0; i < 18; i++) await angulo.press("ArrowRight");
  const sucesso = page.getByText("Desafio concluído!");
  await sucesso.waitFor();
  await page.getByRole("button", { name: /Reiniciar Cálculo/ }).press("Enter");
  await sucesso.waitFor({ state: "hidden" });
  assert.equal(await altura.inputValue(), "800");
  assert.equal(await angulo.inputValue(), "0");
});

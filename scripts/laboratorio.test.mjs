import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("contador aceita teclado e toque rápido, limpa efeitos e recomeça zerado", async t => {
  const { page, origem } = await abrirSite(t, { hasTouch: true, viewport: { width: 320, height: 740 } });
  await page.goto(origem + "/laboratorio");
  const inicio = page.getByRole("button", { name: "Iniciar", exact: true });
  await inicio.tap();
  const alvo = page.getByRole("button", { name: "Registrar detecção" });
  await alvo.tap();
  await alvo.press("Space");
  for (let i = 0; i < 18; i++) await alvo.press("Enter");
  await page.getByText("20 partículas detectadas").waitFor();
  await page.getByText("Meta de 20 detecções alcançada!").waitFor();
  await page.locator('div[aria-hidden="true"].absolute.pointer-events-none').first().waitFor({ state: "detached" });
  await page.getByRole("button", { name: "Parar", exact: true }).press("Enter");
  await inicio.tap();
  await page.getByText("0 partículas detectadas").waitFor();
});

test("as escolhas do jogo têm estado, retorno por linha e reinício", async t => {
  const { page, origem } = await abrirSite(t, { hasTouch: true, viewport: { width: 320, height: 740 } });
  await page.goto(origem + "/laboratorio");
  await page.getByRole("button", { name: /Montagem do DNA/ }).tap();
  const linhas = page.getByRole("group", { name: /^Linha / });
  await linhas.first().waitFor();
  assert.equal(await linhas.count(), 8);
  const primeira = linhas.first().getByRole("button").first();
  await primeira.tap();
  await page.getByText(/Tente de novo/).waitFor();
  assert.equal(await primeira.getAttribute("aria-pressed"), "true");
  for (const linha of await linhas.all()) {
    for (const opcao of await linha.getByRole("button").all()) {
      await opcao.press("Enter");
      if (await page.getByText(/Correto!|Atividade concluída!/).count()) break;
    }
  }
  await page.getByText("Atividade concluída!").waitFor();
  await page.getByRole("button", { name: "Reiniciar", exact: true }).tap();
  assert.equal(await linhas.locator('[aria-pressed="true"]').count(), 0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

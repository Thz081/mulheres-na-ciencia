import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("o quiz soma os acertos e permite começar de novo", async t => {
  const { page, origem } = await abrirSite(t);
  await page.goto(origem + "/");
  await page.getByRole("heading", { name: "Marie Curie", exact: true }).waitFor();
  await page.goto(origem + "/quiz");

  // A primeira resposta é correta. As nove alternativas A seguintes são incorretas.
  for (let n = 1; n <= 10; n++) {
    await page.getByText(`Pergunta ${n} de 10`, { exact: true }).waitFor();
    const opcao = page.getByRole("button", { name: n === 1 ? /Física e Química/ : /^A\./ }).first();
    if (n > 1) await page.waitForSelector("h2:focus");
    await opcao.press("Enter");
    const aviso = page.getByRole("status").filter({ hasText: "Resposta correta" });
    await aviso.waitFor({ state: "attached" });
    assert.match(await aviso.textContent(), n === 1 ? /Correto! Resposta correta: Física e Química/ : /Incorreto/);
    assert.ok(await opcao.isDisabled());
    await page.getByRole("button", { name: n === 10 ? /Ver Resultado/ : /Próxima/ }).press("Enter");
  }
  await page.locator("h2:focus").filter({ hasText: "Resultado do quiz" }).waitFor();
  await page.getByText("1/10", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Tentar Novamente" }).click();
  await page.getByText("Pergunta 1 de 10").waitFor();
  const primeira = page.getByRole("button", { name: /Física e Química/ });
  await primeira.waitFor();
  assert.ok(await primeira.isEnabled());
  await page.waitForSelector("h2:focus");
  assert.equal(await page.getByText(/Resposta correta/).count(), 0);
  assert.equal(await page.getByText("1/10", { exact: true }).count(), 0);
});

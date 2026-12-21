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
    await opcao.click();
    await page.getByRole("button", { name: n === 10 ? /Ver Resultado/ : /Próxima/ }).click();
  }
  await page.getByText("1/10", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Tentar Novamente" }).click();
  await page.getByText("Pergunta 1 de 10").waitFor();
  const primeira = page.getByRole("button", { name: /Física e Química/ });
  await primeira.waitFor();
  assert.ok(await primeira.isEnabled());
  assert.equal(await page.getByText("1/10", { exact: true }).count(), 0);
});

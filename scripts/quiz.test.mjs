import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";
import { preview } from "vite";

test("o quiz soma os acertos e permite começar de novo", async t => {
  const servidor = await preview({
    preview: { host: "127.0.0.1", port: 0, open: false },
  });
  let browser;
  t.after(async () => {
    await browser?.close();
    await servidor.close();
  });
  browser = await chromium.launch();
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  const origem = "http://127.0.0.1:" + servidor.httpServer.address().port;
  await page.route("**/*", route => {
    return new URL(route.request().url()).origin === origem ? route.continue() : route.abort();
  });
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

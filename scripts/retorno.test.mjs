import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("links antigos levam à galeria ou ao início, com acesso ao código no rodapé", async t => {
  const { page, origem } = await abrirSite(t);
  await page.goto(origem + "/cientistas/perfil-inexistente");
  await page.getByRole("heading", { name: "Cientista não encontrada" }).waitFor();
  await page.getByRole("link", { name: "Ver todas as cientistas" }).press("Enter");
  await page.getByRole("heading", { name: "As Cientistas", exact: true }).waitFor();
  await page.goto(origem + "/endereco-antigo");
  await page.getByRole("heading", { name: "Página não encontrada" }).waitFor();
  await page.getByRole("link", { name: "Voltar ao início" }).press("Enter");
  const codigo = page.getByRole("link", { name: "Código no GitHub" });
  assert.equal(await codigo.getAttribute("href"), "https://github.com/Thz081/mulheres-na-ciencia");
  assert.equal(page.url(), origem + "/");
});

test("os atalhos do rodapé abrem as seções em tela pequena", async t => {
  const { page, origem } = await abrirSite(t);
  const erros = [];
  page.on("pageerror", erro => erros.push(erro.message));
  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [atalho, titulo] of [
    ["Mapa do Universo", "Mapa do Universo"],
    ["Linha do Tempo", "Linha do Tempo"],
    ["Gênero e Ciência", "Gênero & Ciência"],
    ["Laboratório", "Laboratório"],
    ["Todas as Cientistas", "As Cientistas"],
    ["Quiz", /Quiz/i],
  ]) {
    await page.goto(origem + "/");
    await page.locator("footer").getByRole("link", { name: atalho }).press("Enter");
    await page.getByRole("heading", { name: titulo, level: 1 }).waitFor();
  }
  assert.deepEqual(erros, []);
});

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

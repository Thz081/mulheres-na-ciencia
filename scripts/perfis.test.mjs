import assert from "node:assert/strict";
import test from "node:test";
import { abrirSite } from "./site.mjs";

test("as quinze biografias apresentam referências e distinguem as missões a Marte", async t => {
  const { page, origem } = await abrirSite(t);
  const slugs = ["marie-curie","rosalind-franklin","ada-lovelace","katherine-johnson","emmy-noether","lise-meitner","grace-hopper","hedy-lamarr","chien-shiung-wu","dorothy-hodgkin","barbara-mcclintock","vera-rubin","tu-youyou","mae-jemison","cecilia-payne"];
  const fontes = new Set();
  for (const slug of slugs) {
    await page.goto(origem + "/cientistas/" + slug);
    const nome = await page.locator("h1").first().textContent();
    const leitura = page.getByRole("complementary", { name: "Para saber mais" });
    const fonte = leitura.getByRole("link").first();
    assert.ok((await fonte.textContent()).includes(nome.trim()));
    const url = new URL(await fonte.getAttribute("href"));
    assert.equal(url.protocol, "https:");
    fontes.add(url.href);
    if (slug === "rosalind-franklin") {
      assert.equal(url.hostname, "www.esa.int");
      await page.getByText(/rover da missão ExoMars/).waitFor({ state: "attached" });
      assert.match(await leitura.getByRole("link", { name: /Perseverance/ }).getAttribute("href"), /^https:\/\/www\.nasa\.gov\//);
    }
  }
  assert.equal(fontes.size, slugs.length);
});

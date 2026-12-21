import { chromium } from "playwright";
import { preview } from "vite";

export async function abrirSite(t, contexto = {}) {
  const servidor = await preview({
    preview: { host: "127.0.0.1", port: 0, open: false },
  });
  let browser;
  t.after(async () => {
    await browser?.close();
    await servidor.close();
  });
  browser = await chromium.launch();
  const page = await browser.newPage(contexto);
  page.setDefaultTimeout(10000);
  const origem = "http://127.0.0.1:" + servidor.httpServer.address().port;
  await page.route("**/*", route => {
    return new URL(route.request().url()).origin === origem ? route.continue() : route.abort();
  });
  return { page, origem };
}

# Mulheres na Ciência

Site educativo sobre trajetórias de cientistas. A página inicial apresenta a jornada e o menu dá acesso à linha do tempo, ao laboratório e ao quiz.

## Desenvolvimento

Use Node.js 22 e pnpm 10.4.1. Na raiz, rode `pnpm install --frozen-lockfile` e `pnpm dev`. Abra o endereço local indicado pelo Vite. O site utiliza fontes do sistema quando o Google Fonts está indisponível.

A coleta de métricas é opcional. O script só é incluído quando `VITE_ANALYTICS_ENDPOINT` e `VITE_ANALYTICS_WEBSITE_ID` estão configuradas no build.

## Testes e execução local do build

```bash
pnpm check
pnpm build
pnpm exec playwright install --only-shell chromium
pnpm test
pnpm start
```

O teste usa o build gerado e bloqueia pedidos externos. Abre a página inicial, responde às dez perguntas com um acerto, confere o resultado e reinicia. Para reproduzir a execução do Linux da CI, instale o Chromium com a opção adicional `--with-deps`.

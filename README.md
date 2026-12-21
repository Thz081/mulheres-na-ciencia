# Mulheres na Ciência

Como a pesquisa de uma cientista se conecta a uma descoberta que usamos hoje? Explore 15 trajetórias em um mapa estelar feito com Three.js, consulte a linha do tempo ou visite um perfil pelo nome. Cada biografia termina com uma leitura institucional para aprofundar o tema.

A interface usa React, TypeScript e Vite. O servidor Express entrega o build de produção.

## Por onde começar

| Caminho | Experiência |
| --- | --- |
| `/universo` | Explore o mapa 3D ou ative a preferência de movimento reduzido no sistema para navegar pelos 15 links com o teclado. |
| `/cientistas` | Escolha uma biografia. Em `/cientistas/rosalind-franklin`, compare as homenagens e os nomes dos rovers da ESA e da NASA. |
| `/linha-do-tempo` e `/genero-e-ciencia` | Consulte os acontecimentos históricos e as barreiras enfrentadas pelas pesquisadoras. |
| `/laboratorio` | Experimente o contador Geiger, o quebra-cabeça de DNA e a calculadora de órbita. |
| `/quiz` | Responda a dez perguntas, consulte o gabarito comentado de cada uma e reinicie a atividade. |

### Como interpretar a calculadora

Use as setas nos controles de altitude e ângulo. A velocidade circular é `v = √(μ/r)` e o período em segundos é `T = 2πr/v`. O raio orbital soma 6.371 km à altitude e o modelo usa μ de 398.600 km³/s². A 400 km de altitude, espere cerca de 7,67 km/s e 92,4 minutos. O ângulo altera apenas a posição no círculo. A ilustração está fora de escala e o cálculo ignora o arrasto atmosférico.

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

Os testes em `scripts/*.test.mjs` servem o build pelo Vite Preview em uma porta local e bloqueiam requisições externas. Depois de qualquer alteração no site, gere o build novamente antes de testar. Para reproduzir o Linux da CI, acrescente `--with-deps` à instalação do Chromium.

As jornadas cobrem toque e teclado no contador e no jogo de letras em telas de 320 px, teclado e foco no menu móvel, quiz, biografias, desafio orbital, mapa com movimento reduzido, retorno de links inválidos e atalhos do rodapé. A verificação dos links de referência confere o HTML local. A disponibilidade dos sites externos e a experiência com leitores de tela precisam de validação à parte.

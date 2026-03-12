# Mulheres na Ciência — Filosofia de Design

## Abordagem Escolhida: "Cosmos Noir — Descoberta Luminosa"

### Design Movement
**Cosmic Brutalism encontra Art Nouveau Espacial** — a brutalidade do cosmos (vazio, escuridão, imensidão) contrastada com a beleza orgânica das descobertas científicas. Cada cientista é uma estrela que perfura a escuridão.

### Core Principles
1. **Escuridão como tela** — O fundo #000000/#0A0A1A não é ausência, é palco. Cada elemento luminoso ganha poder pelo contraste.
2. **Luz como narrativa** — Cada cientista tem sua cor de brilho (glowColor) que conta sua história — azul radioativo para Marie, roxo de DNA para Rosalind.
3. **Movimento como descoberta** — Animações não são decoração, são revelação. Elementos surgem como descobertas científicas: gradualmente, com resistência, e então com impacto.
4. **Tipografia como monumento** — Títulos enormes, quase brutais, em Space Grotesk. Texto como escultura.

### Color Philosophy
- **Fundo**: #000000 e #0A0A1A — o universo antes da luz
- **Primário**: #FFFFFF — a verdade científica, pura
- **Azul Rádio**: #00BFFF — Marie Curie, radioatividade, descoberta
- **Dourado Nobel**: #F59E0B — conquistas, prêmios, legado
- **Roxo DNA**: #A855F7 — Rosalind Franklin, vida, estrutura
- **Vermelho Barreira**: #EF4444 — discriminação, injustiça, resistência

### Layout Paradigm
**Scroll como viagem espacial** — cada seção é uma "parada" no universo. Não há grid convencional. Layouts assimétricos, texto que "flutua" sobre fundos estelares, elementos que entram de ângulos inesperados como meteoritos.

### Signature Elements
1. **Partículas de luz** — micro-pontos brancos/coloridos flutuando em todo o site
2. **Glow halos** — cada elemento importante tem um halo de luz da cor temática
3. **Texto revelado** — palavras que aparecem letra por letra ou com blur-in, como se estivessem sendo descobertas

### Interaction Philosophy
Cada interação deve parecer uma descoberta científica: resistência inicial, depois revelação. Hover não é imediato — há uma micro-pausa antes do glow aparecer, simulando o momento antes de uma descoberta.

### Animation
- **Entrada**: fade-in com blur (de desfocado para nítido) + translate-y (de baixo para cima)
- **Hover**: glow que se expande lentamente, não instantaneamente
- **Scroll**: elementos que "acordam" ao entrar no viewport (GSAP ScrollTrigger)
- **Transição de página**: Warp speed — raios de luz partindo do centro

### Typography System
- **Display/Hero**: Space Grotesk 700-900 — monumentos tipográficos
- **Body**: Inter 400/500 — legibilidade, ciência precisa
- **Dados/Código**: JetBrains Mono — números científicos, datas, fórmulas
- **Hierarquia**: Contraste extremo entre tamanhos (12px vs 120px)

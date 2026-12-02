---
name: Organo Pará
description: Identidade visual para a presença institucional da Organo Pará.
colors:
  forest: "#142c09"
  forest-deep: "#10260a"
  orange: "#ff900b"
  orange-hover: "#ffac38"
  ink: "#182e10"
  button-ink: "#312005"
  body-ink: "#171914"
  field-ink: "#262d20"
  paper: "#fcfcfa"
  white: "#ffffff"
  footer: "#172f15"
typography:
  display:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(2rem, 3.65vw, 2.75rem)"
    fontWeight: 780
    lineHeight: 1.12
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(1.5rem, 3.05vw, 2.25rem)"
    fontWeight: 780
    lineHeight: 1.12
    letterSpacing: "-.033em"
  title:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(1.125rem, 1.86vw, 1.375rem)"
    fontWeight: 780
    lineHeight: 1.2
    letterSpacing: "-.028em"
  body:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.45
  button:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(.875rem, 1.3vw, 1rem)"
    fontWeight: 780
    lineHeight: 1.18
  button-header:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(.8125rem, 1.14vw, 1rem)"
    fontWeight: 780
    lineHeight: 1.18
  navigation:
    fontFamily: "Montserrat Variable, Montserrat, sans-serif"
    fontSize: "clamp(.8125rem, 1.14vw, 1rem)"
    fontWeight: 740
  display-mobile:
    fontSize: "clamp(1.75rem, 5.65vw, 2.125rem)"
    fontWeight: 780
    lineHeight: 1.12
  hero-intro:
    fontSize: "clamp(1rem, 1.5vw, 1.125rem)"
    lineHeight: 1.5
  section-intro:
    fontSize: "clamp(1rem, 1.45vw, 1.125rem)"
    lineHeight: 1.5
  solution-tagline:
    fontSize: "clamp(1.125rem, 2.05vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.2
  metric:
    fontSize: "clamp(1.1875rem, 2.2vw, 1.75rem)"
    fontWeight: 790
    lineHeight: 1.1
  article-title:
    fontSize: "clamp(1.0625rem, 1.65vw, 1.25rem)"
    fontWeight: 780
    lineHeight: 1.2
rounded:
  surface: "17px"
  field: "10px"
  button: ".78em"
  circle: "50%"
spacing:
  gutter: "5%"
  section: "clamp(2.6rem, 4.5vw, 4.2rem)"
  grid: "clamp(1.05rem, 2.4vw, 2rem)"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.button-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: ".67em .95em"
  button-primary-hover:
    backgroundColor: "{colors.orange-hover}"
  button-header:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.button-ink}"
    typography: "{typography.button-header}"
    rounded: "{rounded.button}"
    padding: ".67em .95em"
  navigation:
    textColor: "{colors.paper}"
    typography: "{typography.navigation}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.field-ink}"
    rounded: "{rounded.field}"
    padding: ".65em .9em"
  photo-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
  facility-preview:
    backgroundColor: "{colors.forest-deep}"
    rounded: "{rounded.surface}"
---

# Sistema visual Organo Pará

## Overview

**Creative North Star: "Solo rico. Natureza viva."**

A paisagem amazônica dá escala à página. As fotografias aproximam a operação, o solo e o cultivo, enquanto as faixas claras abrem espaço para a leitura. A marca aparece em branco sobre o fundo verde na abertura e no rodapé.

**Key Characteristics:**

- Fotografia de floresta na abertura e no contato.
- Alternância de verde profundo e papel claro.
- Chamadas laranja e cartões com imagens de ponta a ponta.

## Colors

### Primary

- **Laranja vivo** concentra as ações principais e sublinha os cartões fotográficos. No botão, o rótulo usa texto escuro e o fundo clareia ao passar o ponteiro.

### Secondary

- **Verde floresta** sustenta as faixas escuras. Seu tom mais profundo serve de fundo para a prévia fotográfica e o verde do rodapé fecha a página.

### Neutral

- **Papel claro** é o fundo das faixas de leitura e a cor do texto sobre verde. **Branco** preenche cartões e campos.
- **Verde tinta** marca títulos, ícones contornados e o texto principal sobre fundos claros. As descrições em papel usam o tom quase preto definido em `body-ink`.

## Typography

A Montserrat Variable atende a toda a hierarquia. Títulos e rótulos de ação usam peso 780. O título de abertura tem entrelinha mais curta e o corpo usa peso 500. Os indicadores combinam algarismos tabulares em destaque com legendas de peso mais leve.

## Layout

As faixas ocupam toda a largura e o conteúdo fica centralizado em até 1280 px, com margens laterais de 5% enquanto o limite permite. A abertura coloca o texto à esquerda e o player de vídeo à direita. As grades de cartões usam três colunas. O feed do Instagram segue o layout configurado no Elfsight.

Até 980 px, o menu recolhe. Até 760 px, a abertura e o contato passam a uma coluna. Os cartões passam a uma coluna até 600 px. Até 460 px, as ações principais ocupam a largura disponível.

## Elevation & Depth

A fotografia ganha um degradê verde atrás do texto e junto à base das faixas. Cartões brancos usam uma sombra difusa. O cartão de artigo ganha uma sombra mais forte ao passar o ponteiro. O diálogo usa uma sombra mais ampla e escurece a página ao fundo.

## Shapes

O raio de 17 px une cartões, player de vídeo, formulário e diálogos. As imagens dos cartões seguem o recorte dos cantos. Arcos finos recortados enquadram as faixas verdes e folhagens ocupam o canto superior das faixas claras.

## Components

- **Botões.** Rótulo escuro, fundo laranja, altura mínima de 48 px e contorno de foco visível. A variante compacta do cabeçalho tem altura mínima de 42 px.
- **Cartões.** Nos cartões institucionais, um ícone de traço fino antecede o título. Nos cartões de produto e artigo, a foto cobre toda a largura e um traço laranja encerra o bloco de texto. O título do artigo recebe sublinhado ao passar o ponteiro.
- **Campos.** Fundo branco, contorno fino e altura mínima de 44 px. O painel verde translúcido reúne os campos e a ação de cotação.
- **Navegação.** Marca branca acompanhada de links claros e ação laranja. O ponteiro revela sublinhado nos links. Em telas estreitas, um botão quadrado abre o menu sobre a página.
- **Vídeo de abertura.** Player do Drive incorporado ao destaque, com proporção de 16:9 e altura mínima de 300 px para acomodar os controles em telas estreitas.

## Do's and Don'ts

- **Do** usar a sobreposição verde para preservar a leitura do texto claro sobre a floresta.
- **Do** reservar o laranja para chamadas de ação e os traços de destaque nos cartões.

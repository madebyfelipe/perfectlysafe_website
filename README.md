# Perfeitamente Seguro: site

Página do jogo [Perfeitamente Seguro](https://perfectlysafe.madebyfelipe.com.br) (em inglês, *Perfectly Safe*). HTML, CSS e JavaScript puros, sem build, sobre o design system do jogo, o SIS 1993.

No ar, este site fica na raiz do domínio. O jogo abre em `/jogar/` e o devlog em `/devlog/`; os dois saem do repositório do jogo, não deste.

## Ver no computador

```bash
python -m http.server 8093
```

Abra `http://127.0.0.1:8093/`. Os botões de jogar e do devlog só funcionam no ar.

## Onde mexer

| Quero mudar | Abra |
| --- | --- |
| Versão, links, falas do Hélio, espécies, galeria, novidades | `textos.js` |
| Texto em português da página | `index.html` |
| Texto em inglês | bloco `EN` do `textos.js` |
| Comportamento (idioma, menus, galeria, catálogo) | `app.js` |
| Aparência | `styles.css` (página) e `sis/` (design system) |

### Saiu versão nova

1. Troque `VERSAO` no alto do `textos.js`. O número muda na página inteira.
2. Ponha a novidade no alto de `DEVLOG`, nos dois idiomas, e tire a mais antiga.
3. Se a cara do jogo mudou, troque as fotos em `assets/galeria/`: `nome-pt.webp`, `nome-en.webp` e as miniaturas em `mini/`.

### Imagens

O jogo desenha cada ponto em 2x2. Salve as fotos em WebP sem perda, em 1920x1080: elas ficam com 130 a 220 KB. No CSS, amplie só em escala inteira para o ponto não borrar.

## Atalhos

`1` `2` `3` trocam as cores, `D` e `N` trocam dia e noite, `T` liga a tela de tubo, `M` liga os sons e `F1` abre o Sobre.

## Créditos

- Trailer: "Into The Wilds" e "Simulacra", de Scott Buckley, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Sons: vêm do jogo, com licença de uso dentro dele. Não reaproveite os arquivos em outro projeto.
- Letras: Inter Tight e Jersey 15 (SIL OFL 1.1).
- Marca, personagens e imagens: Felipe Silva. Todos os direitos reservados.

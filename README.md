# Perfeitamente Seguro / Perfectly Safe — Website

Página oficial do jogo **Perfeitamente Seguro** (*Perfectly Safe*), construída sobre o design system **SIS 1993** em português (PT-BR) e inglês (EN).

## Destaques

- **Hero sobre o parque vivo:** janela arrastável pelo contorno (`SIS.arrasta`), logo clicável com os 5 sabores de sorvete, Hélio interativo com falas oficiais (`SIS.fala`), placa **HORAS SEM ACIDENTE** (`Registrar` / `Arquivar`) e barra de ferramentas SIS 1993 com alternância Dia/Noite.
- **Bilíngue (PT-BR e EN):** bandeiras pixeladas na barra superior e menu `Idioma / Language`, sincronizado com `localStorage` (`ps-lingua`).
- **3 esquemas de cores oficiais:** Padrão, Sorveteria e Lanchonete (teclas `1`, `2`, `3`), modo Dia/Noite (`D`/`N`), tela de tubo CRT (`T`) e sons reais extraídos do jogo (`M`).
- **Conteúdo direto e enxuto:** galeria com 8 capturas reais e lightbox, 4 pilares visuais do jogo, catálogo interativo das 13 espécies compráveis + pterossauro, resumo da demo `v0.4.5`, últimas versões do devlog, Ko-fi e links oficiais.

## Como rodar localmente

Site estático puro (HTML, CSS e JS, sem build):

```bash
python -m http.server 8093
```

Acesse `http://127.0.0.1:8093/`.

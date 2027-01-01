# Engsoft7 — Portal institucional

[![Site oficial](https://img.shields.io/badge/Site-engsoft7.com.br-111827?logo=googlechrome&logoColor=white)](https://engsoft7.com.br/)
[![Google Play](https://img.shields.io/badge/Google_Play-Apps_Engsoft7-34A853?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/developer?id=Engsoft7&hl=pt)
[![AgroInteligência](https://img.shields.io/badge/AgroIntelig%C3%AAncia-Acessar-238B57?logo=android&logoColor=white)](https://agro.engsoft7.com.br)

A **Engsoft7** desenvolve aplicativos Android e soluções digitais independentes. Este repositório contém o portal institucional publicado em [engsoft7.com.br](https://engsoft7.com.br/).

## Produtos

| Produto | Acesso |
|---|---|
| GPS Marcador de Pontos | [Google Play](https://play.google.com/store/apps/details?id=com.engsoft7.gpspontos&hl=pt) · [Manual](https://engsoft7.github.io/GPS-marcador-de-pontos/) · [Privacidade PT](https://engsoft7.github.io/GPS-marcador-de-pontos/privacidade.html) · [Privacy EN](https://engsoft7.github.io/GPS-marcador-de-pontos/privacy.html) |
| CalcDroid | [Google Play](https://play.google.com/store/apps/details?id=io.github.engsoft7.calcdroid) · [Política de privacidade](https://engsoft7.github.io/CalcDroid/privacy-policy.html) |
| AgroInteligência | [Aplicativo Android](https://play.google.com/store/apps/details?id=com.agrointeligencia.app&hl=pt) · [Plataforma web](https://agro.engsoft7.com.br) · [API](https://api.engsoft7.com.br) · [Código-fonte](https://github.com/engsoft7/agrointeligencia) · [DOI](https://doi.org/10.5281/zenodo.21285918) |

## Estrutura

Este repositório publica uma página estática e responsiva pelo GitHub Pages, usando o domínio próprio **engsoft7.com.br**.

- `index.html` — página inicial, apresentação dos produtos e metadados SEO.
- `CNAME` — domínio personalizado do GitHub Pages.
- `sitemap.xml` e `robots.txt` — indexação e rastreamento.
- `app-ads.txt` — declaração de vendedores autorizados para publicidade.
- `.well-known/assetlinks.json` — vínculo com o app Android Calistenia, para ele abrir sem a barra do navegador.
- `.nojekyll` — faz o GitHub Pages publicar a pasta `.well-known`.
- `favicon.*`, `apple-touch-icon.png`, `icon-*.png` e `site.webmanifest` — identidade e instalação do portal.
- `apps/` — imagens dos aplicativos.

O arquivo de publicidade deve permanecer na raiz e acessível em [engsoft7.com.br/app-ads.txt](https://engsoft7.com.br/app-ads.txt).

## Publicação

O GitHub Pages publica automaticamente a branch `main`. O site é estático; não exige servidor de aplicação nem processo de build.

## Contato

[maycon.engineer@gmail.com](mailto:maycon.engineer@gmail.com)

---

© Engsoft7. Todos os direitos reservados.

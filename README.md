# Almat Kobeibek: portfolio

My personal site with projects, experience and a printable resume. Plain HTML, CSS and JavaScript, with no frameworks, build step or outside requests.

![Portfolio home page](assets/img/preview.webp)

## Pages

| File | What it is |
|---|---|
| `index.html` | Projects, experience, about and contact |
| `resume.html` | One-page resume that prints or saves as an A4 PDF |
| `404.html` | Page for broken links |

## Features

- Light and dark themes. The site follows the system setting and remembers a manual choice.
- Layout for phones and desktops, with keyboard focus styles and a skip link.
- Motion is turned off for visitors who ask their system to reduce it.

## Structure

```
index.html
resume.html
404.html
assets/
  css/style.css     all styles, split into numbered parts
  js/theme.js       sets the theme before the page appears
  js/main.js        theme button, email copy, PDF button, 404 sound
  img/  fonts/  audio/
```

## Run locally

Open `index.html` in a browser.

## Credits

The font is [Archivo](https://fonts.google.com/specimen/Archivo), under the [SIL Open Font License](assets/fonts/OFL.txt). The first version of this site was my university web project. I redesigned it with help from [Claude](https://claude.ai).

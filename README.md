# Shivangi Chaudhary, portfolio

A static site: no build step, no dependencies. Open `index.html` in a browser to run it.

```
index.html     the page: every section, in order (cover, about, story, projects ...)
css/style.css  all the styling; colours and fonts are variables at the top (:root)
js/data.js     the data behind the interest popups; edit this when you add work
js/main.js     the behaviour: flip cards, film strips, games, popups, nav
img/           pictures; save new ones as compressed .webp
```

## Adding things

- **Certificate:** in `index.html` find the strip in the `#certificates` section, copy a badge, change the image, title and link.
- **Project:** copy a flip card in `#projects` and edit the text and links.
- **Research, experience, volunteering:** copy an existing entry in its section.
- **Interest popups:** add the item's name to the right list in `js/data.js`.
  Lists: `p` projects, `c` certificates, `r` research, `v` volunteering, `g` games, `w` client work, `o` own designs.

## Putting it online (GitHub Pages)

1. Create a repository named `<your-username>.github.io`.
2. Upload everything in this folder, keeping the folder structure.
3. Settings, Pages, deploy from the `main` branch, root folder.

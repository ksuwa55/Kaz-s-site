# Kaz's Portfolio

Personal portfolio of Kazuki (Kaz) Suwabe, split into two views that can be switched in one click:

- **Engineering Portfolio** — `index.html` (site root): skills, selected projects, experience & certifications
- **Research Portfolio** — `research.html`: research overview, projects & outputs, methodologies & stack

Live site: https://ksuwa55.github.io/Kaz-s-site/

## Stack

Vanilla HTML / CSS / JavaScript — no build tools, no frameworks. Hosted on GitHub Pages.

## Structure

```
Kaz-s-site/
├── index.html            # Engineering Portfolio (main entry)
├── research.html         # Research Portfolio
└── asset/
    ├── css/style.css     # Shared layout + per-mode accent variables (body[data-mode])
    ├── js/main.js        # Project data, modals, skill filter, nav
    └── img/
        ├── profile/      # Profile image, background texture
        ├── engineering/  # Project screenshots
        └── research/     # Research figures (to be added)
```

## Updating content

- **Projects**: edit the `PROJECTS` array at the top of `asset/js/main.js`. Cards and detail modals are generated from it.
  Add `image: 'asset/img/engineering/<name>.webp'` for a screenshot; otherwise an icon placeholder is shown.
- **Skills / experience / research**: edit the HTML directly.
- **Images**: prefer WebP, max ~1200px wide.

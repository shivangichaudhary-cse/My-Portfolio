# Shivangi Chaudhary — Personal Portfolio

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Status](https://img.shields.io/badge/Status-Active-success)]()
[![License](https://img.shields.io/badge/License-See%20LICENSE.md-blue)](LICENSE.md)

A responsive, interactive personal portfolio for **Shivangi Chaudhary**, a CSE (AI/ML) student who explores software development, artificial intelligence, data science, design, research, languages and game development.

🔗 **Repository:** https://github.com/shivangichaudhary-cse/My-Portfolio

> This site is written with plain HTML, CSS and JavaScript. It has no framework, package installation or build step.

---

## Table of Contents

- [Overview](#overview)
- [Portfolio Highlights](#portfolio-highlights)
- [Sections](#sections)
- [Features](#features)
- [Interactive Experiences](#interactive-experiences)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [GitHub Pages Deployment](#github-pages-deployment)
- [Customizing the Portfolio](#customizing-the-portfolio)
- [Interest Evidence System](#interest-evidence-system)
- [Accessibility](#accessibility)
- [Browser Support](#browser-support)
- [Known Placeholders](#known-placeholders)
- [Known Setup Note](#known-setup-note)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Overview

This portfolio presents my education, technical skills, projects, creative work, research interests and personal hobbies in the form of a colourful, poster-style website.

The design follows a stack of full-width slides using a coordinated palette:

| Colour | Purpose |
|:--|:--|
| Lavender | General and interest-focused sections |
| Ice blue | About, play and technical areas |
| Periwinkle | Project and volunteering sections |
| Gold | Creative work and contact |
| Paper | Text-heavy and neutral sections |
| Ink | Navigation, contrast and dark sections |

The result combines a conventional personal website with a more playful digital scrapbook.

---

## Portfolio Highlights

- B.Tech CSE (AI/ML) student at MIET
- AI, machine learning and computer science projects
- Data analysis and visualization experience
- Creative design and presentation work
- Client logo design
- Personal illustrations and character design
- Japanese and Mandarin language learning
- Interactive chess, Sudoku, Go and UNO experiences
- Scroll, reveal, flip-card and hover animations
- Fully accessible keyboard interactions
- Responsive navigation and layouts
- Reduced-motion support
- Evidence-linked areas of interest
- No framework or build dependencies

---

## Sections

```text
Cover
├── Animated name and cover artwork
├── Rotating multilingual greetings
├── Interactive swinging illustration
└── Identity summary

About
├── Education
├── Languages
├── Hobbies
├── Profile facts
└── Flipable ID card

Story
├── Early life
├── School and elementary years
├── First coding experience
├── Design journey
├── Grade 11 subject selection
├── TTMS project
└── Current B.Tech CSE journey

Projects
├── Travel & Tourism Management System
├── Golden Arcs
└── Single-Layer Perceptron

Certificates
├── Technology
├── AI and Machine Learning
├── Design
└── Other certificates

Toolbox
├── Programming languages
├── Data and code tools
└── Design tools

Design
├── Commercial work
├── Presentation design
├── Character illustrations
└── Personal logo

Research
└── Research receipt-style log

Experience
└── Experience timeline placeholder

Volunteering
└── Placeholder impact cards

Play
├── 3×4 chess puzzle
├── Six-cell Sudoku
├── 3×3 Go
└── UNO stacking game

Languages
├── Japanese
└── Mandarin

Interests
└── Interactive topic evidence popups

Contact
├── Social links
├── Email
└── Interactive animated character
```

---

## Features

### Poster-style layout

The entire page is arranged as a sequence of oversized slides. Each section has its own visual identity while maintaining the same overall typography and border system.

### Sticky adaptive navigation

The top navigation:

- remains visible while scrolling;
- hides the brand name after scrolling;
- follows the active section;
- changes background and text colour by section;
- automatically scrolls the active link into view;
- displays a reading-progress line.

### Scroll animations

JavaScript assigns animation styles to headings, cards, tiles, games and other elements.

Supported animation types include:

- `rise`
- `pop`
- `left`
- `tilt`

All animations are disabled or shortened for users who prefer reduced motion.

### Flip cards

Project cards can be flipped to show:

- terminal mockups;
- system diagrams;
- data-flow diagrams;
- menu-stack illustrations;
- charts;
- screenshots;
- additional project details.

The identity card also flips between a front profile view and a compact technical summary.

### Certificate film strips

The certificate sections use horizontally scrolling film-strip reels.

They support:

- mouse dragging;
- touch scrolling;
- wheel scrolling;
- keyboard focus;
- automatic looping;
- automatic pause during hover;
- automatic pause for five seconds after user interaction;
- cloning of frame sets for an endless scroll effect.

### Interactive interest bubbles

Selecting an interest bubble opens an evidence popup showing:

- the total number of associated entries;
- linked projects;
- certificates;
- volunteering;
- games;
- client work;
- personal designs;
- direct links to relevant sections.

---

## Interactive Experiences

### 3×4 Chess Puzzle

The chess module includes a small playable puzzle on a 3-column by 4-row board.

| Mechanic | Implementation |
|:--|:--|
| Legal move generation | Pseudo-legal and filtered legal moves |
| Check detection | Board attack calculations |
| Mate detection | Check plus empty legal move list |
| Pawns | Movement, captures and promotion |
| Rooks | Horizontal and vertical movement |
| Bishops | Diagonal movement |
| Queens | Combined rook and bishop movement |
| Knights | Standard knight offsets |
| Kings | Adjacent-square movement |
| Black AI | Random reply selected to avoid easy mating situations |

The puzzle is designed as a **mate in two** challenge.

### Sudoku

The Sudoku module presents a partially filled 9×9 board containing six interactive empty cells.

Features:

- single-tap or click number entry;
- keyboard number entry;
- selected-cell highlighting;
- incorrect-number feedback;
- success highlighting;
- completion detection;
- full board reset.

### 3×3 Go

The Go game uses a 3×3 board with:

- suicide prevention;
- capture detection;
- group and liberty counting;
- basic previous-position repetition prevention;
- pass handling;
- area-based end-game scoring;
- a simple heuristic opponent;
- new-game reset.

### UNO

The UNO demonstration models stacking draw cards:

- `+2` cards;
- `+4` cards;
- draw totals;
- opponent stacking;
- passing;
- win detection;
- replay support.

### Birthday countdown

The story section calculates the days remaining until 20 January.

During the birthday week or on the birthday itself:

- a special privilege message appears;
- confetti is displayed;
- the message is available through an expandable date tile.

### Animated character

The contact section contains a character with:

- four facial poses;
- idle dialogue rotation;
- link-specific dialogue;
- hover and keyboard responses;
- touch interaction;
- random quote rotation;
- pose swapping only after images finish loading.

---

## Technology Stack

| Area | Technology |
|:--|:--|
| Structure | HTML5 |
| Styling | CSS3 |
| Behaviour | Vanilla JavaScript |
| Fonts | Google Fonts |
| Icons | Inline SVG and Unicode symbols |
| Images | WebP and PNG |
| Animation | CSS keyframes and Web Animations API |
| Visibility | Intersection Observer |
| Layout | CSS Grid and Flexbox |
| Deployment | GitHub Pages |
| Framework | None |
| Package manager | None |
| Build tool | None |

### External fonts

The design uses:

- Dela Gothic One;
- JetBrains Mono;
- Zen Maru Gothic.

---

## Project Structure

```text
My-Portfolio/
├── img/
│   ├── cert-canva.webp
│   ├── cert-design.webp
│   ├── cert-ibm.webp
│   ├── cert-visual.webp
│   ├── chibi.webp
│   ├── curious.png
│   ├── ga-*.webp
│   ├── id-photo.webp
│   ├── logo-crockery.webp
│   ├── logo-eng.webp
│   ├── pose1.webp – pose5.webp
│   ├── slide01.webp – slide12.webp
│   ├── swing.webp
│   └── listening.png / thinking.png / smile-nod.png
├── index.html
├── style.css
├── main.js
├── data.js
├── HOW TO ADD MORE.md
├── LICENSE.md
└── README.md
```

> A short content-writing guide is included in `HOW TO ADD MORE.md`.

---

## Getting Started

### Option 1: Open directly

```bash
git clone https://github.com/shivangichaudhary-cse/My-Portfolio.git
cd My-Portfolio
```

Open `index.html` in a browser.

### Option 2: Use a local server

Using Python:

```bash
python -m http.server 8000
```

Visit:

```text
http://localhost:8000
``>

Using VS Code:

1. Open the repository.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

No environment variables or API keys are required.

---

## GitHub Pages Deployment

1. Open the repository on GitHub.
2. Go to **Settings**.
3. Open **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch.
6. Select the `/ (root)` folder.
7. Click **Save**.

After deployment, the site will be available at:

```text
https://shivangichaudhary-cse.github.io/My-Portfolio/
```

Because there is no build step, GitHub Pages can serve the repository directly.

---

## Customizing the Portfolio

### Add a project

In `index.html`, locate `#projects` and copy an existing `<article class="fc" data-fc>` block.

Update:

- project title;
- description;
- technologies;
- GitHub or demo URL;
- front-facing content;
- flip-card mockups;
- image paths.

Add matching evidence to `data.js` if the project belongs to an interest category.

### Add a certificate

Find `#certificates` in `index.html`.

Copy an existing `.frame` element:

```html
<a class="frame" href="CERTIFICATE_URL" target="_blank" rel="noopener">
  <img src="img/your-certificate.webp"
       alt="Certificate title"
       loading="lazy">
  <b>Certificate title</b>
  <span>Provider or category</span>
</a>
```

Place it inside the matching reel:

- Tech;
- AI & ML;
- Design;
- Others.

### Add a design

Open `#design` in `index.html`.

Update:

- the presentation slide stack;
- `img/pose*.webp`;
- `img/logo-eng.webp`;
- `img/logo-crockery.webp`;
- the commercial and personal descriptions.

### Add research

Open `#research` in `index.html`.

Replace the receipt placeholders with:

- paper titles;
- publication links;
- experiments;
- preprints;
- abstracts;
- notes;
- citation counts.

### Add experience

Open `#experience` and replace the timeline placeholder inside:

```html
<ol class="chapters xp">
```

Use the existing `.chap` structure to add:

- company or organization;
- role;
- location;
- dates;
- responsibilities;
- achievements.

### Add volunteering

Open `#volunteering` and replace the `.bt` cards.

Update:

- role or organization;
- time contribution;
- people reached;
- events;
- story text;
- impact badges.

### Add or update images

Recommended conventions:

- use `.webp` for photographs and illustrations;
- use descriptive lowercase file names;
- keep certificate images square or nearly square;
- optimize large images before committing;
- include meaningful `alt` text;
- use `loading="lazy"` for images below the first screen;
- keep decorative character images accessible as `alt=""`.

---

## Interest Evidence System

`data.js` connects areas of interest to portfolio evidence.

```javascript
window.SITE_DATA = {
  interests: {
    "AI/ML": {
      p: ["Single Layer Perceptron"],
      g: ["Chess puzzle", "Go 3×3"]
    }
  }
};
```

### Evidence types

| Key | Meaning |
|:--|:--|
| `p` | Projects |
| `c` | Certificates |
| `r` | Research |
| `v` | Volunteering |
| `g` | Games |
| `w` | Client work |
| `o` | Personal designs |

The JavaScript calculates:

- the total evidence count;
- category counts;
- category links;
- displayed evidence names;
- popup positioning;
- popup visibility;
- active bubble state.

To add evidence:

1. Edit `data.js`.
2. Copy an existing interest key.
3. Add item names to the relevant evidence arrays.
4. Ensure the item names match an existing portfolio entry.
5. Refresh the page and open the topic bubble.

---

## Accessibility

The portfolio includes:

- semantic page landmarks;
- labelled navigation;
- visible keyboard focus;
- `aria-label` attributes;
- `aria-live` regions for game feedback;
- `aria-expanded` state for interactive cards;
- keyboard support for Enter and Space;
- inert states for hidden flip-card faces;
- page visibility handling;
- reduced-motion support;
- descriptive image alternatives;
- touch-friendly controls;
- horizontal overflow support.

---

## Browser Support

The site targets modern browsers with support for:

- CSS Grid;
- CSS Flexbox;
- `aspect-ratio`;
- CSS custom properties;
- `color-mix()`;
- `backdrop-filter`;
- IntersectionObserver;
- Web Animations;
- native DOM APIs;
- modern JavaScript syntax.

For older browsers, fallback styles may be needed for `color-mix()` and advanced 3D transforms.

---

## Known Placeholders

The following sections are intentionally marked as upcoming:

- research publication entries;
- work-experience entries;
- volunteering achievements;
- AI/ML certificates;
- additional certificates;
- external hours and people counts.

These placeholders make the page layout available before the real entries are ready.

---

## Known Setup Note

The current repository structure needs a small path check:

- `index.html` references `css/style.css`;
- `index.html` references `js/data.js`;
- `index.html` references `js/main.js`;
- the repository currently stores `style.css`, `data.js` and `main.js` in the repository root.

This means the current HTML should be updated to one of these approaches:

### Option A: Keep files at the root

```html
<link rel="stylesheet" href="style.css">

<script src="data.js"></script>
<script src="main.js"></script>
```

### Option B: Move files into folders

```text
css/style.css
js/data.js
js/main.js
```

Then the existing HTML paths remain valid.

---

## Contributing

This is primarily a personal portfolio. Contributions are not the main focus, but issues and small documentation fixes are welcome.

Before submitting a change:

1. Fork the repository.
2. Create a feature branch.
3. Keep JavaScript framework-free.
4. Preserve keyboard accessibility.
5. Test on desktop and mobile.
6. Compress any new images.
7. Verify that all links and file paths resolve.

---

## License

License information is available in `LICENSE.md`.

Review the repository license before copying or redistributing substantial portions of the design or code.

---

## Contact

- **Email:** eng.shivangichaudhary@gmail.com
- **GitHub:** https://github.com/shivangichaudhary-cse
- **LinkedIn:** https://www.linkedin.com/in/shivangi-chaudhary-0013a0405
- **X:** https://x.com/ShivangiChdhary
- **Kaggle:** https://www.kaggle.com/shivangichaudharycse
- **HackerRank:** https://www.hackerrank.com/profile/shivangi_cse
- **Substack:** https://substack.com/@shivangichaudhary008

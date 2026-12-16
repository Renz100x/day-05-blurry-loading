# Day 05 — Blurry Loading

An original, responsive fullscreen loading animation built with HTML5, CSS3, and Vanilla JavaScript as part of a 30 Days Mini Projects challenge.

The page opens with a blurred landscape background and a centered percentage counter (`0%` to `100%`). Over approximately 3 seconds, the blur gradually clears while the percentage text fades out smoothly. The counter represents timed animation progress rather than actual network or file download progress.

## Features

- Fullscreen responsive landscape background that transitions smoothly from `30px` blur to `0px`.
- Centered loading percentage (`0%` to `100%`) that fades out synchronously from opacity `1` to `0`.
- Time-based animation (~3 seconds) powered by `requestAnimationFrame()` and linear interpolation (`lerp`).
- Clean animation stop upon reaching `100%` and automatic restart on page refresh.
- Overscan layout (`inset: -35px`) and overflow control to prevent blank edges and unwanted scrollbars across desktop and mobile viewports.
- Respects user accessibility settings via `prefers-reduced-motion` in both CSS and JavaScript.

## Technologies Used

- **HTML5** — Semantic structure and accessible markup.
- **CSS3** — CSS Grid centering, `filter`, `opacity`, responsive viewport units (`100dvh`), fluid typography (`clamp()`), and reduced-motion media queries.
- **Vanilla JavaScript** — DOM manipulation, `requestAnimationFrame()`, high-resolution timestamps, and linear interpolation (`lerp`).

## Project Structure

```text
day-05-blurry-loading/
├── assets/
│   └── images/
│       └── landscape.jpg
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Getting Started

### Prerequisites

- A modern web browser
- [Visual Studio Code](https://code.visualstudio.com/) with the **Live Server** extension (recommended for local development)

### Local Setup

1. Clone this repository:

   ```bash
   git clone [https://github.com/Renz100x/day-05-blurry-loading.git](https://github.com/Renz100x/day-05-blurry-loading.git)
   ```

2. Navigate into the project directory:

   ```bash
   cd day-05-blurry-loading
   ```

3. Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.
4. Refresh the page at any time to replay the loading animation.

## Learning Outcomes

- Applying CSS `filter: blur()` and `opacity` transitions without causing layout shift or blank edges.
- Using negative `inset` overscan combined with `overflow: hidden` for full-bleed blurred backgrounds.
- Implementing frame-rate-independent, time-based animations with `requestAnimationFrame()`.
- Mapping animation progress cleanly across multiple visual properties using linear interpolation (`lerp`).
- Handling `prefers-reduced-motion` consistently in both CSS and JavaScript.
- Practicing an independent repository workflow with feature branches, Pull Requests, and GitHub Pages.

## Credits & References

- **Project Concept:** Inspired by [Brad Traversy's 50 Projects in 50 Days](https://github.com/bradtraversy/50projects50days) (implemented independently from scratch).
- **Background Image:** Photo by **[dakshaya5521]** on **[Pinterest]** — [Source Link](https://pin.it/CYFHcKxQG) (**[PLACEHOLDER: License, e.g., Unsplash License / Pexels License]**).

## License

This project is open source and available for learning purposes.
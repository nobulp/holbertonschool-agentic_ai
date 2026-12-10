# Agentic AI - Svelte

## Description

Agentic AI is a responsive landing page developed as part of the Front-end Frameworks curriculum at Holberton School.

The website introduces autonomous AI agents, explains how they work and presents their main features through different sections.

This version is a migration of the React application to Svelte 5. It keeps the same content, design, architecture and features as the React and Vue.js versions.

## Technologies Used

- Svelte 5
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- Lucide Svelte (`@lucide/svelte`)
- Bootstrap Icons
- ESLint
- Git and GitHub Pages

## Website Sections

- **Header:** Navigation and external links.
- **Hero:** Introduction and key statistics.
- **About:** Explanation of how AI agents work.
- **Features:** Presentation of the main capabilities.
- **Insights:** Dynamic gallery with images and descriptions.
- **Contact:** Form with input validation and simulated submission.
- **Footer:** Additional links and social media.

## Project Structure

```text
svelte/
├── public/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── cards/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── services/
│   ├── App.svelte
│   ├── global.css
│   └── main.js
├── index.html
├── package.json
├── eslint.config.js
└── vite.config.js
```

## React to Svelte Equivalences

| React | Svelte |
|---|---|
| `App.jsx`, `main.jsx` | `App.svelte`, `main.js` |
| JSX | Svelte templates |
| `className`, `htmlFor` | `class`, `for` |
| Props | `$props()` |
| `useState()` | `$state()` |
| Derived values | `$derived()` |
| `useEffect()` on mount | `onMount()` |
| `.map()` | `{#each}` |
| Conditional rendering | `{#if}`, `{:else}` |
| Controlled inputs | `bind:value` |

## Learning Objectives

- Create and organize reusable Svelte components.
- Pass data between components using `$props()`.
- Manage state with `$state()` and derived values with `$derived()`.
- Run code when a component is mounted with `onMount()`.
- Render lists and conditions with `{#each}` and `{#if}`.
- Build forms with `bind:value` and validation.
- Create responsive layouts using Tailwind CSS.
- Deploy a Svelte application on GitHub Pages.

## Installation

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application is available at:

http://localhost:3000

## Code Quality

Check the code with ESLint:

```bash
npm run lint
```

Run the lint check and the production build together:

```bash
npm run test
```

Build the application for production:

```bash
npm run build
```

## Deployment

Deploy the application on GitHub Pages:

```bash
npm run deploy
```

The Svelte application is deployed in a dedicated subfolder, so it does not overwrite the React and Vue.js versions.

## Live Demo

[Agentic AI - Live Website](https://nobulp.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/)

## Author

- [Nobulp](https://github.com/nobulp)
- Holberton School

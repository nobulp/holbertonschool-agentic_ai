# Agentic AI

## Description

Agentic AI is a responsive landing page developed as part of the Front-end Frameworks curriculum at Holberton School.

The website introduces autonomous AI agents, explains how they work and presents their main features through different sections.

The project explores three modern frontend frameworks: React, Vue.js and Svelte. Each implementation aims to preserve the same design, structure, functionality and user experience while using the specific syntax and architecture of each framework.

## Frameworks

| Framework | Purpose | Status |
| --- | --- | --- |
| React | Original application | Completed |
| Vue.js | First framework migration | Completed |
| Svelte | Second framework migration | In progress |

## Technologies Used

- React
- Vue.js
- Svelte
- JavaScript (ES6+)
- Vite
- Tailwind CSS
- Lucide React, Lucide Vue and Lucide Svelte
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
holbertonschool-agentic_ai/
├── front_end-frameworks/
│   ├── react/
│   ├── vue/
│   └── svelte/
└── README.md
```

Each framework has its own source files, dependencies, configuration and build process.

## Learning Objectives

- Create and organize reusable components.
- Understand component architecture and data flow.
- Pass data between components using props.
- Manage state and reactive rendering.
- Understand component lifecycle management.
- Handle user interactions and form validation.
- Work with asynchronous functions and error handling.
- Create responsive layouts using Tailwind CSS.
- Compare React, Vue.js and Svelte implementations.
- Migrate an application between frontend frameworks.
- Build and deploy applications using GitHub Pages.

## Framework Comparison

| Concept | React | Vue.js | Svelte |
| --- | --- | --- | --- |
| Component files | `.jsx` | `.vue` | `.svelte` |
| Template syntax | JSX | Vue templates | Svelte templates |
| Reactive state | `useState()` | `ref()` | `$state()` |
| Props | Function parameters | `defineProps()` | `$props()` |
| Initialization | `useEffect()` | `onMounted()` | `onMount()` |
| Conditional rendering | `&&` / ternary | `v-if` | `{#if}` |
| List rendering | `.map()` | `v-for` | `{#each}` |
| Form binding | `value` / `onChange` | `v-model` | `bind:value` |

## Installation

Navigate to the desired framework directory:

```bash
cd front_end-frameworks/react
```

Replace `react` with `vue` or `svelte` to run another implementation.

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

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

Deploy the selected application on GitHub Pages:

```bash
npm run deploy
```

Each framework is deployed in a dedicated subfolder to prevent conflicts between implementations.

## Live Demos

- [Agentic AI - React](https://nobulp.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/)
- [Agentic AI - Vue.js](https://nobulp.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/)
- Agentic AI - Svelte (coming soon)

## Author

- [Nobulp](https://github.com/nobulp)
- Holberton School

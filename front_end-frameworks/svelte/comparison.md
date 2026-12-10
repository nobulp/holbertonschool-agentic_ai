# Svelte Framework Analysis

This document analyzes the Svelte 5 version of the Agentic AI landing page (`front_end-frameworks/svelte/`) and compares it with the React 19 and Vue 3 versions of the same application. The detailed comparison between React and Vue.js is in `front_end-frameworks/vue/comparison.md`. This document does not repeat it and concentrates on what changes with Svelte.

All code excerpts come from the three projects. File paths are relative to the repository root, and `...` marks lines that were left out.

## 1. Overall Comparison

### Similarities between React, Vue.js and Svelte

The three applications are built from the same 15 components plus the `App` component, organized in the same folders, and they render the same page: Header, Hero, About, Features, Insights, Contact and Footer. In all three, a parent component imports its children and passes data to them through props, and each component keeps its own local state. The data files, the service and the global stylesheet are shared: `src/data/*.js`, `src/services/insightsService.js` and `src/global.css` are the same in the three projects, except for the icon import in `features.js` (`lucide-react`, `lucide-vue-next` or `@lucide/svelte`).

### Concepts shared by the three frameworks

The same concepts appear in all three implementations, with a different syntax each time.

| Concept | React | Vue.js | Svelte |
|---|---|---|---|
| Props | `function SectionBadge({ text })` | `defineProps({ ... })` | `let { text } = $props();` |
| Local state | `useState` | `ref`, `reactive` | `$state` |
| Derived value | plain constant | `computed` | `$derived` |
| Code at mount | `useEffect(..., [])` | `onMounted` | `onMount` |
| List | `.map()` | `v-for` | `{#each}` |
| Condition | `&&`, `if`, ternary | `v-if`, `v-else` | `{#if}`, `{:else}` |
| Form field | `value` and `onChange` | `v-model` | `bind:value` |
| Submit event | `onSubmit` | `@submit.prevent` | `onsubmit` |

### Differences between the three implementations

React and Vue.js execute framework code in the browser to update the page, while Svelte compiles each component into JavaScript that updates the DOM directly. In this project, that difference is visible in the size of the main JavaScript file of the production build: about 245 kB for React, 91 kB for Vue.js and 83 kB for Svelte. These values were read in the local `dist/assets` folders. They include the application code and the icon libraries, so they are an indication and not a benchmark.

The component code is also shorter in Svelte, mostly for small components. For example, `StatCard` has 13 lines in React, 19 in Vue.js and 12 in Svelte, and `InsightCard` has 27, 41 and 26 lines. The difference is small for large components such as `Contact` (165, 170 and 158 lines).

## 2. Svelte Components

### Creation and organization of `.svelte` files

A Svelte component is a `.svelte` file. The markup is written directly in the file, and an optional `<script>` block holds the logic. There is no `return`, no `<template>` wrapper and no export.

`front_end-frameworks/svelte/src/components/cards/StatCard.svelte`

```svelte
<script>
    let { value, label } = $props();
</script>

<div class="border border-slate-800 rounded-xl bg-black p-6">
    <p class="text-4xl font-black text-violet-300">
        {value}
    </p>
    <p class="text-sm text-slate-400">
        {label}
    </p>
</div>
```

The project places `<script>` first and the markup after it. No component uses a `<style>` block, because the styling is done with Tailwind classes, as in the other two projects.

### Comparison with React components and Vue Single File Components

A React component is a function that returns JSX, and a Vue component is a file with a `<script setup>` block and a `<template>` block. Svelte files look like Vue files, but the markup is not wrapped in a `<template>` tag and the props are read with `$props()` instead of being declared with `defineProps`. The component imports remain the same kind of statement in the script, as in `App.svelte`:

`front_end-frameworks/svelte/src/App.svelte`

```svelte
<script>
    import Header from "./components/layout/Header.svelte";
    import Hero from "./components/sections/Hero.svelte";
```

The imports must include the `.svelte` extension, as they include `.vue` in the Vue project. The React project imports most components without an extension.

### Concrete differences in readability and organization

A Svelte component has no name to declare. The Vue project uses `defineOptions({ name: "AppHeader" })` in `Header.vue` because the ESLint rule for multi-word component names rejects `Header`. In the Svelte project, `Header.svelte`, `Footer.svelte` and `Button.svelte` pass ESLint without any extra code, since the component takes its name from the file.

The markup of `StatCard.svelte` is also the closest of the three to the final HTML. React adds `function`, `return` and `export default`, and Vue adds `defineProps`, `defineOptions` and the `<template>` tags.

## 3. Templates and Syntax

### Svelte template syntax

Svelte templates are HTML with three additions used in this project: single braces for expressions, blocks that start with `#` for logic (`{#if}`, `{#each}`), and attribute values written as expressions.

`front_end-frameworks/svelte/src/components/ui/SectionTitle.svelte`

```svelte
<svelte:element this={Tag} class="{size} font-black tracking-tight leading-none">
    {title}
    <span class="text-violet-300 {highlightClassName}">
        {highlight}
    </span>
</svelte:element>
```

Here, `<svelte:element>` chooses the tag at runtime, so the same component renders an `h1` in the Hero section and an `h2` elsewhere. Dynamic values can be written inside a quoted `class` attribute, which replaces the template literal of React and the `:class` array of Vue.

`front_end-frameworks/svelte/src/components/cards/InsightCard.svelte`

```svelte
<article class="relative border border-slate-800 rounded-xl bg-black overflow-hidden min-h-80 flex flex-col justify-end {index === 0 ? 'sm:col-span-2' : ''}">
```

When an attribute has the same name as the variable that fills it, Svelte allows a shorthand. `Button.svelte` writes `{href}` and `{disabled}`, and `Insights.svelte` passes `{index}` to `InsightCard`, where React and Vue write `index={index}` and `:index="index"`.

### Comparison with JSX and Vue templates

JSX and Svelte both use single braces for text expressions. Svelte keeps the HTML attribute names (`class`, `for`), like Vue and unlike React, which uses `className` and `htmlFor`. Vue needs a prefix (`:` or `v-bind:`) to make an attribute dynamic, whereas Svelte uses braces without any prefix.

Whitespace is handled differently. React removes the line break between the end of a line and the next element, so `Footer.jsx` needs an explicit space:

`front_end-frameworks/react/src/components/layout/Footer.jsx`

```jsx
© {new Date().getFullYear()}{" "}
```

`front_end-frameworks/svelte/src/components/layout/Footer.svelte`

```svelte
© {currentYear}
```

The same behavior has a visible effect in the headings. In a browser, the accessibility tree of the React page names the main heading "Build smarter workflowswith Agentic AI", while the Svelte page gives "Build smarter workflows with Agentic AI". The rendered layout is identical because the highlighted part is a block element.

### Advantages and limitations observed in the project

The Svelte syntax is short and close to HTML, and the logic blocks make conditions and loops easy to find in a file. The limitations seen in this project are that the block syntax (`{#each ... as ...}`) is specific to Svelte and has to be learned, and that quotes must be alternated in conditional classes (`'sm:col-span-2'` inside a double-quoted attribute).

## 4. Props and Data Flow

### Svelte props and `$props()`

Props are read with destructuring of `$props()`. Default values and renaming use the normal JavaScript syntax.

`front_end-frameworks/svelte/src/components/ui/Button.svelte`

```svelte
let {
    text,
    href,
    variant = "primary",
    class: className = "",
    type = "button",
    disabled = false
} = $props();
```

`class` is a reserved word in JavaScript, so the prop is renamed to `className`. This is the same pattern as the `as: Tag` prop of `SectionTitle`, which exists unchanged in React and in Svelte.

### Comparison with React props and Vue `defineProps()`

React and Svelte both destructure the props directly, and the two signatures are almost the same. Vue declares each prop with `defineProps` and gives it a type and a `required` or `default` option:

`front_end-frameworks/vue/src/components/ui/Button.vue`

```js
const props = defineProps({
    text: { type: String, required: true },
    href: { type: String, default: "" },
```

The Svelte project, like the React project, declares no types for its props. Vue is the only one of the three implementations that checks the type of the props.

Extra classes follow the same rule in Svelte and in React. `Header.svelte` passes `class="ml-8 whitespace-nowrap text-sm"` to `Button`, and `Button.svelte` receives it as an explicit prop and adds it to its own class list:

```svelte
class="{base} {styles[variant]} {className}"
```

In Vue, the same result comes from attribute fallthrough, without declaring a prop.

### Parent-to-child data flow

Data flows from parent to child in the three projects. `Features.svelte` loops over the data and passes each field to `FeatureCard`, including an icon component:

`front_end-frameworks/svelte/src/components/cards/FeatureCard.svelte`

```svelte
let { icon: Icon, title, description } = $props();
```

```svelte
<Icon class="w-6 h-6 text-white" />
```

A variable that starts with a capital letter can be used directly as a component. This is the same idea as React, while Vue needs `<component :is="icon" />`. The project does not use callback props, `$bindable` props or snippets, so no data flows from child to parent.

## 5. State and Reactivity

### `$state()` and `$derived()` in the project

`$state` is used in `Contact.svelte` and `Insights.svelte`, and `$derived` is used in `Contact.svelte` and `SectionTitle.svelte`.

`front_end-frameworks/svelte/src/components/sections/Contact.svelte`

```svelte
let formData = $state({
    name: "",
    email: "",
    message: ""
});

let sending = $state(false);
```

```svelte
const isNameValid = $derived(formData.name.length >= 2);
```

`SectionTitle.svelte` uses `$derived` for the size of the heading:

```svelte
const size = $derived(
    Tag === "h1"
        ? "text-5xl md:text-7xl"
        : "text-4xl md:text-5xl"
);
```

### Comparison with React and Vue

Updating the state is where the three implementations differ the most. After a successful submission, the three versions of `handleSubmit` reset the form in different ways.

`front_end-frameworks/react/src/components/sections/Contact.jsx`

```jsx
setSending(false);
setFeedback("Your message has been sent successfully.");
```

`front_end-frameworks/vue/src/components/sections/Contact.vue`

```js
sending.value = false;
feedback.value = "Your message has been sent successfully.";
```

`front_end-frameworks/svelte/src/components/sections/Contact.svelte`

```svelte
sending = false;
feedback = "Your message has been sent successfully.";
```

React calls a setter function, Vue assigns to the `value` property of a `ref`, and Svelte assigns to a normal variable. The same applies to the form object: React replaces it with a new one (`setFormData({ ...formData, name: ... })`), while Vue and Svelte modify its properties (`formData.name = ""`). A `$state` object is deeply reactive, so changing one property updates the parts of the page that use it. Derived values are also simpler to write than in Vue, because `$derived` does not need `.value` to be read in the script (`isNameValid` instead of `isNameValid.value`).

The amount of state code is similar in the three versions of `Contact`: about 30 lines of logic before the template. The saving in Svelte comes from the removed setters, the removed `.value` accesses and the removed imports of reactivity helpers, since `$state` and `$derived` need no import.

### The specific reactivity model of Svelte

In React, the component function runs again after each state change. In Vue and in Svelte, the logic of the component runs once, and the framework knows which parts of the page depend on each reactive value. Svelte decides this when the code is compiled, which is why `$state` and `$derived` are written as part of the language and are not imported. In this project, no code uses `$effect`: the validation results are expressed as derived values, and the only code that runs at a given moment uses `onMount`.

## 6. Rendering Logic

### Conditional rendering with `{#if}`

`Insights.svelte` shows the error message only when an error exists, and `Button.svelte` renders a link or a button.

`front_end-frameworks/svelte/src/components/sections/Insights.svelte`

```svelte
{#if error}
    <p class="text-red-500 mt-8">{error}</p>
{/if}
```

`front_end-frameworks/svelte/src/components/ui/Button.svelte`

```svelte
{#if href}
    <a
    ...
    </a>
{:else}
    <button
    ...
    </button>
{/if}
```

### Dynamic rendering with `{#each}`

`front_end-frameworks/svelte/src/components/sections/Insights.svelte`

```svelte
{#each insights as insight, index (insight.title)}
    <InsightCard
        category={insight.category}
        title={insight.title}
        description={insight.description}
        image={insight.image}
        {index}
    />
{/each}
```

The expression in parentheses is the key of the item, as in the `key` attribute of React and Vue. The same keys are used in the three projects: `step.number` in About, `feature.title` in Features and `insight.title` in Insights. In the Svelte project, the ESLint configuration reports an `{#each}` block without a key (rule `svelte/require-each-key`).

### Comparison with React and Vue

The three syntaxes express the same logic in different places. React writes conditions and loops as JavaScript expressions inside the JSX (`{error && ...}` and `.map()`). Vue puts them on the element as attributes (`v-if` and `v-for`). Svelte wraps the elements in blocks, so the condition or the loop encloses its content instead of being attached to an element. Vue loops over an element with `v-for` on that element, whereas the Svelte block can contain several sibling elements without a wrapper. The project does not use `{:else if}` or `{#await}`.

## 7. Lifecycle and Side Effects

### Svelte `onMount()`

`front_end-frameworks/svelte/src/components/sections/Insights.svelte`

```svelte
async function loadInsights() {
    try {
        insights = await getInsights();
    } catch {
        error = "Unable to load insights.";
    }
}

onMount(loadInsights);
```

### Comparison with React `useEffect()` and Vue `onMounted()`

The Svelte and Vue versions are almost identical: a function is declared and handed to a hook that runs it once the component is mounted. React has to declare the asynchronous function inside the effect and add an empty dependency array so that the effect does not run again:

`front_end-frameworks/react/src/components/sections/Insights.jsx`

```jsx
    loadInsights();
}, []);
```

The development behavior also differs. React's `StrictMode`, used in `main.jsx`, runs the effect twice in development. `main.js` in the Svelte project does not wrap the application in a similar mode, and `onMount` runs once.

### Similarities and differences in lifecycle behavior

The three versions start from an empty list, call the same `getInsights` service and store an error message when the call fails. Because the service returns local data, there is no real network request and no loading state, in any of the three projects. The project does not use the cleanup functionality of `onMount`, which is a function returned by the callback. In Svelte, an `async` function returns a promise, so a cleanup function cannot be returned from it directly, according to the documented behavior of `onMount`.

## 8. Forms and Events

### Form inputs and `bind:value`

`bind:value` links an input to a variable in both directions.

`front_end-frameworks/svelte/src/components/sections/Contact.svelte`

```svelte
<input
    id="name"
    type="text"
    bind:value={formData.name}
    autocomplete="off"
```

It plays the same role as `v-model` in Vue and replaces the pair `value` and `onChange` of React. The `autocomplete` attribute is also written as in HTML, while React uses `autoComplete`.

### Svelte event handling

Events are written as attributes with the name of the DOM event in lowercase.

`front_end-frameworks/svelte/src/components/sections/Contact.svelte`

```svelte
async function handleSubmit(e) {
    e.preventDefault();
```

```svelte
<form onsubmit={handleSubmit} class="max-w-2xl mx-auto mt-12 border border-slate-800 rounded-2xl bg-black p-8 text-left flex flex-col gap-6">
```

The page does not use any other event handler. In Svelte 5, event attributes do not have modifiers such as `.prevent`, so `preventDefault()` is called in the function, as in React. In Vue, the modifier `@submit.prevent` does this in the template.

### Form validation and submission

The validation rules, the messages and the simulated submission are the same in the three projects: at least 2 characters for the name, an `@` and a `.` in the email, at least 10 characters for the message, a disabled button while the form is invalid or sending, and a feedback message announced with `aria-live="polite"`. In Svelte, the validation uses the `$derived` values shown earlier, and the border color of each field depends on them:

```svelte
class="w-full bg-black border border-slate-800 rounded-md p-3 focus:outline-none {isNameValid ? 'focus:border-violet-500' : 'focus:border-red-500'}"
```

The submit button receives its state from the parent as props:

```svelte
disabled={!isFormValid || sending}
text={sending ? "Sending..." : "Send message"}
```

### Comparison with the React and Vue.js implementations

The logic is the same, and only the way the data is connected changes: explicit handlers in React, `v-model` in Vue and `bind:value` in Svelte. The submission function has the same steps in each framework, so the difference is limited to how the inputs are connected.

## 9. Project Organization

### Organization of the Svelte project

```text
front_end-frameworks/svelte/
  index.html
  svelte.config.js
  jsconfig.json
  public/
  src/
    main.js
    App.svelte
    global.css
    assets/images/
    components/
      cards/
      layout/
      sections/
      ui/
    data/
    services/
```

### Shared architecture between the three implementations

The `cards`, `layout`, `sections` and `ui` folders contain the same component names in the three projects. Data, services and styles are separated from the components in the same way, and each project is deployed in its own subfolder of GitHub Pages with a `deploy` script that uses `gh-pages -d dist -e front_end-frameworks/<project>`.

### Framework-specific files, dependencies and conventions

The entry point is the first file that changes.

`front_end-frameworks/svelte/src/main.js`

```js
const app = mount(App, {
  target: target,
})
```

React uses `createRoot(...).render(...)` in `main.jsx` and Vue uses `createApp(App).mount("#app")`. In Svelte, the function is `mount`, and it receives the component and an options object. The file also checks that the target element exists before mounting.

The other differences are the tools. The Svelte project uses `@sveltejs/vite-plugin-svelte` and `eslint-plugin-svelte` where the others use the React and Vue plugins. It has a minimal `svelte.config.js` and a `jsconfig.json`, which the other two projects do not have. `svelte` is listed in `devDependencies`, whereas `react` and `vue` are listed in `dependencies`. The Svelte `package.json` also has a `test` script that runs ESLint and then the build, which the React and Vue.js projects do not define.

## 10. AI-Assisted Migration

### Tools used during the migration

ChatGPT was used to understand the framework concepts, to configure the Svelte project and to prepare the migration instructions. Claude Code assisted with the migration from React to Svelte and with the comparative analyses, including this document.

### How the existing React and Vue.js projects helped

The React project was the reference for the structure, the content and the behavior. The data files, the service, the images and the global stylesheet were reused as they were, with only the icon package changed in `features.js`. The Vue.js template of `Footer` was used as a base for `Footer.svelte`, because the HTML of both versions is almost the same.

### What worked well

Because the components were already small, the migration could follow the same order as the dependencies: data and services, then the UI and card components, then the layout and the sections, and finally `App.svelte`. Every React component has a Svelte equivalent with the same name and the same folder.

Claude Code ran ESLint, the `test` script and the production build on the migrated project, and all of them passed. It also compared the React and Svelte pages in a browser: the sections have the same elements and the same classes, the page has the same text, and the heights of the sections are the same on a mobile and a tablet viewport. It exercised the contact form with invalid values, valid values, the sending state, the success state and the return to the initial message, and the results followed the rules defined in the code. In addition, I performed local checks of the application, ESLint checks, production builds and GitHub Pages deployments.

### What required review or correction

Several parts of the migration needed a Svelte-specific decision and were not copied directly:

- The `index.html` file of the initial Svelte project still had a temporary title and no description, no favicon link and no smooth-scroll classes. It was updated to match the React page.
- The `className` prop of `Button` became `class: className` in `$props()`, and the `icon: Icon` prop kept the same name as in React.
- The React `onSubmit` handler became `onsubmit`, and `e.preventDefault()` stayed in the function because Svelte 5 has no event modifiers.
- The controlled inputs became `bind:value` and the validation constants became `$derived` values.
- The comparison found the whitespace difference in the headings described in section 3. It was not changed because the layout is identical.

### How component architecture affected the migration

The separation between data, services and presentation components limited the work to the components themselves. Reusable components such as `Button`, `SectionTitle` and `SocialLink` were migrated once and then used by all sections, so a decision made in one file, such as the `class` prop, applied everywhere.

## 11. Professional Perspective

### Adapting to a new frontend framework

The three implementations show that the architecture of an application can stay the same when the framework changes. Components, props, local state, lists, conditions and forms exist in React, Vue.js and Svelte. Learning a new framework therefore mainly means learning how each of these ideas is written and where the framework behaves differently, such as the handling of whitespace, the extra classes passed to a component or the lack of event modifiers in Svelte 5.

### The importance of understanding component architecture and reactivity

Understanding the architecture makes a migration predictable, because each file has a known role and a known equivalent. Understanding reactivity prevents translation mistakes. For example, the React code replaces the form object with a new one, while the Svelte code assigns to the properties of a `$state` object. Copying the React pattern into Svelte would work in some cases, but it would hide the model of the framework.

### How AI can assist framework migration

AI is useful for the repetitive part of a migration: converting syntax, moving the data files, applying the same change to many components and running the project checks. In this project, it handled the translation of the components and the checks described in section 10.

### Why developers still need to read, understand, test and validate generated code

The differences found in this project, such as the heading whitespace and the missing information in `index.html`, were not syntax errors. They appeared only when the result was compared with the reference and tested. A developer must also be able to explain each line of the generated code, including why `Button.svelte` renames the `class` prop and why `Insights.svelte` uses `onMount`. Automatic checks confirm that the code compiles and follows the lint rules, but they do not confirm that the application behaves like the original.

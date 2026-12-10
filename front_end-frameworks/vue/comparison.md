# React and Vue.js Framework Analysis

This document compares two implementations of the same Agentic AI landing page. The first one is built with React 19 (`front_end-frameworks/react/`) and the second one with Vue 3 (`front_end-frameworks/vue/`). Both use Vite and Tailwind CSS, and both display the same sections: Header, Hero, About, Features, Insights, Contact and Footer.

All code excerpts come from these two projects. File paths are relative to the repository root, and `...` marks lines that were left out.

## 1. Components

### React components

In this project, each React component is a JavaScript function that returns JSX. It is written in a `.jsx` file and exported with `export default`.

`front_end-frameworks/react/src/components/cards/StatCard.jsx`

```jsx
function StatCard({ value, label }) {
    return (
        <div className="border border-slate-800 rounded-xl bg-black p-6">
            <p className="text-4xl font-black text-violet-300">
                {value}
            </p>
            <p className="text-sm text-slate-400">
                {label}
            </p>
        </div>
    )
}

export default StatCard
```

### Vue components

Each Vue component is a Single-File Component (`.vue`). The logic goes in a `<script setup>` block and the markup goes in a `<template>` block. No explicit export is needed.

`front_end-frameworks/vue/src/components/cards/StatCard.vue`

```vue
<script setup>
defineProps({
    value: { type: String, required: true },
    label: { type: String, required: true }
});

defineOptions({ name: "StatCard" });
</script>

<template>
    <div class="border border-slate-800 rounded-xl bg-black p-6">
        <p class="text-4xl font-black text-violet-300">
            {{ value }}
        </p>
        <p class="text-sm text-slate-400">
            {{ label }}
        </p>
    </div>
</template>
```

### Similarities

Both frameworks split the interface into small reusable components. In both projects, `StatCard` is used four times in the Hero section, and `Button`, `SectionBadge` and `SectionTitle` are shared between several sections. Components are imported and then used like HTML tags, for example `<Header />` in `App.jsx` and `App.vue`.

### Differences

A React component is a plain function, so logic and markup live in the same JavaScript code. A Vue component separates them into blocks inside one file.

The Vue project also names its components with `defineOptions`, for example `AppHeader` in `Header.vue` and `AppButton` in `Button.vue`. Vue's style rules recommend multi-word component names to avoid conflicts with HTML elements, and the ESLint configuration of the project applies this rule. The React project has no equivalent rule.

Neither project uses class components, the Vue Options API for component logic, React `children` or Vue slots. The text of a button is passed as a `text` prop in both versions.

## 2. Templates

### JSX

React describes the interface with JSX, a syntax that looks like HTML inside JavaScript. JavaScript expressions are written between single braces. Some attribute names differ from HTML, such as `className` and `htmlFor`.

`front_end-frameworks/react/src/components/layout/Footer.jsx`

```jsx
© {new Date().getFullYear()}{" "}
```

The `{" "}` expression is needed here to keep a space between the year and the link on the next line.

### Vue templates

Vue templates are based on standard HTML. Text is inserted with double braces, dynamic attributes start with `:`, and standard names such as `class` and `for` are kept.

`front_end-frameworks/vue/src/components/layout/Footer.vue`

```js
const currentYear = new Date().getFullYear();
```

```vue
© {{ currentYear }}
```

The year is calculated in the script and the template only displays it.

The two syntaxes also differ when a class depends on a condition. React builds a string with a template literal, while Vue accepts an array.

`front_end-frameworks/react/src/components/cards/InsightCard.jsx`

```jsx
<article className={`relative border border-slate-800 rounded-xl bg-black overflow-hidden min-h-80 flex flex-col justify-end ${index === 0 ? "sm:col-span-2" : ""}`}>
```

`front_end-frameworks/vue/src/components/cards/InsightCard.vue`

```vue
<article
    :class="[
        'relative border border-slate-800 rounded-xl bg-black overflow-hidden min-h-80 flex flex-col justify-end',
        index === 0 ? 'sm:col-span-2' : ''
    ]"
>
```

### Advantages and disadvantages

JSX gives direct access to JavaScript. Conditions, loops and variables work as they do elsewhere in the code, which avoids learning a separate template syntax. Its drawbacks are that it mixes markup and logic, and that long `className` strings or nested expressions can become hard to read.

Vue templates stay close to HTML, so the structure of a page such as `Footer.vue` is easy to follow. Directives make conditions and loops visible directly on the elements. The drawback is that directives such as `v-if`, `v-for` and `v-model` are specific to Vue and must be learned.

## 3. Props

### React props

React props are the arguments of the component function. The project destructures them in the function signature and sets default values there.

`front_end-frameworks/react/src/components/ui/SectionTitle.jsx`

```jsx
function SectionTitle({
    title,
    highlight,
    as: Tag = "h2",
    highlightClassName = ""
}) {
```

### Vue props

Vue props are declared with `defineProps`. Each prop has a type and is either required or has a default value.

`front_end-frameworks/vue/src/components/ui/SectionTitle.vue`

```js
const props = defineProps({
    title: { type: String, required: true },
    highlight: { type: String, required: true },
    as: { type: String, default: "h2" },
    highlightClassName: { type: String, default: "" }
});
```

In a template, a camelCase prop can be written in kebab-case. `Hero.vue` passes `highlight-class-name="block"`, while `Hero.jsx` passes `highlightClassName="block"`.

### Similarities and differences

In both frameworks, data flows from the parent to the child. None of the components of the project modifies the props it receives, which is the expected practice with both frameworks. Props can carry strings, numbers, booleans and even components, as shown by the `icon` prop of `FeatureCard`.

The main difference is validation. Vue checks the declared types and shows a warning in the console during development if a value is wrong or missing. The React project uses neither TypeScript nor PropTypes, so no such check exists.

Extra CSS classes are also handled differently. In `Header.jsx` and `Header.vue`, the parent gives layout classes to the button. React needs an explicit `className` prop in `Button.jsx`:

```jsx
className={`${base} ${styles[variant]} ${className}`}
```

`Button.vue` does not declare a `class` prop. Vue automatically adds the `class` given by the parent to the root element of the child. This behavior is called attribute fallthrough.

```vue
:class="[base, styles[props.variant]]"
```

## 4. State Management

### React state

React stores local state with the `useState` hook. It returns the current value and a function that updates it.

`front_end-frameworks/react/src/components/sections/Contact.jsx`

```jsx
const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
});

const [sending, setSending] = useState(false);
```

Values calculated from the state, such as the validation results, are ordinary constants. They are recalculated each time the component renders.

```jsx
const isNameValid = formData.name.length >= 2;
```

### Vue reactive state

The Vue version uses `reactive` for the form object, `ref` for single values and `computed` for derived values.

`front_end-frameworks/vue/src/components/sections/Contact.vue`

```js
const formData = reactive({
    name: "",
    email: "",
    message: ""
});

const sending = ref(false);
```

```js
const isNameValid = computed(() => formData.name.length >= 2);
```

A `ref` is read and written with `.value` in the script, for example `sending.value = true`. The template unwraps it automatically, so it only uses `sending`.

### Similarities and differences

In both versions, changing the state updates the interface without manual DOM manipulation. The state is local to the component that needs it.

The way to update it is different. React expects a new value through the setter function, and the component function runs again. Vue lets the code modify the reactive value directly, tracks which parts of the interface depend on it and updates them. The `<script setup>` code itself runs only once for each component instance. A `computed` value is also cached until one of its dependencies changes.

Neither project uses a global state solution such as React Context, Redux or Pinia. The application is small and no state is shared between sections.

## 5. Lifecycle

The Insights section is the only part of the application that runs code at a specific moment of the component lifecycle. It loads data once the component is mounted.

### React lifecycle logic

React uses the `useEffect` hook. The empty dependency array means that the effect runs after the component mounts and not after later updates.

`front_end-frameworks/react/src/components/sections/Insights.jsx`

```jsx
useEffect(() => {
    async function loadInsights() {
        try {
            const data = await getInsights();
            setInsights(data);
        } catch {
            setError("Unable to load insights.");
        }
    }

    loadInsights();
}, []);
```

The asynchronous function is declared inside the effect because the effect callback itself should not be `async`. In development, the `StrictMode` wrapper in `main.jsx` runs the effect twice to help detect problems. This does not happen in the production build.

### Vue lifecycle logic

Vue provides a hook for each lifecycle stage. The project uses `onMounted`.

`front_end-frameworks/vue/src/components/sections/Insights.vue`

```js
async function loadInsights() {
    try {
        insights.value = await getInsights();
    } catch {
        error.value = "Unable to load insights.";
    }
}

onMounted(loadInsights);
```

### Similarities and differences

Both versions start with an empty array, call the same `getInsights` service after the component is mounted and handle errors with `try` and `catch`. The service returns local data from `src/data/insights.js`, so there is no real network request.

React groups side effects in `useEffect` and controls when they run with the dependency array. Vue uses a hook whose name states the moment when it runs. Neither project uses cleanup logic (a function returned by `useEffect`, or `onUnmounted`), watchers or a loading indicator.

## 6. Conditional Rendering

### React conditional rendering

React uses normal JavaScript. `Insights.jsx` displays the error message with the `&&` operator:

```jsx
{error && (
    <p className="text-red-500 mt-8">{error}</p>
)}
```

`Button.jsx` returns a link when an `href` is provided, and a button otherwise:

```jsx
if (href) {
    return (
        <a
            ...
        </a>
    )
}

return (
    <button
        ...
    </button>
)
```

### Vue conditional rendering

Vue uses directives in the template.

`front_end-frameworks/vue/src/components/sections/Insights.vue`

```vue
<p v-if="error" class="text-red-500 mt-8">{{ error }}</p>
```

`front_end-frameworks/vue/src/components/ui/Button.vue`

```vue
<a
    v-if="props.href"
    ...
</a>

<button
    v-else
    ...
</button>
```

### Similarities and differences

In both cases, the element is not added to the DOM when the condition is false. React can use any JavaScript construct, including an early `return`. Vue expresses the same logic with `v-if` and `v-else` on the elements.

Small choices between two values use a ternary operator in both projects, such as `sending ? "Sending..." : "Send message"` for the submit button. The projects do not use `v-else-if` or `v-show`.

## 7. Dynamic Rendering

### React dynamic rendering

Lists are rendered with the JavaScript `map` method.

`front_end-frameworks/react/src/components/sections/Insights.jsx`

```jsx
{insights.map((insight, index) => (
    <InsightCard
        key={insight.title}
        category={insight.category}
        title={insight.title}
        description={insight.description}
        image={insight.image}
        index={index}
    />
))}
```

The `index` is passed to the card so that the first one can span two columns.

### Vue dynamic rendering

Vue uses the `v-for` directive.

`front_end-frameworks/vue/src/components/sections/Insights.vue`

```vue
<InsightCard
    v-for="(insight, index) in insights"
    :key="insight.title"
    :category="insight.category"
    :title="insight.title"
    :description="insight.description"
    :image="insight.image"
    :index="index"
/>
```

### Dynamic elements and components

Both projects also choose an element or a component at runtime. In React, the value is stored in a variable that starts with a capital letter and is used as a tag.

`front_end-frameworks/react/src/components/cards/FeatureCard.jsx`

```jsx
function FeatureCard({ icon: Icon, title, description }) {
```

```jsx
<Icon className="w-6 h-6 text-white" />
```

Vue uses the built-in `<component>` element with the `:is` attribute.

`front_end-frameworks/vue/src/components/cards/FeatureCard.vue`

```vue
<component :is="icon" class="w-6 h-6 text-white" />
```

The same technique lets `SectionTitle` render an `h1` in the Hero section and an `h2` elsewhere.

### Similarities and differences

Both frameworks use a `key` to identify the items of a list between updates. In the React and Vue.js implementations of this project, each rendered list uses a unique value from the data as its key: `step.number` in About, `feature.title` in Features and `insight.title` in Insights. React writes the loop as a JavaScript expression, while Vue attaches it to the repeated element.

## 8. Forms

The contact form has three fields, live validation, a disabled submit button and a simulated submission of 1.5 seconds. It does not send data to a server.

### React form management

The React form uses controlled inputs. The state gives each input its value, and `onChange` writes the new value back into the state.

`front_end-frameworks/react/src/components/sections/Contact.jsx`

```jsx
value={formData.name}
onChange={(e) => setFormData({ ...formData, name: e.target.value })}
```

The spread syntax copies the other fields before replacing `name`.

### Vue form management

Vue connects the input and the state with `v-model`, which works in both directions.

`front_end-frameworks/vue/src/components/sections/Contact.vue`

```vue
v-model="formData.name"
```

After a submission, React replaces the whole object with `setFormData`, whereas Vue empties each property:

```js
formData.name = "";
formData.email = "";
formData.message = "";
```

### Similarities and differences

The validation rules are identical: at least 2 characters for the name, an `@` and a `.` in the email address, and at least 10 characters for the message. The class of each field changes the border color shown when the field has focus: violet when the value is valid and red when it is not. The submit button is disabled while the form is invalid or sending. The feedback paragraph uses `aria-live="polite"` so that screen readers can announce changes.

The difference is mainly the amount of code. `v-model` replaces the `value` and `onChange` pair. React makes each update explicit, which is longer but shows clearly how the data changes. Neither project uses a form or validation library.

## 9. Events

The only event handler written by hand for the whole page is the form submission. React also writes an `onChange` handler for each input, as described in the previous section, while Vue handles the input updates with `v-model`.

### React event handling

React attaches handlers with camelCase props such as `onSubmit` and `onChange`. Preventing the page reload is done inside the function.

`front_end-frameworks/react/src/components/sections/Contact.jsx`

```jsx
async function handleSubmit(e) {
    e.preventDefault();
```

```jsx
<form onSubmit={handleSubmit} className="max-w-2xl mx-auto mt-12 border border-slate-800 rounded-2xl bg-black p-8 text-left flex flex-col gap-6">
```

### Vue event handling

Vue listens to events with `@`. The `.prevent` modifier calls `preventDefault`, so the function only contains the application logic.

`front_end-frameworks/vue/src/components/sections/Contact.vue`

```vue
<form @submit.prevent="handleSubmit" class="max-w-2xl mx-auto mt-12 border border-slate-800 rounded-2xl bg-black p-8 text-left flex flex-col gap-6">
```

### Similarities and differences

Both versions react to the native `submit` event of the form and call an asynchronous `handleSubmit` function. React handles the default behavior in JavaScript, and Vue declares it in the template.

Navigation does not use any JavaScript event in either project. `Header` and `Footer` contain standard anchor links such as `href="#about-section"`, and smooth scrolling comes from the `scroll-smooth` class in `index.html`. No router is installed. There are also no click handlers, no custom events (`$emit` or `defineEmits`) and no callback props.

## 10. Project Organization

### React project structure

```text
front_end-frameworks/react/
  index.html
  src/
    main.jsx
    App.jsx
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

### Vue project structure

```text
front_end-frameworks/vue/
  index.html
  src/
    main.js
    App.vue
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

### Similarities and differences

The two projects follow the same organization. `layout` contains the header and footer, `sections` contains the page sections, `cards` contains the three card components and `ui` contains small shared elements. Data is separated from the markup in `data`, and `services` isolates the way Insights data is retrieved. Both are deployed to their own subfolder on GitHub Pages with the `deploy` script of `package.json`.

The differences come from the framework tools. React starts the application in `main.jsx`:

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

Vue starts it in `main.js`:

```js
createApp(App).mount("#app");
```

The Vite plugin, the ESLint plugin and the icon package also change (`lucide-react` is replaced by `lucide-vue-next`). The data files and `global.css` are the same in both projects, except for the icon import in `features.js` and the final newline of some files. This shows that data and styles are largely independent of the framework.

## 11. AI-Assisted Migration

### AI tools used

I used ChatGPT as a learning assistant to understand the concepts of both frameworks. I used Claude Code to migrate the React application to Vue.js. Claude Code also helped draft this analysis from the source files of the two projects.

### What worked well

The migration preserved the design, the content, the general organization and the features of the React application. The component structure could be transferred almost one to one, and the Tailwind classes were kept. Static `className` attributes became `class`, and conditional class strings became `:class` bindings.

### Verification

The checks done on the Vue.js version are of three different kinds.

- Functional checks: I tested the design, the responsive layout, the navigation, the form and the other features manually in the local application.
- Automatic checks: I ran ESLint and the production build, and I deployed the application to GitHub Pages.
- Code analysis: while writing this analysis, the code excerpts were compared with the source files of both projects.

### What required manual corrections

No manual correction of the Vue source code was needed after the migration. The difficulty I met was related to the working environment and not to the code itself.

The migration was first carried out in a cloud environment. The changes made by Claude Code did not appear in VS Code because the files were modified on a remote machine. After a commit and a push from that environment, I retrieved the changes locally with Git. Git is the method I used in this project, and it is not the only possible way to transfer files between two environments.

### Lessons learned

In this project, the cloud environment and my local computer had separate copies of the files. With Git, a change made in the cloud became available locally only after it was committed, pushed and retrieved.

The migration shows how React concepts map to Vue concepts in this application: `useState` corresponds to `ref` and `reactive`, `useEffect` to `onMounted`, `map` to `v-for`, and controlled inputs to `v-model`. These are not exact equivalents, as explained in the previous sections.

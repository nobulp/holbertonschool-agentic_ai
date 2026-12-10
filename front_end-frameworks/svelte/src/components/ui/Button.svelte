<script>
    let {
        text,
        href,
        variant = "primary",
        class: className = "",
        type = "button",
        disabled = false
    } = $props();

    const base = "font-semibold rounded-md";

    const styles = {
        primary: "px-4 py-2 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-500/40",
        secondary: "px-4 py-2 border border-slate-800 bg-black hover:bg-slate-900",
        header: "px-3 md:px-4 py-2 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-500/40",
        submit: "w-full px-4 py-3 text-white bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
    };
</script>

{#if href}
    <a
        {href}
        target="_blank"
        rel="noopener noreferrer"
        class="{base} {styles[variant]} {className}"
    >
        {text}
    </a>
{:else}
    <button
        {type}
        {disabled}
        class="{base} {styles[variant]} {className}"
    >
        {text}
    </button>
{/if}

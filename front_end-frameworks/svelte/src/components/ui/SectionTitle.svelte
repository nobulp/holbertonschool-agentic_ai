<script>
    let {
        title,
        highlight,
        as: Tag = "h2",
        highlightClassName = ""
    } = $props();

    const size = $derived(
        Tag === "h1"
            ? "text-5xl md:text-7xl"
            : "text-4xl md:text-5xl"
    );
</script>

<svelte:element this={Tag} class="{size} font-black tracking-tight leading-none">
    {title}
    <span class="text-violet-300 {highlightClassName}">
        {highlight}
    </span>
</svelte:element>

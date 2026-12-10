<script>
    import { onMount } from "svelte";
    import { getInsights } from "../../services/insightsService.js";
    import InsightCard from "../cards/InsightCard.svelte";
    import SectionBadge from "../ui/SectionBadge.svelte";
    import SectionTitle from "../ui/SectionTitle.svelte";

    let insights = $state([]);
    let error = $state("");

    async function loadInsights() {
        try {
            insights = await getInsights();
        } catch {
            error = "Unable to load insights.";
        }
    }

    onMount(loadInsights);
</script>

<section id="insights-section" class="text-center py-24 max-w-6xl mx-auto px-6">

    <SectionBadge text="✦ Insights ✦" />

    <SectionTitle
        title="Explore Agentic AI"
        highlight="Through real-world scenes"
        highlightClassName="block"
    />

    {#if error}
        <p class="text-red-500 mt-8">{error}</p>
    {/if}

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
        {#each insights as insight, index (insight.title)}
            <InsightCard
                category={insight.category}
                title={insight.title}
                description={insight.description}
                image={insight.image}
                {index}
            />
        {/each}
    </div>

</section>

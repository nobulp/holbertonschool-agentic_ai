<script>
    import features from "../../data/features.js";
    import FeatureCard from "../cards/FeatureCard.svelte";
    import SectionBadge from "../ui/SectionBadge.svelte";
    import SectionTitle from "../ui/SectionTitle.svelte";
</script>

<section id="features-section" class="text-center py-24 max-w-6xl mx-auto px-6">

    <SectionBadge text="✦ Features ✦" />

    <SectionTitle
        title="Everything You Need to Build"
        highlight="With powerful AI agents"
        highlightClassName="block"
    />

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
        {#each features as feature (feature.title)}
            <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
            />
        {/each}
    </div>

</section>

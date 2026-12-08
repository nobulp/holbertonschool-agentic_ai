<script setup>
import features from "../../data/features.js";
import FeatureCard from "../cards/FeatureCard.vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";

defineOptions({ name: "FeaturesSection" });
</script>

<template>
    <section id="features-section" class="text-center py-24 max-w-6xl mx-auto px-6">

        <SectionBadge text="✦ Features ✦" />

        <SectionTitle
            title="Everything You Need to Build"
            highlight="With powerful AI agents"
            highlight-class-name="block"
        />

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
            <FeatureCard
                v-for="feature in features"
                :key="feature.title"
                :icon="feature.icon"
                :title="feature.title"
                :description="feature.description"
            />
        </div>

    </section>
</template>

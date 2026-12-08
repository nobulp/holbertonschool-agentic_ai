<script setup>
import { ref, onMounted } from "vue";
import { getInsights } from "../../services/insightsService.js";
import InsightCard from "../cards/InsightCard.vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";

defineOptions({ name: "InsightsSection" });

const insights = ref([]);
const error = ref("");

async function loadInsights() {
    try {
        insights.value = await getInsights();
    } catch {
        error.value = "Unable to load insights.";
    }
}

onMounted(loadInsights);
</script>

<template>
    <section id="insights-section" class="text-center py-24 max-w-6xl mx-auto px-6">

        <SectionBadge text="✦ Insights ✦" />

        <SectionTitle
            title="Explore Agentic AI"
            highlight="Through real-world scenes"
            highlight-class-name="block"
        />

        <p v-if="error" class="text-red-500 mt-8">{{ error }}</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
            <InsightCard
                v-for="(insight, index) in insights"
                :key="insight.title"
                :category="insight.category"
                :title="insight.title"
                :description="insight.description"
                :image="insight.image"
                :index="index"
            />
        </div>

    </section>
</template>

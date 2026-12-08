<script setup>
import { computed } from "vue";

const props = defineProps({
    title: { type: String, required: true },
    highlight: { type: String, required: true },
    as: { type: String, default: "h2" },
    highlightClassName: { type: String, default: "" }
});

defineOptions({ name: "SectionTitle" });

const size = computed(() =>
    props.as === "h1"
        ? "text-5xl md:text-7xl"
        : "text-4xl md:text-5xl"
);
</script>

<template>
    <component :is="props.as" :class="[size, 'font-black tracking-tight leading-none']">
        {{ props.title }}
        <span :class="['text-violet-300', props.highlightClassName]">
            {{ props.highlight }}
        </span>
    </component>
</template>

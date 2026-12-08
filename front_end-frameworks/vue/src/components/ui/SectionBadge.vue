<script setup>
defineProps({
    text: { type: String, required: true }
});

defineOptions({ name: "SectionBadge" });
</script>

<template>
    <span class="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm px-4 py-2 mb-6">
        {{ text }}
    </span>
</template>

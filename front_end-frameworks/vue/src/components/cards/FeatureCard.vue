<script setup>
defineProps({
    icon: { type: [Object, Function], required: true },
    title: { type: String, required: true },
    description: { type: String, required: true }
});

defineOptions({ name: "FeatureCard" });
</script>

<template>
    <article class="flex flex-col items-start text-left border border-slate-800 rounded-xl bg-black p-6">

        <div class="bg-violet-500 rounded-md p-2 shadow-lg shadow-violet-500/40 mb-4">
            <component :is="icon" class="w-6 h-6 text-white" />
        </div>

        <h3 class="font-bold text-lg">{{ title }}</h3>

        <p class="text-sm text-slate-400 mt-2">{{ description }}</p>

    </article>
</template>

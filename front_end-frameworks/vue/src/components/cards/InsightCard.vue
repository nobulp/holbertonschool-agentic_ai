<script setup>
defineProps({
    category: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    index: { type: Number, required: true }
});

defineOptions({ name: "InsightCard" });
</script>

<template>
    <article
        :class="[
            'relative border border-slate-800 rounded-xl bg-black overflow-hidden min-h-80 flex flex-col justify-end',
            index === 0 ? 'sm:col-span-2' : ''
        ]"
    >

        <img
            :src="image"
            :alt="title"
            class="absolute inset-0 w-full h-full object-cover"
        />

        <div class="absolute inset-0 bg-linear-to-t from-black via-black/80 to-transparent"></div>
        <div class="relative p-6 text-left">
            <span class="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs px-3 py-1 backdrop-blur-sm">
                {{ category }}
            </span>
            <h3 class="font-bold text-lg mt-3">
                {{ title }}
            </h3>
            <p class="text-sm text-slate-300 mt-2">
                {{ description }}
            </p>
        </div>

    </article>
</template>

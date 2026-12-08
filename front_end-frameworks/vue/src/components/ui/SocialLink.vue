<script setup>
defineProps({
    href: { type: String, required: true },
    label: { type: String, required: true },
    icon: { type: String, required: true }
});

defineOptions({ name: "SocialLink" });
</script>

<template>
    <a
        :href="href"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="label"
        class="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-violet-500"
    >
        <i :class="['bi', icon]" aria-hidden="true"></i>
    </a>
</template>

<script setup>
defineProps({
    value: { type: String, required: true },
    label: { type: String, required: true }
});

defineOptions({ name: "StatCard" });
</script>

<template>
    <div class="border border-slate-800 rounded-xl bg-black p-6">
        <p class="text-4xl font-black text-violet-300">
            {{ value }}
        </p>
        <p class="text-sm text-slate-400">
            {{ label }}
        </p>
    </div>
</template>

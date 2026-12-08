<script setup>
const props = defineProps({
    text: { type: String, required: true },
    href: { type: String, default: "" },
    variant: { type: String, default: "primary" },
    type: { type: String, default: "button" },
    disabled: { type: Boolean, default: false }
});

defineOptions({ name: "AppButton" });

const base = "font-semibold rounded-md";

const styles = {
    primary: "px-4 py-2 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-500/40",
    secondary: "px-4 py-2 border border-slate-800 bg-black hover:bg-slate-900",
    header: "px-3 md:px-4 py-2 text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-500/40",
    submit: "w-full px-4 py-3 text-white bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
};
</script>

<template>
    <a
        v-if="props.href"
        :href="props.href"
        target="_blank"
        rel="noopener noreferrer"
        :class="[base, styles[props.variant]]"
    >
        {{ props.text }}
    </a>

    <button
        v-else
        :type="props.type"
        :disabled="props.disabled"
        :class="[base, styles[props.variant]]"
    >
        {{ props.text }}
    </button>
</template>

<script setup>
import { BrainCircuit } from "lucide-vue-next";

defineOptions({ name: "AppBrand" });
</script>

<template>
    <div class="flex items-center gap-2">
        <span class="w-8 h-8 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
            <BrainCircuit :size="20" aria-hidden="true" />
        </span>

        <span class="text-base font-bold whitespace-nowrap">
            Agentic AI
        </span>
    </div>
</template>

<script setup>
import steps from "../../data/steps.js";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";

defineOptions({ name: "AboutSection" });
</script>

<template>
    <section id="about-section" class="text-center py-24 max-w-6xl mx-auto px-6">
        <SectionBadge text="✦ What is Agentic AI? ✦" />

        <SectionTitle
            title="AI that does more than answer"
            highlight="It acts with purpose"
            highlight-class-name="block"
        />
        <p class="text-sm md:text-base text-slate-300 block mx-auto text-left max-w-2xl mt-8">Agentic AI refers to artificial intelligence systems designed to pursue goals, make decisions, use tools, and adapt their actions across multiple steps. Instead of only responding to a single prompt, an AI agent can break down a task, plan a strategy, execute actions, evaluate results, and continue until the objective is reached. </p>
        <div class="flex flex-col md:flex-row justify-center items-center gap-4 mt-12"></div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 text-left">
            <div class="border border-slate-800 rounded-xl bg-black p-6">
                <div>
                    <h3 class="text-lg font-bold text-white">Traditional AI</h3>
                    <p class="text-sm text-slate-400 mt-2">Responds to direct instructions, generates content, answers questions, or analyzes information within a limited interaction.</p>
                </div>

                <hr class="border-slate-800 my-6" />

                <div>
                    <h3 class="text-lg font-bold text-violet-300">Agentic AI</h3>
                    <p class="text-sm text-slate-400 mt-2">Understands a goal, chooses actions, uses external tools, follows a plan, and adjusts its behavior based on feedback.</p>
                </div>
            </div>

            <div class="flex flex-col gap-6">
                <div v-for="step in steps" :key="step.number" class="flex items-start gap-4">
                    <span class="bg-violet-600 rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                        {{ step.number }}
                    </span>
                    <div>
                        <h3 class="font-bold">{{ step.title }}</h3>
                        <p class="text-sm text-slate-400">{{ step.description }}</p>
                    </div>
                </div>
            </div>
        </div>

    </section>
</template>

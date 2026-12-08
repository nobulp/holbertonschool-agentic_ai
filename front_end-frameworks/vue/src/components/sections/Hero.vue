<script setup>
import StatCard from "../cards/StatCard.vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";
import Button from "../ui/Button.vue";

defineOptions({ name: "HeroSection" });
</script>

<template>
    <section id="hero-section" class="gradient-background text-center pt-36 pb-24">

        <div class="max-w-6xl mx-auto px-6">

            <SectionBadge text="✦ The future of coding ✦" />

            <SectionTitle
                title="Build smarter workflows"
                highlight="with Agentic AI"
                as="h1"
                highlight-class-name="block"
            />

            <p class="text-sm md:text-base text-slate-300 max-w-2xl mx-auto mt-8">
                Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
            </p>

            <div class="flex flex-col md:flex-row justify-center items-center gap-4 mt-12">
                <Button
                    text="Start learning with Holberton School →"
                    href="https://www.holbertonschool.fr/"
                />

                <Button
                    text="Methodology"
                    href="https://www.holbertonschool.fr/methodologie"
                    variant="secondary"
                />
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-4xl mx-auto">
                <StatCard value="10K+" label="Active agents" />
                <StatCard value="99.9%" label="Uptime" />
                <StatCard value="50M+" label="Tasks automated" />
                <StatCard value="24/7" label="Support" />
            </div>

        </div>

    </section>
</template>

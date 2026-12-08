<script setup>
import Brand from "../ui/Brand.vue";
import Button from "../ui/Button.vue";

defineOptions({ name: "AppHeader" });
</script>

<template>
    <header class="fixed z-50 top-0 left-0 w-full bg-black shadow-md text-white">
        <div class="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

            <Brand />

            <nav class="hidden md:flex gap-8 ml-auto text-sm text-slate-400">
                <a href="#about-section" class="hover:text-white transition-colors">About</a>
                <a href="#features-section" class="hover:text-white transition-colors">Features</a>
                <a href="#insights-section" class="hover:text-white transition-colors">Insights</a>
                <a href="#contact-section" class="hover:text-white transition-colors">Contact</a>
            </nav>

            <Button
                text="Enroll now"
                href="https://www.holbertonschool.fr/admission"
                variant="header"
                class="ml-8 whitespace-nowrap text-sm"
            />

        </div>
    </header>
</template>

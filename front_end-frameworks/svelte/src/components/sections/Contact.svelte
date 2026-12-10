<script>
    import { FolderCode, Users, Sparkles, User, AtSign, Mail } from "@lucide/svelte";
    import SectionBadge from "../ui/SectionBadge.svelte";
    import SectionTitle from "../ui/SectionTitle.svelte";
    import Button from "../ui/Button.svelte";

    const DEFAULT_FEEDBACK = "Please fill all required fields.";

    let formData = $state({
        name: "",
        email: "",
        message: ""
    });

    let sending = $state(false);
    let feedback = $state(DEFAULT_FEEDBACK);

    const isNameValid = $derived(formData.name.length >= 2);
    const isEmailValid = $derived(formData.email.includes("@") && formData.email.includes("."));
    const isMessageValid = $derived(formData.message.length >= 10);

    const isFormValid = $derived(isNameValid && isEmailValid && isMessageValid);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!isFormValid || sending) return;

        sending = true;
        feedback = "Sending message...";

        await new Promise(resolve => setTimeout(resolve, 1500));

        formData.name = "";
        formData.email = "";
        formData.message = "";

        sending = false;
        feedback = "Your message has been sent successfully.";

        setTimeout(() => {
            feedback = DEFAULT_FEEDBACK;
        }, 3000);
    }
</script>

<section id="contact-section" class="gradient-background text-center py-24 px-6">

    <SectionBadge text="✦ Start your AI journey ✦" />

    <SectionTitle
        title="Ready to Explore"
        highlight="Agentic AI?"
        highlightClassName="block"
    />

    <div class="flex flex-col md:flex-row justify-center items-center gap-4 mt-12">
        <Button
            text="Enroll at Holberton School →"
            href="https://www.holbertonschool.fr/admission"
        />

        <Button
            text="Need more information?"
            href="https://www.holbertonschool.fr/contact"
            variant="secondary"
        />
    </div>

    <div class="flex flex-col md:flex-row justify-center items-center gap-6 mt-8 text-sm text-slate-400">

        <div class="flex items-center gap-2">
            <FolderCode class="w-4 h-4 text-violet-500" />
            <span class="text-sm md:text-base text-slate-300 block">
                Project-based learning
            </span>
        </div>

        <div class="flex items-center gap-2">
            <Users class="w-4 h-4 text-violet-500" />
            <span class="text-sm md:text-base text-slate-300 block">
                Peer learning environment
            </span>
        </div>

        <div class="flex items-center gap-2">
            <Sparkles class="w-4 h-4 text-violet-500" />
            <span class="text-sm md:text-base text-slate-300 block">
                AI-powered workflows
            </span>
        </div>

    </div>

    <form onsubmit={handleSubmit} class="max-w-2xl mx-auto mt-12 border border-slate-800 rounded-2xl bg-black p-8 text-left flex flex-col gap-6">

        <div class="flex flex-col gap-2">
            <label for="name" class="flex items-center gap-2 text-sm">
                <User class="w-4 h-4 text-violet-500" />
                Full name
            </label>

            <input
                id="name"
                type="text"
                bind:value={formData.name}
                autocomplete="off"
                placeholder="Your full name..."
                class="w-full bg-black border border-slate-800 rounded-md p-3 focus:outline-none {isNameValid ? 'focus:border-violet-500' : 'focus:border-red-500'}"
            />
        </div>

        <div class="flex flex-col gap-2">
            <label for="email" class="flex items-center gap-2 text-sm">
                <AtSign class="w-4 h-4 text-violet-500" />
                Email address
            </label>

            <input
                id="email"
                type="email"
                bind:value={formData.email}
                autocomplete="off"
                placeholder="Your@example.com"
                class="w-full bg-black border border-slate-800 rounded-md p-3 focus:outline-none {isEmailValid ? 'focus:border-violet-500' : 'focus:border-red-500'}"
            />
        </div>

        <div class="flex flex-col gap-2">
            <label for="message" class="flex items-center gap-2 text-sm">
                <Mail class="w-4 h-4 text-violet-500" />
                Message
            </label>

            <textarea
                id="message"
                bind:value={formData.message}
                autocomplete="off"
                placeholder="Tell us about your project or learning goals!"
                rows="4"
                class="w-full bg-black border border-slate-800 rounded-md p-3 focus:outline-none {isMessageValid ? 'focus:border-violet-500' : 'focus:border-red-500'}"
            ></textarea>
        </div>

        <Button
            type="submit"
            variant="submit"
            disabled={!isFormValid || sending}
            text={sending ? "Sending..." : "Send message"}
        />

        <p class="text-center text-sm text-slate-400" aria-live="polite">
            {feedback}
        </p>

    </form>

</section>

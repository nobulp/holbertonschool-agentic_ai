<script>
    let { icon: Icon, title, description } = $props();
</script>

<article class="flex flex-col items-start text-left border border-slate-800 rounded-xl bg-black p-6">

    <div class="bg-violet-500 rounded-md p-2 shadow-lg shadow-violet-500/40 mb-4">
        <Icon class="w-6 h-6 text-white" />
    </div>

    <h3 class="font-bold text-lg">{title}</h3>

    <p class="text-sm text-slate-400 mt-2">{description}</p>

</article>

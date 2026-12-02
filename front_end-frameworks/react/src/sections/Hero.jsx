function Hero() {
    return (
        <section id="hero-section"className="text-center pt-36 pb-24">
            <span className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm px-4 py-2 mb-6">✦ The future of coding ✦</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">Build smarter workflows<span className="text-violet-300 block">with Agentic AI</span></h1>
            <p className="text-sm md:text-base text-slate-300 block">Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation. </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-12">
    <a href="#" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40">
        Start learning with Holberton School →
    </a>
    <a href="#" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md border border-slate-800 bg-black hover:bg-slate-900">
        Methodology
    </a>
</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
    <div className="border border-slate-800 rounded-xl bg-black p-6">
        <p className="text-4xl font-black text-violet-300">10K+</p>
        <p className="text-sm text-slate-500">Active agents</p>
    </div>
    <div className="border border-slate-800 rounded-xl bg-black p-6">
        <p className="text-4xl font-black text-violet-300">99.9%</p>
        <p className="text-sm text-slate-500">Uptime</p>
    </div>
    <div className="border border-slate-800 rounded-xl bg-black p-6">
        <p className="text-4xl font-black text-violet-300">50M+</p>
        <p className="text-sm text-slate-500">Tasks automated</p>
    </div>
    <div className="border border-slate-800 rounded-xl bg-black p-6">
        <p className="text-4xl font-black text-violet-300">24/7</p>
        <p className="text-sm text-slate-500">Support</p>
    </div>
</div>
        
        </section>
    )
}

export default Hero 
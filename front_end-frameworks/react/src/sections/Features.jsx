import features from "../data/features.js";
import FeatureCard from "../components/FeatureCard.jsx";

function Features() {
    return (
        <section id="features-section" className="text-center pt-36 pb-24">
            <span className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm px-4 py-2 mb-6">✦ Features ✦</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none">Everything you need to build<span className="text-violet-300 block">With powerful AI agents</span></h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
                {features.map((feature) => (
                    <FeatureCard
                        key={feature.title}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                    />
                ))}
            </div>

        </section>
    )
}

export default Features
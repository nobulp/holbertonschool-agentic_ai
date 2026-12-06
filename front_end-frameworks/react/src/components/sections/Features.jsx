import features from "../../data/features.js";
import FeatureCard from "../cards/FeatureCard.jsx";
import SectionBadge from "../ui/SectionBadge";
import SectionTitle from "../ui/SectionTitle";

function Features() {
    return (
        <section id="features-section" className="text-center py-24 max-w-6xl mx-auto px-6">

            <SectionBadge text="✦ Features ✦" />

            <SectionTitle
                title="Everything You Need to Build"
                highlight="With powerful AI agents"
                highlightClassName="block"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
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
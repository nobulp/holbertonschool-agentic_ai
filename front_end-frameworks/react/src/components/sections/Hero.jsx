import StatCard from "../cards/StatCard";
import SectionBadge from "../ui/SectionBadge";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

function Hero() {
    return (
        <section id="hero-section" className="text-center pt-36 pb-24">

            <SectionBadge text="✦ The future of coding ✦" />

            <SectionTitle
                title="Build smarter workflows"
                highlight="with Agentic AI"
                as="h1"
                highlightClassName="block"
            />

            <p className="text-sm md:text-base text-slate-300 block">
                Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
            </p>

            <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-12">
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

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
                <StatCard value="10K+" label="Active agents" />
                <StatCard value="99.9%" label="Uptime" />
                <StatCard value="50M+" label="Tasks automated" />
                <StatCard value="24/7" label="Support" />
            </div>

        </section>
    )
}

export default Hero
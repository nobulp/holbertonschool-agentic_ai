import { getInsights } from "../../services/insightsService.js";
import { useState, useEffect } from "react";
import InsightCard from "../cards/InsightCard.jsx";
import SectionBadge from "../ui/SectionBadge";
import SectionTitle from "../ui/SectionTitle";

function Insights() {
    const [insights, setInsights] = useState([]);
    const [error, setError] = useState("");
    useEffect(() => {
        async function loadInsights() {
            try {
                const data = await getInsights();
                setInsights(data);
            } catch {
                setError("Unable to load insights.");
            }
        }

        loadInsights();
    }, []);
    return (
        <section id="insights-section" className="text-center pt-36 pb-24">
            <SectionBadge text="✦ Insights ✦" />
            <SectionTitle
                title="Explore Agentic AI"
                highlight="Through real-world scenes"
                highlightClassName="block"
            />
            {error && (
                <p className="text-red-500 mt-8">{error}</p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left">
                {insights.map((insight, index) => (
                    <InsightCard
                        key={insight.title}
                        category={insight.category}
                        title={insight.title}
                        description={insight.description}
                        image={insight.image}
                        index={index}
                    />
                ))}
            </div>
        </section>
    )
}

export default Insights
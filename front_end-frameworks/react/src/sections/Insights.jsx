import { getInsights } from "../services/insightsService.js";
import { useState, useEffect } from "react";
import InsightCard from "../components/InsightCard.jsx";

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
            <span className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm px-4 py-2 mb-6">✦ Insights ✦</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-none">Explore Agentic AI<span className="text-violet-300 block">Through real-world scenes </span></h2>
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
function InsightCard({ category, title, description, image, index}) {
    return (
       <article className={`border border-slate-800 rounded-xl bg-black overflow-hidden ${index === 0 ? "md:col-span-2" : ""}`}>
            <img src={image} alt={title} className="w-full h-40 object-cover" />

            <div className="p-6 text-left">
                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs px-3 py-1">
                    {category}
                </span>
            <h3 className="font-bold text-lg">{title}</h3>

            <p className="text-sm text-slate-400 mt-2">{description}</p>
            </div>

        </article>
    )
}

export default InsightCard
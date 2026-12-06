function InsightCard({ category, title, description, image, index }) {
    return (
        <article className={`relative border border-slate-800 rounded-xl bg-black overflow-hidden min-h-80 flex flex-col justify-end ${index === 0 ? "sm:col-span-2" : ""}`}>

            <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black via-black/80 to-transparent"></div>
            <div className="relative p-6 text-left">
                <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs px-3 py-1 backdrop-blur-sm">
                    {category}
                </span>
                <h3 className="font-bold text-lg mt-3">
                    {title}
                </h3>
                <p className="text-sm text-slate-300 mt-2">
                    {description}
                </p>
            </div>
            
        </article>
    )
}

export default InsightCard
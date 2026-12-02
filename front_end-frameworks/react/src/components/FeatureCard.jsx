function FeatureCard({ icon: Icon, title, description }) {
    return (
        <article className="flex flex-col items-start text-left border border-slate-800 rounded-xl bg-black p-6">

            <div className="bg-violet-500 rounded-md p-2 shadow-lg shadow-violet-500/40 mb-4">
                <Icon className="w-6 h-6 text-white" />
            </div>

            <h3 className="font-bold text-lg">{title}</h3>

            <p className="text-sm text-slate-400 mt-2">{description}</p>

        </article>
    )
}

export default FeatureCard
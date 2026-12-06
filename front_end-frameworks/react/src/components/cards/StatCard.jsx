function StatCard({ value, label }) {
    return (
        <div className="border border-slate-800 rounded-xl bg-black p-6">
            <p className="text-4xl font-black text-violet-300">
                {value}
            </p>
            <p className="text-sm text-slate-400">
                {label}
            </p>
        </div>
    )
}

export default StatCard
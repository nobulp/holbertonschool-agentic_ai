import { BrainCircuit } from "lucide-react";

function Brand() {
    return (
        <div className="flex items-center gap-2">
            <button className="px-2 md:px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40">
                <BrainCircuit />
            </button>
            <span className="text-lg md:text-2xl font-bold">
                Agentic AI
            </span>
        </div>
    )
}

export default Brand
import { BrainCircuit } from "lucide-react";

function Brand() {
    return (
        <div className="flex items-center gap-2">
            <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
                <BrainCircuit size={20} aria-hidden="true" />
            </span>

            <span className="text-base font-bold whitespace-nowrap">
                Agentic AI
            </span>
        </div>
    )
}

export default Brand
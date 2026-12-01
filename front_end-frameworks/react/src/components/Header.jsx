import { BrainCircuit } from 'lucide-react';

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-slate-950 shadow-md text-white p-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
         <button className="px-2 md:px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40"><BrainCircuit /></button>
        <h1 className="text-lg md:text-2xl font-bold">Agentic AI</h1>
      </div>    
      <nav className="hidden md:flex gap-4 ml-auto text-slate-500">
        <a href="#about-section">About</a>
        <a href="#features-section">Features</a>
        <a href="#insights-section">Insights</a>
        <a href="#contact-section">Contact</a>
      </nav>
      <button className="px-3 md:px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40 ml-6 whitespace-nowrap">Enroll now</button>
    </header>
  )
}

export default Header
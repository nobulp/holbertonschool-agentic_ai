import { BrainCircuit } from 'lucide-react';

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md">
      <h1 className="text-2xl font-bold">Agentic AI</h1>
      <nav>
        <a href="#about-section">About</a>
        <a href="#features-section">Features</a>
        <a href="#insights-section">Insights</a>
        <a href="#contact-section">Contact</a>
      </nav>
      <button>Enroll now</button>
    </header>
  )
}

export default Header
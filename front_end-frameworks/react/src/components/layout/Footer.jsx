import { BrainCircuit } from 'lucide-react';
import "bootstrap-icons/font/bootstrap-icons.css";

import Brand from "../ui/Brand";
import SocialLink from "../ui/SocialLink";

function Footer() {
    return (
        <footer className="bg-black text-white px-6 py-24 border-t border-slate-800">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
                <div className="md:col-span-2">

                    <Brand />

                    <p className="text-sm text-slate-400 mt-4">
                        Explore the future of development with Agentic AI.
                    </p>

                    <div className="flex items-center gap-3 mt-4">
                        <SocialLink href="#" label="Instagram" icon="bi-instagram" />
                        <SocialLink href="#" label="TikTok" icon="bi-tiktok" />
                        <SocialLink href="#" label="X" icon="bi-twitter-x" />
                        <SocialLink href="#" label="YouTube" icon="bi-youtube" />
                    </div>
                </div>

                <nav>
                    <h3 className="font-semibold mb-4">Navigation</h3>

                    <ul className="flex flex-col gap-2 text-sm text-slate-400">
                        <li><a href="#hero-section">Hero section</a></li>
                        <li><a href="#about-section">About</a></li>
                        <li><a href="#features-section">Features</a></li>
                        <li><a href="#insights-section">Insights</a></li>
                        <li><a href="#contact-section">Contact</a></li>
                    </ul>
                </nav>

                <div>
                    <h3 className="font-semibold mb-4">Holberton School</h3>

                    <ul className="flex flex-col gap-2 text-sm text-slate-400">
                        <li><a href="#" target="_blank" rel="noopener noreferrer">About</a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Methodology</a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Story</a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Agenda</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-4">Curriculum</h3>

                    <ul className="flex flex-col gap-2 text-sm text-slate-400">
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Bachelor</a></li>
                        <li><a href="#" target="_blank" rel="noopener noreferrer">Program</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer
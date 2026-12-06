import Brand from "../ui/Brand";
import Button from "../ui/Button";

function Header() {
    return (
        <header className="fixed z-50 top-0 left-0 w-full bg-black shadow-md text-white">
            <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

                <Brand />

                <nav className="hidden md:flex gap-8 ml-auto text-sm text-slate-400">
                    <a href="#about-section" className="hover:text-white transition-colors">About</a>
                    <a href="#features-section" className="hover:text-white transition-colors">Features</a>
                    <a href="#insights-section" className="hover:text-white transition-colors">Insights</a>
                    <a href="#contact-section" className="hover:text-white transition-colors">Contact</a>
                </nav>

                <Button
                    text="Enroll now"
                    href="https://www.holbertonschool.fr/admission"
                    variant="header"
                    className="ml-8 whitespace-nowrap text-sm"
                />

            </div>
        </header>
    )
}

export default Header
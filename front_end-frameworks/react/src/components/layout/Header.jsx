import Brand from "../ui/Brand";
import Button from "../ui/Button";

function Header() {
    return (
        <header className="fixed z-50 top-0 left-0 w-full bg-slate-950 shadow-md text-white p-4 flex justify-between items-center">

            <Brand />

            <nav className="hidden md:flex gap-4 ml-auto text-slate-500">
                <a href="#about-section">About</a>
                <a href="#features-section">Features</a>
                <a href="#insights-section">Insights</a>
                <a href="#contact-section">Contact</a>
            </nav>

            <Button
                text="Enroll now"
                href="https://www.holbertonschool.fr/admission"
                variant="header"
                className="ml-6 whitespace-nowrap"
            />

        </header>
    )
}

export default Header
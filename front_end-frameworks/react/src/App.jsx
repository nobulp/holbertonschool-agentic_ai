import Header from "./components/Header.jsx"
import Hero from "./sections/Hero.jsx"
import About from "./sections/About.jsx"
import Features from "./sections/Features.jsx"
import Insights from "./sections/Insights.jsx"
import Contact from "./sections/Contact.jsx"

function App() {
  return (
    <main className="bg-slate-950 text-white min-h-screen flex flex-col items-center justify-center gap-8 p-4">
      <Header />
      <Hero />
      <About />
      <Features />
      <Insights />
      <Contact />
    </main>
  )
}

export default App
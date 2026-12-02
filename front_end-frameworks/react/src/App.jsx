import Header from "./components/Header.jsx"
import Hero from "./sections/Hero.jsx"
import About from "./sections/About.jsx"

function App() {
  return (
    <main className="bg-slate-950 text-white min-h-screen flex flex-col items-center justify-center gap-8 p-4">
      <Header />
      <Hero />
      <About />
    </main>
  )
}

export default App
import Header from "./components/Header.jsx"
import Hero from "./sections/Hero.jsx"

function App() {
  return (
    <main className="bg-slate-950 text-white min-h-screen flex flex-col items-center justify-center gap-8 p-4">
      <Header />
      <Hero />
    </main>
  )
}

export default App
import { Snail } from "lucide-react"
import Header from "./components/Header.jsx"

function App() {
  return (
    <main>
      <Header />  
      <h1 className="text-2xl font-bold text-center text-red-700">Salut l'équipe</h1>
      <h2 className="text-center">ça fonctionne comme vous voulez les frères?</h2>
      <Snail className="mx-auto" />
    </main>
  ) 
}

export default App
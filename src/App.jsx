import "./App.css"
import Navbar from "./components/Navbar"
import About from "./pages/About"
import Homepage from "./pages/Homepage"
import NotFound from "./pages/NotFound"
import PokemonDetails from "./pages/PokemonDetails"
import PokemonList from "./pages/PokemonList"
import { Routes, Route } from "react-router"
import { pokemonList } from "./lib/pokemons"
import { useState } from "react"
function App() {
  const [pokemons, setPokemons] = useState(pokemonList)
  return (
    <div>
      {/* navbar outside routes renders in every page */}
      <Navbar />

      {/* elements in routes only render when URL matches path */}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/pokemons"
          element={
            <PokemonList pokemons={pokemons} setPokemons={setPokemons} />
          }
        />
        {/* dynamic route, dynamic parameter after :  */}

        <Route
          path="/pokemons/:pokedexNumber"
          element={<PokemonDetails pokemons={pokemons} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App

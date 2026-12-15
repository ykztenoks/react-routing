import PokemonCard from "../components/PokemonCard"
import { pokemonList } from "../lib/pokemons.js"
import { useState } from "react"

export default function PokemonList() {
  const [pokemons, setPokemons] = useState(pokemonList)

  return (
    <div className="min-h-screen">
      <h1 className="p-4 text-3xl">Pokemons we've found so far:</h1>
      <div className="flex flex-wrap justify-center">
        {pokemons.map((pokemon) => (
          <PokemonCard pokemon={pokemon} key={pokemon.pokedexNumber} />
        ))}
      </div>
    </div>
  )
}

import CreatePokemon from "../components/CreatePokemon.jsx"
import PokemonCard from "../components/PokemonCard"
import { pokemonList } from "../lib/pokemons.js"
import { useEffect, useState } from "react"

export default function PokemonList({ pokemons, setPokemons }) {
  const [toggle, setToggle] = useState(false)

  const handleAddPokemon = (newPokemon) => {
    setPokemons((prev) => [...prev, newPokemon])
  }

  const handleDeletePokemon = (pokedexNumber) => {
    setPokemons(
      pokemons.filter((pokemon) => pokemon.pokedexNumber !== pokedexNumber),
    )
  }

  useEffect(() => {
    console.log(pokemons)
  }, [pokemons])

  return (
    <div className="min-h-screen m-2">
      <div className="flex flex-col justify-center items-center gap-2">
        <div className="flex justify-evenly w-full">
          <h1 className="p-4 text-3xl">Pokemons we've found so far:</h1>
          <button className="btn-red" onClick={() => setToggle(!toggle)}>
            {toggle ? "Close form" : "Add new pokemon"}
          </button>
        </div>
        {toggle && <CreatePokemon handleAddPokemon={handleAddPokemon} />}
      </div>
      <div className="flex flex-wrap justify-center">
        {pokemons.map((pokemon) => (
          <PokemonCard
            pokemon={pokemon}
            handleDeletePokemon={handleDeletePokemon}
            key={pokemon.pokedexNumber}
          />
        ))}
      </div>
    </div>
  )
}

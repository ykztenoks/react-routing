import { useParams } from "react-router"

import { Navigate } from "react-router"

export default function PokemonDetails({ pokemons }) {
  const { pokedexNumber } = useParams()

  const currentPokemon = pokemons.find(
    (pokemon) => +pokemon.pokedexNumber === +pokedexNumber,
  )

  if (!currentPokemon) {
    return <Navigate to="/notfound" />
  }

  const { name, type, image, generation, color, evolution } = currentPokemon
  return (
    <div className="min-h-screen center-col gap-4">
      <h1 className="text-3xl">{name}'s Details </h1>
      <div className="center-col border rounded-xl p-4">
        <img src={image} alt="" />
        <p>types: {type.map((type) => type + " ")}</p>
        <p>evolutions: {evolution.map((evo) => evo + " ")}</p>
        <p>color: {color}</p>
        <p>generation: {generation}</p>
      </div>
    </div>
  )
}

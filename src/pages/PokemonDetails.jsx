import { useParams } from "react-router"
import { pokemonList } from "../lib/pokemons"
import { Navigate } from "react-router"

export default function PokemonDetails() {
  const { pokedexNumber } = useParams()

  const currentPokemon = pokemonList.find(
    (pokemon) => pokemon.pokedexNumber === +pokedexNumber,
  )

  if (!currentPokemon) {
    return <Navigate to="/notfound" />
  }

  const { name, type, image, generation, color, evolution } = currentPokemon
  return (
    <div className="min-h-screen">
      <h1 className="text-3xl">{name}'s Details </h1>
      <div>
        <img src={image} alt="" />
        <p>types: {type.map((type) => type + " ")}</p>
        <p>evolutions: {evolution.map((evo) => evo + " ")}</p>
        <p>color: {color}</p>
        <p>generation: {generation}</p>
      </div>
    </div>
  )
}

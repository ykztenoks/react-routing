import { Link } from "react-router"

export default function PokemonCard({ pokemon }) {
  return (
    <div className="w-[25vw] m-4 border rounded-xl p-3 flex flex-col justify-center items-center">
      <Link to={`/pokemons/${pokemon.pokedexNumber}`}>
        <img src={pokemon.image} alt="pokemonImg" />
        <h2>name: {pokemon.name}</h2>
      </Link>
      <p>type: {pokemon.type.map((type) => `${type} `)}</p>
    </div>
  )
}

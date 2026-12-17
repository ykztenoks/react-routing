import { Link } from "react-router"

export default function PokemonCard({ pokemon, handleDeletePokemon }) {
  return (
    <div className="lg:w-[25vw] w-[30%] m-4 border rounded-xl p-3 flex flex-col justify-center items-center">
      <Link to={`/pokemons/${pokemon.pokedexNumber}`}>
        <img src={pokemon.image} alt="pokemonImg" />
        <h2>name: {pokemon.name}</h2>
      </Link>
      <p>type: {pokemon.type.map((type) => `${type} `)}</p>
      <button onClick={() => handleDeletePokemon(pokemon.pokedexNumber)}>
        🗑️
      </button>
    </div>
  )
}

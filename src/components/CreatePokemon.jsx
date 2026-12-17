import { useState } from "react"
function CreatePokemon({ handleAddPokemon }) {
  const [newPokemon, setNewPokemon] = useState({
    name: "",
    type: "",
    image: "",
    evolution: "",
    color: "",
    pokedexNumber: 0,
    generation: 0,
  })

  const handleChange = (e) => {
    setNewPokemon((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const pokemonObj = {
      ...newPokemon,
      type: newPokemon.type.split(","),
      evolution: newPokemon.evolution.split(","),
    }
    handleAddPokemon(pokemonObj)
  }

  return (
    <form className="center-col w-3/4 gap-1" onSubmit={handleSubmit}>
      <label>name</label>
      <input
        type="text"
        name="name"
        value={newPokemon.name}
        onChange={handleChange}
      />

      <label>types</label>
      <input
        type="text"
        placeholder="For more than one evo separate with comma ','"
        name="type"
        value={newPokemon.type}
        onChange={handleChange}
      />

      <label>image(URL) </label>
      <input
        type="text"
        name="image"
        value={newPokemon.image}
        onChange={handleChange}
      />

      <label>evolution</label>
      <input
        type="text"
        placeholder="For more than one evo separate with comma ','"
        name="evolution"
        value={newPokemon.evolution}
        onChange={handleChange}
      />

      <label>color</label>
      <input
        type="text"
        name="color"
        value={newPokemon.color}
        onChange={handleChange}
      />

      <label>pokedexNumber</label>
      <input
        type="number"
        name="pokedexNumber"
        value={newPokemon.pokedexNumber}
        onChange={handleChange}
      />
      <label>generation</label>
      <input
        type="number"
        name="generation"
        value={newPokemon.generation}
        onChange={handleChange}
      />

      <button type="submit" className="btn-red m-2">
        create
      </button>
    </form>
  )
}

export default CreatePokemon

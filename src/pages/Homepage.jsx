import { Link } from "react-router"
export default function Homepage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-4">
      <h1 className="text-5xl">Welcome to my pokemon website</h1>
      <p className="text-xl">
        check out the list of pokemons we've found so far
      </p>
      <Link to="/pokemons">
        <button className="btn-red">GO TO POKEMONS LIST</button>
      </Link>
    </div>
  )
}

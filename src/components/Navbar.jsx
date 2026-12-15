import { NavLink } from "react-router"
export default function Navbar() {
  return (
    <nav className="bg-white flex justify-evenly items-center h-12 sticky top-0 border border-b-red-600">
      <NavLink
        to="/"
        className={({ isActive }) => `nav-item ${isActive ? "bg-red-200" : ""}`}
      >
        home
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) => `nav-item ${isActive ? "bg-red-200" : ""}`}
      >
        about
      </NavLink>
      <NavLink
        to="/pokemons"
        className={({ isActive }) => `nav-item ${isActive ? "bg-red-200" : ""}`}
      >
        pokemons
      </NavLink>
    </nav>
  )
}

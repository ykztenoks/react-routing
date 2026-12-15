export default function About() {
  return (
    <div className="flex justify-center items-center min-h-dvh flex-col gap-4">
      <h1>hi there</h1>
      <p>
        this is just a website to show the pokemons we've encoutered during our
        journey
      </p>
      <p>
        feel free to check the code in github ➡️{" "}
        <a
          className="hover:bg-blue-400 transition-all p-4 rounded-xl"
          href="https://github.com/ykztenoks"
          target="__blank"
        >
          GitHub Repo
        </a>
      </p>
    </div>
  )
}

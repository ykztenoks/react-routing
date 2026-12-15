const pokemonList = [
  {
    name: "Bulbasaur",
    type: ["Grass", "Poison"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    evolution: ["Bulbasaur", "Ivysaur", "Venusaur"],
    color: "Green",
    pokedexNumber: 1,
    generation: 1,
  },
  {
    name: "Charmander",
    type: ["Fire"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
    evolution: ["Charmander", "Charmeleon", "Charizard"],
    color: "Red",
    pokedexNumber: 4,
    generation: 1,
  },
  {
    name: "Squirtle",
    type: ["Water"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    evolution: ["Squirtle", "Wartortle", "Blastoise"],
    color: "Blue",
    pokedexNumber: 7,
    generation: 1,
  },
  {
    name: "Pikachu",
    type: ["Electric"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    evolution: ["Pichu", "Pikachu", "Raichu"],
    color: "Yellow",
    pokedexNumber: 25,
    generation: 1,
  },
  {
    name: "Jigglypuff",
    type: ["Normal", "Fairy"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png",
    evolution: ["Igglybuff", "Jigglypuff", "Wigglytuff"],
    color: "Pink",
    pokedexNumber: 39,
    generation: 1,
  },
  {
    name: "Meowth",
    type: ["Normal"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/52.png",
    evolution: ["Meowth", "Persian"],
    color: "Yellow",
    pokedexNumber: 52,
    generation: 1,
  },
  {
    name: "Psyduck",
    type: ["Water"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/54.png",
    evolution: ["Psyduck", "Golduck"],
    color: "Yellow",
    pokedexNumber: 54,
    generation: 1,
  },
  {
    name: "Growlithe",
    type: ["Fire"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/58.png",
    evolution: ["Growlithe", "Arcanine"],
    color: "Brown",
    pokedexNumber: 58,
    generation: 1,
  },
  {
    name: "Abra",
    type: ["Psychic"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/63.png",
    evolution: ["Abra", "Kadabra", "Alakazam"],
    color: "Brown",
    pokedexNumber: 63,
    generation: 1,
  },
  {
    name: "Machop",
    type: ["Fighting"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/66.png",
    evolution: ["Machop", "Machoke", "Machamp"],
    color: "Gray",
    pokedexNumber: 66,
    generation: 1,
  },
  {
    name: "Geodude",
    type: ["Rock", "Ground"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/74.png",
    evolution: ["Geodude", "Graveler", "Golem"],
    color: "Brown",
    pokedexNumber: 74,
    generation: 1,
  },
  {
    name: "Slowpoke",
    type: ["Water", "Psychic"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/79.png",
    evolution: ["Slowpoke", "Slowbro", "Slowking"],
    color: "Pink",
    pokedexNumber: 79,
    generation: 1,
  },
  {
    name: "Gengar",
    type: ["Ghost", "Poison"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png",
    evolution: ["Gastly", "Haunter", "Gengar"],
    color: "Purple",
    pokedexNumber: 94,
    generation: 1,
  },
  {
    name: "Onix",
    type: ["Rock", "Ground"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/95.png",
    evolution: ["Onix", "Steelix"],
    color: "Gray",
    pokedexNumber: 95,
    generation: 1,
  },
  {
    name: "Magikarp",
    type: ["Water"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/129.png",
    evolution: ["Magikarp", "Gyarados"],
    color: "Red",
    pokedexNumber: 129,
    generation: 1,
  },
  {
    name: "Lapras",
    type: ["Water", "Ice"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/131.png",
    evolution: ["Lapras"],
    color: "Blue",
    pokedexNumber: 131,
    generation: 1,
  },
  {
    name: "Eevee",
    type: ["Normal"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png",
    evolution: [
      "Eevee",
      "Vaporeon",
      "Jolteon",
      "Flareon",
      "Espeon",
      "Umbreon",
      "Leafeon",
      "Glaceon",
      "Sylveon",
    ],
    color: "Brown",
    pokedexNumber: 133,
    generation: 1,
  },
  {
    name: "Snorlax",
    type: ["Normal"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png",
    evolution: ["Munchlax", "Snorlax"],
    color: "Black",
    pokedexNumber: 143,
    generation: 1,
  },
  {
    name: "Dragonite",
    type: ["Dragon", "Flying"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png",
    evolution: ["Dratini", "Dragonair", "Dragonite"],
    color: "Brown",
    pokedexNumber: 149,
    generation: 1,
  },
  {
    name: "Mewtwo",
    type: ["Psychic"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png",
    evolution: ["Mewtwo"],
    color: "Purple",
    pokedexNumber: 150,
    generation: 1,
  },
  {
    name: "Chikorita",
    type: ["Grass"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/152.png",
    evolution: ["Chikorita", "Bayleef", "Meganium"],
    color: "Green",
    pokedexNumber: 152,
    generation: 2,
  },
  {
    name: "Cyndaquil",
    type: ["Fire"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/155.png",
    evolution: ["Cyndaquil", "Quilava", "Typhlosion"],
    color: "Yellow",
    pokedexNumber: 155,
    generation: 2,
  },
  {
    name: "Totodile",
    type: ["Water"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/158.png",
    evolution: ["Totodile", "Croconaw", "Feraligatr"],
    color: "Blue",
    pokedexNumber: 158,
    generation: 2,
  },
  {
    name: "Togepi",
    type: ["Fairy"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/175.png",
    evolution: ["Togepi", "Togetic", "Togekiss"],
    color: "White",
    pokedexNumber: 175,
    generation: 2,
  },
  {
    name: "Mareep",
    type: ["Electric"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/179.png",
    evolution: ["Mareep", "Flaaffy", "Ampharos"],
    color: "White",
    pokedexNumber: 179,
    generation: 2,
  },
  {
    name: "Umbreon",
    type: ["Dark"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/197.png",
    evolution: ["Eevee", "Umbreon"],
    color: "Black",
    pokedexNumber: 197,
    generation: 2,
  },
  {
    name: "Scizor",
    type: ["Bug", "Steel"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/212.png",
    evolution: ["Scyther", "Scizor"],
    color: "Red",
    pokedexNumber: 212,
    generation: 2,
  },
  {
    name: "Tyranitar",
    type: ["Rock", "Dark"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/248.png",
    evolution: ["Larvitar", "Pupitar", "Tyranitar"],
    color: "Green",
    pokedexNumber: 248,
    generation: 2,
  },
  {
    name: "Lugia",
    type: ["Psychic", "Flying"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/249.png",
    evolution: ["Lugia"],
    color: "White",
    pokedexNumber: 249,
    generation: 2,
  },
  {
    name: "Treecko",
    type: ["Grass"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/252.png",
    evolution: ["Treecko", "Grovyle", "Sceptile"],
    color: "Green",
    pokedexNumber: 252,
    generation: 3,
  },
  {
    name: "Torchic",
    type: ["Fire"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/255.png",
    evolution: ["Torchic", "Combusken", "Blaziken"],
    color: "Red",
    pokedexNumber: 255,
    generation: 3,
  },
  {
    name: "Mudkip",
    type: ["Water"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/258.png",
    evolution: ["Mudkip", "Marshtomp", "Swampert"],
    color: "Blue",
    pokedexNumber: 258,
    generation: 3,
  },
  {
    name: "Gardevoir",
    type: ["Psychic", "Fairy"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/282.png",
    evolution: ["Ralts", "Kirlia", "Gardevoir"],
    color: "White",
    pokedexNumber: 282,
    generation: 3,
  },
  {
    name: "Metagross",
    type: ["Steel", "Psychic"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/376.png",
    evolution: ["Beldum", "Metang", "Metagross"],
    color: "Blue",
    pokedexNumber: 376,
    generation: 3,
  },
  {
    name: "Rayquaza",
    type: ["Dragon", "Flying"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/384.png",
    evolution: ["Rayquaza"],
    color: "Green",
    pokedexNumber: 384,
    generation: 3,
  },
  {
    name: "Turtwig",
    type: ["Grass"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/387.png",
    evolution: ["Turtwig", "Grotle", "Torterra"],
    color: "Green",
    pokedexNumber: 387,
    generation: 4,
  },
  {
    name: "Chimchar",
    type: ["Fire"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/390.png",
    evolution: ["Chimchar", "Monferno", "Infernape"],
    color: "Brown",
    pokedexNumber: 390,
    generation: 4,
  },
  {
    name: "Piplup",
    type: ["Water"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/393.png",
    evolution: ["Piplup", "Prinplup", "Empoleon"],
    color: "Blue",
    pokedexNumber: 393,
    generation: 4,
  },
  {
    name: "Garchomp",
    type: ["Dragon", "Ground"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/445.png",
    evolution: ["Gible", "Gabite", "Garchomp"],
    color: "Blue",
    pokedexNumber: 445,
    generation: 4,
  },
  {
    name: "Lucario",
    type: ["Fighting", "Steel"],
    image:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png",
    evolution: ["Riolu", "Lucario"],
    color: "Blue",
    pokedexNumber: 448,
    generation: 4,
  },
]

export { pokemonList }

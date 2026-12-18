import type { HeroSprite, PokemonCardData, TypeCount } from '../components/types'

export type FolderId = 'grande' | 'mediana' | 'pequena'

/** Contenido opcional: si una entrada lo trae, se pinta con PokemonSection dentro del acordeón. */
export interface EntrySection {
  subtitle?: string
  heroSprites?: HeroSprite[]
  pokemon: PokemonCardData[]
  typeDistribution: TypeCount[]
}

export interface Entry {
  id: string
  name: string
  folder: FolderId
  sprites: number
  votes: number
  section?: EntrySection
}

export interface Folder {
  id: FolderId
  label: string
  range: string
}

export const folders: Folder[] = [
  { id: 'grande', label: 'Grande', range: '100+ sprites' },
  { id: 'mediana', label: 'Mediana', range: '40-100 sprites' },
  { id: 'pequena', label: 'Pequeña', range: '1-39 sprites' },
]

export const entries: Entry[] = [
  // Grande
  { id: 'memes', name: 'Memes', folder: 'grande', sprites: 199, votes: 2 },
  { id: 'mitologia', name: 'Mitología del Mundo Real', folder: 'grande', sprites: 143, votes: 3, section: {
      heroSprites: [
        { src: 'https://cdn.fusiondex.org/h8NrxD9eq0vptbu3SVz0yPmf/dn/pif/229.68.png', alt: 'Fusión 229.68' },
        { src: 'https://cdn.fusiondex.org/szYX2b__XXpfYZBd9vtGNfUx/dn/pif/8.150.png', alt: 'Fusión 8.150' },
      ],
      pokemon: [
        {
          id: 551,
          name: 'Claydol',
          sprite: 'https://cdn.fusiondex.org/6VZCLLYN_bqdRU1eMkgB5FrX/dn/pif/551.551.png',
          stats: [
            { label: 'HP', value: 60 },
            { label: 'Attack', value: 70 },
            { label: 'Defense', value: 105 },
            { label: 'Sp. Atk', value: 70 },
            { label: 'Sp. Def', value: 120 },
            { label: 'Speed', value: 75 },
          ],
        },
      ],
      typeDistribution: [
        { type: 'water', count: 5 },
        { type: 'poison', count: 3 },
        { type: 'normal', count: 1 },
        { type: 'fire', count: 1 },
        { type: 'electric', count: 1 },
        { type: 'grass', count: 1 },
        { type: 'ice', count: 1 },
        { type: 'fighting', count: 1 },
        { type: 'ground', count: 1 },
        { type: 'flying', count: 1 },
        { type: 'psychic', count: 1 },
        { type: 'bug', count: 1 },
        { type: 'rock', count: 1 },
        { type: 'ghost', count: 1 },
        { type: 'dragon', count: 1 },
        { type: 'dark', count: 1 },
        { type: 'steel', count: 1 },
        { type: 'fairy', count: 1 },
      ],
    }, },
  { id: 'monster-hunter', name: 'Monster Hunter', folder: 'grande', sprites: 203, votes: 2 },
  { id: 'jojo', name: "JoJo's Bizarre Adventure", folder: 'grande', sprites: 101, votes: 2 },
  { id: 'super-mario', name: 'Super Mario', folder: 'grande', sprites: 222, votes: 1 },
  { id: 'ben-10', name: 'Ben 10', folder: 'grande', sprites: 144, votes: 1 },
  { id: 'minecraft', name: 'Minecraft', folder: 'grande', sprites: 156, votes: 1 },
  { id: 'paradox', name: 'Paradox Pokémon', folder: 'grande', sprites: 104, votes: 1 },
  { id: 'lgtbi', name: 'LGTBI', folder: 'grande', sprites: 116, votes: 1 },
  { id: 'primigenia', name: 'Sprites de formas Primigenia', folder: 'grande', sprites: 124, votes: 1 },

  // Mediana
  { id: 'one-piece', name: 'One Piece', folder: 'mediana', sprites: 82, votes: 4 },
  { id: 'pvz', name: 'Plants vs Zombies', folder: 'mediana', sprites: 45, votes: 3 },
  { id: 'disney', name: 'Disney', folder: 'mediana', sprites: 92, votes: 3 },
  { id: 'dragon-ball', name: 'Dragon Ball', folder: 'mediana', sprites: 62, votes: 2 },
  { id: 'fnaf', name: "Five Nights at Freddy's", folder: 'mediana', sprites: 42, votes: 2 },
  { id: 'hollow-knight', name: 'Hollow Knight', folder: 'mediana', sprites: 56, votes: 1 },
  { id: 'kyurem', name: 'Sprites de las Formas de Kyurem', folder: 'mediana', sprites: 55, votes: 1 },
  { id: 'bob-esponja', name: 'Bob Esponja', folder: 'mediana', sprites: 43, votes: 1 },
  { id: 'persona', name: 'Persona', folder: 'mediana', sprites: 41, votes: 1 },
  { id: 'sonic', name: 'Sonic', folder: 'mediana', sprites: 82, votes: 1 },

  // Pequeña
  { id: 'marvel', name: 'Marvel Comics', folder: 'pequena', sprites: 35, votes: 4 },
  { id: 'shrek', name: 'Shrek', folder: 'pequena', sprites: 22, votes: 1 },
  { id: 'isaac', name: 'The Binding of Isaac', folder: 'pequena', sprites: 22, votes: 1 },
  { id: 'guilty-gear', name: 'Guilty Gear', folder: 'pequena', sprites: 18, votes: 1 },
  { id: 'spider-man', name: 'Spider-Man', folder: 'pequena', sprites: 20, votes: 1 },
  { id: 'kingdom-hearts', name: 'Kingdom Hearts', folder: 'pequena', sprites: 25, votes: 1 },
  { id: 'among-us', name: 'Among Us', folder: 'pequena', sprites: 19, votes: 1 },
  { id: 'hora-aventuras', name: 'Hora de Aventuras', folder: 'pequena', sprites: 27, votes: 1 },
  { id: 'star-wars', name: 'Star Wars', folder: 'pequena', sprites: 20, votes: 1 },
  { id: 'dragon', name: 'Cómo Entrenar a tu Dragón', folder: 'pequena', sprites: 16, votes: 1 },
]

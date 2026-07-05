import type { Title } from '../types';

// Real, currently-official trailers, embedded via YouTube from each studio's
// own channel (Crunchyroll for the anime titles; Warner Bros., Sony, Universal
// and A24 for the films). Posters are still CSS-generated rather than real
// promotional artwork, and "match" is this app's own invented recommendation
// score, not a claimed critic or audience rating. Synopses below are written
// in our own words, not copied from official marketing copy.
export const TITLES: Title[] = [
  {
    id: 1, type: 'anime', name: 'Demon Slayer: Kimetsu no Yaiba — Infinity Castle', studio: 'ufotable / Crunchyroll',
    genre: ['Action', 'Fantasy'], year: 2025, match: 97, episodes: 'Feature Film · Trilogy Pt. 1', glyph: 'sword',
    tags: ['Shonen', 'Swordplay', 'Demons'],
    syn: 'Tanjiro and the Demon Slayer Corps push into the final stronghold of Muzan Kibutsuji\'s forces, in the first film of a three-part conclusion to the series.',
    youtubeId: 'wPFeBxt7VXI', paletteSeed: 5,
  },
  {
    id: 2, type: 'anime', name: 'Jujutsu Kaisen', studio: 'MAPPA / Crunchyroll',
    genre: ['Action', 'Supernatural'], year: 2020, match: 95, episodes: 'TV Series', glyph: 'flame',
    tags: ['Shonen', 'Curses', 'School'],
    syn: 'After swallowing a cursed talisman to save his friends, high schooler Yuji Itadori is pulled into a hidden world of exorcists fighting monstrous curses.',
    youtubeId: 'pkKu9hLT-t8', paletteSeed: 1,
  },
  {
    id: 3, type: 'anime', name: 'Spy x Family', studio: 'WIT Studio / CloverWorks / Crunchyroll',
    genre: ['Comedy', 'Action'], year: 2022, match: 92, episodes: 'TV Series', glyph: 'compass',
    tags: ['Found Family', 'Espionage', 'Comedy'],
    syn: 'A spy, an assassin and a telepath end up posing as an ordinary family — each hiding their true identity from the other two.',
    youtubeId: '6sosTNRw_uQ', paletteSeed: 6,
  },
  {
    id: 4, type: 'anime', name: 'Attack on Titan: Final Season', studio: 'MAPPA / Crunchyroll',
    genre: ['Action', 'Drama'], year: 2020, match: 96, episodes: 'TV Series', glyph: 'ghost',
    tags: ['War', 'Mystery', 'Dark Fantasy'],
    syn: 'The last chapter of humanity\'s war against the Titans forces old allies onto opposite sides of an impossible moral line.',
    youtubeId: 'MUCN-JwUvbY', paletteSeed: 0,
  },
  {
    id: 5, type: 'anime', name: 'Frieren: Beyond Journey\'s End', studio: 'Madhouse / Crunchyroll',
    genre: ['Fantasy', 'Drama'], year: 2023, match: 98, episodes: 'TV Series', glyph: 'leaf',
    tags: ['Slow Burn', 'Elf', 'Melancholy'],
    syn: 'An elf mage who outlives her adventuring party spends the following decades learning, too late, what those years together actually meant to her.',
    youtubeId: 'Iwr1aLEDpe4', paletteSeed: 4,
  },
  {
    id: 6, type: 'movie', name: 'Dune: Part Two', studio: 'Warner Bros. Pictures / Legendary',
    genre: ['Sci-Fi', 'Adventure'], year: 2024, match: 96, duration: '2h 46m', glyph: 'compass',
    tags: ['Epic', 'Desert Planet', 'Denis Villeneuve'],
    syn: 'Paul Atreides joins the Fremen and pursues a path of revenge against the conspirators who destroyed his family, even as it risks the future he can foresee.',
    youtubeId: 'WUBQdC__fC4', paletteSeed: 7,
  },
  {
    id: 7, type: 'movie', name: 'Spider-Man: Across the Spider-Verse', studio: 'Sony Pictures Animation',
    genre: ['Animation', 'Action'], year: 2023, match: 97, duration: '2h 20m', glyph: 'bot',
    tags: ['Multiverse', 'Animation', 'Marvel'],
    syn: 'Miles Morales is pulled into a multiversal Spider-Society and forced to choose between their rules and the people he loves.',
    youtubeId: '4WKHNNtVbUM', paletteSeed: 2,
  },
  {
    id: 8, type: 'movie', name: 'Barbie', studio: 'Warner Bros. Pictures',
    genre: ['Comedy', 'Fantasy'], year: 2023, match: 90, duration: '1h 54m', glyph: 'heart',
    tags: ['Greta Gerwig', 'Comedy', 'Satire'],
    syn: 'A Barbie living an unexamined, perfect life in Barbie Land is exiled to the real world, and has to confront everything that reveals about both worlds.',
    youtubeId: 'oRzCR5YKWUk', paletteSeed: 3,
  },
  {
    id: 9, type: 'movie', name: 'Oppenheimer', studio: 'Universal Pictures',
    genre: ['Drama', 'Thriller'], year: 2023, match: 95, duration: '3h 0m', glyph: 'zap',
    tags: ['Christopher Nolan', 'Biopic', 'History'],
    syn: 'A biographical thriller following J. Robert Oppenheimer\'s work on the Manhattan Project and the reckoning that followed it.',
    youtubeId: 'H6-5UqQgImM', paletteSeed: 5,
  },
  {
    id: 10, type: 'movie', name: 'Everything Everywhere All at Once', studio: 'A24',
    genre: ['Sci-Fi', 'Comedy'], year: 2022, match: 94, duration: '2h 19m', glyph: 'moon',
    tags: ['Multiverse', 'A24', 'Genre-Bending'],
    syn: 'An exhausted laundromat owner discovers she can access the lives of her parallel-universe selves, right in the middle of an audit and a family crisis.',
    youtubeId: 'wxN1T1uxQ2g', paletteSeed: 6,
  },
  {
    id: 11, type: 'anime', name: 'One Piece', studio: 'Toei Animation / Crunchyroll',
    genre: ['Adventure', 'Action'], year: 1999, match: 93, episodes: 'TV Series · Ongoing', glyph: 'compass',
    tags: ['Pirates', 'Shonen', 'Long-Running'],
    syn: 'Monkey D. Luffy sails toward the largest treasure in the world with a crew of misfits, chasing freedom as much as riches.',
    youtubeId: '1KMcoJBMWE4', paletteSeed: 2,
  },
  {
    id: 12, type: 'anime', name: 'My Hero Academia', studio: 'Bones / Crunchyroll',
    genre: ['Action', 'Superhero'], year: 2016, match: 91, episodes: 'TV Series', glyph: 'zap',
    tags: ['Superheroes', 'School', 'Shonen'],
    syn: 'A boy born without a superpower in a world full of heroes inherits the strongest power of all, and has to learn to live up to it.',
    youtubeId: 'zz37nGym3OQ', paletteSeed: 7,
  },
  {
    id: 13, type: 'anime', name: 'Chainsaw Man', studio: 'MAPPA / Crunchyroll',
    genre: ['Action', 'Horror'], year: 2022, match: 94, episodes: 'TV Series', glyph: 'flame',
    tags: ['Devil Hunters', 'Body Horror', 'Shonen'],
    syn: 'A poor young man merges with his pet chainsaw devil and becomes a blade-wielding exterminator for a shadowy government agency.',
    youtubeId: 'j9sSzNmB5po', paletteSeed: 0,
  },
  {
    id: 14, type: 'anime', name: 'Solo Leveling', studio: 'A-1 Pictures / Crunchyroll',
    genre: ['Action', 'Fantasy'], year: 2024, match: 95, episodes: 'TV Series', glyph: 'sword',
    tags: ['Dungeons', 'Power Fantasy', 'Webtoon'],
    syn: 'The weakest hunter alive gains a mysterious system that lets him grow stronger with every dungeon he survives, and starts overtaking everyone else.',
    youtubeId: 'YvGSK8mIlt8', paletteSeed: 4,
  },
  {
    id: 15, type: 'movie', name: 'The Batman', studio: 'Warner Bros. Pictures / DC',
    genre: ['Crime', 'Thriller'], year: 2022, match: 93, duration: '2h 56m', glyph: 'moon',
    tags: ['Noir', 'Detective', 'DC'],
    syn: "A younger, more isolated Batman digs into Gotham's political corruption while hunting a serial killer who targets the city's elite.",
    youtubeId: 'WPVOf1ozYm4', paletteSeed: 1,
  },
  {
    id: 16, type: 'movie', name: 'Top Gun: Maverick', studio: 'Paramount Pictures',
    genre: ['Action', 'Drama'], year: 2022, match: 95, duration: '2h 11m', glyph: 'zap',
    tags: ['Aviation', 'Legacy Sequel', 'Tom Cruise'],
    syn: 'Decades after the original, a still-restless naval aviator is called back to train a new generation of pilots for an almost impossible mission.',
    youtubeId: 'qSqVVswa420', paletteSeed: 3,
  },
  {
    id: 17, type: 'movie', name: 'Deadpool & Wolverine', studio: 'Marvel Studios / 20th Century Studios',
    genre: ['Action', 'Comedy'], year: 2024, match: 92, duration: '2h 8m', glyph: 'sword',
    tags: ['Multiverse', 'Marvel', 'R-Rated'],
    syn: 'A washed-up mercenary drags a reluctant, much angrier antihero into a multiversal mess neither of them asked to help clean up.',
    youtubeId: '73_1biulkYk', paletteSeed: 5,
  },
];

// Demo "continue watching" progress (in-memory only)
export const CONTINUE_PROGRESS: Record<number, number> = { 3: 42, 5: 68, 2: 15, 6: 80, 12: 55, 16: 30 };

export const PALETTE_KEYS = ['ember', 'moss', 'plum', 'rust', 'teal', 'gold', 'slate2', 'wine'] as const;

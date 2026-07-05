-- Run this in your Supabase project's SQL editor (Database > SQL Editor).
-- Safe to run more than once (e.g. if you're adding the "profiles" table
-- after already setting up "watchlist" earlier) — policies are dropped and
-- recreated so re-running this whole file won't error.

create table if not exists public.watchlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title_id integer not null,
  created_at timestamptz not null default now(),
  unique (user_id, title_id)
);

alter table public.watchlist enable row level security;

drop policy if exists "Users can view their own watchlist" on public.watchlist;
create policy "Users can view their own watchlist"
  on public.watchlist for select
  using (auth.uid() = user_id);

drop policy if exists "Users can add to their own watchlist" on public.watchlist;
create policy "Users can add to their own watchlist"
  on public.watchlist for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can remove from their own watchlist" on public.watchlist;
create policy "Users can remove from their own watchlist"
  on public.watchlist for delete
  using (auth.uid() = user_id);

-- Simple per-user profile: display name + a chosen avatar "seed" (an index
-- into a small set of generated gradient avatars — no file uploads needed).
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_seed integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- The catalogue itself. Publicly readable (it's just a list of titles, same
-- as any streaming site's browse page) but only editable via the Supabase
-- dashboard/service role — there's no public write policy, so anonymous
-- visitors can look but not touch.
create table if not exists public.titles (
  id integer primary key,
  type text not null check (type in ('movie', 'anime')),
  name text not null,
  genre text[] not null default '{}',
  year integer not null,
  match integer not null,
  duration text,
  episodes text,
  glyph text not null,
  tags text[] not null default '{}',
  syn text not null,
  youtube_id text not null,
  studio text not null,
  palette_seed integer not null default 0
);

alter table public.titles enable row level security;

drop policy if exists "Anyone can read titles" on public.titles;
create policy "Anyone can read titles"
  on public.titles for select
  using (true);

-- Seed data: the 17 titles this project ships with. Re-running this is safe
-- — it upserts on the primary key instead of erroring on duplicates.
insert into public.titles (id, type, name, genre, year, match, duration, episodes, glyph, tags, syn, youtube_id, studio, palette_seed) values
(1, 'anime', 'Demon Slayer: Kimetsu no Yaiba — Infinity Castle', array['Action','Fantasy'], 2025, 97, null, 'Feature Film · Trilogy Pt. 1', 'sword', array['Shonen','Swordplay','Demons'], 'Tanjiro and the Demon Slayer Corps push into the final stronghold of Muzan Kibutsuji''s forces, in the first film of a three-part conclusion to the series.', 'wPFeBxt7VXI', 'ufotable / Crunchyroll', 5),
(2, 'anime', 'Jujutsu Kaisen', array['Action','Supernatural'], 2020, 95, null, 'TV Series', 'flame', array['Shonen','Curses','School'], 'After swallowing a cursed talisman to save his friends, high schooler Yuji Itadori is pulled into a hidden world of exorcists fighting monstrous curses.', 'pkKu9hLT-t8', 'MAPPA / Crunchyroll', 1),
(3, 'anime', 'Spy x Family', array['Comedy','Action'], 2022, 92, null, 'TV Series', 'compass', array['Found Family','Espionage','Comedy'], 'A spy, an assassin and a telepath end up posing as an ordinary family — each hiding their true identity from the other two.', '6sosTNRw_uQ', 'WIT Studio / CloverWorks / Crunchyroll', 6),
(4, 'anime', 'Attack on Titan: Final Season', array['Action','Drama'], 2020, 96, null, 'TV Series', 'ghost', array['War','Mystery','Dark Fantasy'], 'The last chapter of humanity''s war against the Titans forces old allies onto opposite sides of an impossible moral line.', 'MUCN-JwUvbY', 'MAPPA / Crunchyroll', 0),
(5, 'anime', 'Frieren: Beyond Journey''s End', array['Fantasy','Drama'], 2023, 98, null, 'TV Series', 'leaf', array['Slow Burn','Elf','Melancholy'], 'An elf mage who outlives her adventuring party spends the following decades learning, too late, what those years together actually meant to her.', 'Iwr1aLEDpe4', 'Madhouse / Crunchyroll', 4),
(6, 'movie', 'Dune: Part Two', array['Sci-Fi','Adventure'], 2024, 96, '2h 46m', null, 'compass', array['Epic','Desert Planet','Denis Villeneuve'], 'Paul Atreides joins the Fremen and pursues a path of revenge against the conspirators who destroyed his family, even as it risks the future he can foresee.', 'WUBQdC__fC4', 'Warner Bros. Pictures / Legendary', 7),
(7, 'movie', 'Spider-Man: Across the Spider-Verse', array['Animation','Action'], 2023, 97, '2h 20m', null, 'bot', array['Multiverse','Animation','Marvel'], 'Miles Morales is pulled into a multiversal Spider-Society and forced to choose between their rules and the people he loves.', '4WKHNNtVbUM', 'Sony Pictures Animation', 2),
(8, 'movie', 'Barbie', array['Comedy','Fantasy'], 2023, 90, '1h 54m', null, 'heart', array['Greta Gerwig','Comedy','Satire'], 'A Barbie living an unexamined, perfect life in Barbie Land is exiled to the real world, and has to confront everything that reveals about both worlds.', 'oRzCR5YKWUk', 'Warner Bros. Pictures', 3),
(9, 'movie', 'Oppenheimer', array['Drama','Thriller'], 2023, 95, '3h 0m', null, 'zap', array['Christopher Nolan','Biopic','History'], 'A biographical thriller following J. Robert Oppenheimer''s work on the Manhattan Project and the reckoning that followed it.', 'H6-5UqQgImM', 'Universal Pictures', 5),
(10, 'movie', 'Everything Everywhere All at Once', array['Sci-Fi','Comedy'], 2022, 94, '2h 19m', null, 'moon', array['Multiverse','A24','Genre-Bending'], 'An exhausted laundromat owner discovers she can access the lives of her parallel-universe selves, right in the middle of an audit and a family crisis.', 'wxN1T1uxQ2g', 'A24', 6),
(11, 'anime', 'One Piece', array['Adventure','Action'], 1999, 93, null, 'TV Series · Ongoing', 'compass', array['Pirates','Shonen','Long-Running'], 'Monkey D. Luffy sails toward the largest treasure in the world with a crew of misfits, chasing freedom as much as riches.', '1KMcoJBMWE4', 'Toei Animation / Crunchyroll', 2),
(12, 'anime', 'My Hero Academia', array['Action','Superhero'], 2016, 91, null, 'TV Series', 'zap', array['Superheroes','School','Shonen'], 'A boy born without a superpower in a world full of heroes inherits the strongest power of all, and has to learn to live up to it.', 'zz37nGym3OQ', 'Bones / Crunchyroll', 7),
(13, 'anime', 'Chainsaw Man', array['Action','Horror'], 2022, 94, null, 'TV Series', 'flame', array['Devil Hunters','Body Horror','Shonen'], 'A poor young man merges with his pet chainsaw devil and becomes a blade-wielding exterminator for a shadowy government agency.', 'j9sSzNmB5po', 'MAPPA / Crunchyroll', 0),
(14, 'anime', 'Solo Leveling', array['Action','Fantasy'], 2024, 95, null, 'TV Series', 'sword', array['Dungeons','Power Fantasy','Webtoon'], 'The weakest hunter alive gains a mysterious system that lets him grow stronger with every dungeon he survives, and starts overtaking everyone else.', 'YvGSK8mIlt8', 'A-1 Pictures / Crunchyroll', 4),
(15, 'movie', 'The Batman', array['Crime','Thriller'], 2022, 93, '2h 56m', null, 'moon', array['Noir','Detective','DC'], 'A younger, more isolated Batman digs into Gotham''s political corruption while hunting a serial killer who targets the city''s elite.', 'WPVOf1ozYm4', 'Warner Bros. Pictures / DC', 1),
(16, 'movie', 'Top Gun: Maverick', array['Action','Drama'], 2022, 95, '2h 11m', null, 'zap', array['Aviation','Legacy Sequel','Tom Cruise'], 'Decades after the original, a still-restless naval aviator is called back to train a new generation of pilots for an almost impossible mission.', 'qSqVVswa420', 'Paramount Pictures', 3),
(17, 'movie', 'Deadpool & Wolverine', array['Action','Comedy'], 2024, 92, '2h 8m', null, 'sword', array['Multiverse','Marvel','R-Rated'], 'A washed-up mercenary drags a reluctant, much angrier antihero into a multiversal mess neither of them asked to help clean up.', '73_1biulkYk', 'Marvel Studios / 20th Century Studios', 5)
on conflict (id) do update set
  type = excluded.type, name = excluded.name, genre = excluded.genre, year = excluded.year,
  match = excluded.match, duration = excluded.duration, episodes = excluded.episodes,
  glyph = excluded.glyph, tags = excluded.tags, syn = excluded.syn, youtube_id = excluded.youtube_id,
  studio = excluded.studio, palette_seed = excluded.palette_seed;
  insert into public.titles (id,type,name,genre,year,match,duration,episodes,glyph,tags,syn,youtube_id,studio,palette_seed) values
(18, 'anime', 'Naruto', array['Action','Adventure'], 2002, 95, null, 'TV Series', 'leaf', array['Shonen','Ninja'], 'A young ninja dreams of becoming Hokage.', '-G9BqkgZXRA', 'Studio Pierrot', 1),
(19, 'anime', 'Naruto Shippuden', array['Action','Adventure'], 2007, 95, null, 'TV Series', 'leaf', array['Shonen','Ninja'], 'Naruto returns stronger to face the Akatsuki.', '22R0j8UKRzY', 'Studio Pierrot', 2),
(20, 'anime', 'Bleach', array['Action','Supernatural'], 2004, 95, null, 'TV Series', 'flame', array['Shonen','Soul Reapers'], 'Ichigo gains Soul Reaper powers.', 'OFHqL5hY3qg', 'Studio Pierrot', 3),
(21, 'movie', 'Interstellar', array['Sci-Fi','Adventure'], 2014, 95, '2h 49m', null, 'moon', array['Sci-Fi'], 'Explorers travel through a wormhole to save humanity.', 'zSWdZVtXT7E', 'Warner Bros.', 6),
(22, 'movie', 'Avengers: Endgame', array['Action','Sci-Fi'], 2019, 95, '3h 1m', null, 'zap', array['Marvel'], 'The Avengers assemble for one final battle.', 'TcMBFSGVi1c', 'Marvel Studios', 2)
on conflict (id) do update set type=excluded.type,name=excluded.name,genre=excluded.genre,year=excluded.year,match=excluded.match,duration=excluded.duration,episodes=excluded.episodes,glyph=excluded.glyph,tags=excluded.tags,syn=excluded.syn,youtube_id=excluded.youtube_id,studio=excluded.studio,palette_seed=excluded.palette_seed;
INSERT INTO public.titles (
  id, type, name, genre, year, match, duration, episodes,
  glyph, tags, syn, youtube_id, studio, palette_seed
)
VALUES
(18,'anime','Naruto',ARRAY['Action','Adventure'],2002,96,NULL,'220 Episodes','leaf',ARRAY['Ninja','Shonen','Adventure'],'A young ninja dreams of becoming Hokage while earning the respect of his village.','-G9BqkgZXRA','Studio Pierrot',1),

(19,'anime','Naruto Shippuden',ARRAY['Action','Adventure'],2007,98,NULL,'500 Episodes','leaf',ARRAY['Akatsuki','Shonen','Ninja'],'Naruto returns after training to face the Akatsuki and protect the ninja world.','22R0j8UKRzY','Studio Pierrot',2),

(20,'anime','Bleach',ARRAY['Action','Supernatural'],2004,95,NULL,'366 Episodes','flame',ARRAY['Soul Reapers','Shonen','Spirits'],'Ichigo Kurosaki gains Soul Reaper powers and battles evil spirits called Hollows.','OFHqL5hY3qg','Studio Pierrot',3),

(21,'anime','Bleach: Thousand-Year Blood War',ARRAY['Action','Fantasy'],2022,98,NULL,'TV Series','flame',ARRAY['Soul Society','War','Shonen'],'The final battle between Soul Reapers and the Quincy begins.','78WIYzX_m98','Studio Pierrot',4),

(22,'anime','Dragon Ball',ARRAY['Adventure','Comedy'],1986,92,NULL,'153 Episodes','zap',ARRAY['Martial Arts','Classic','Shonen'],'Young Goku begins his legendary adventure in search of the Dragon Balls.','s36szNpqix4','Toei Animation',5),

(23,'anime','Dragon Ball Z',ARRAY['Action','Adventure'],1989,98,NULL,'291 Episodes','zap',ARRAY['Saiyan','Shonen','Action'],'Goku defends Earth against increasingly powerful enemies.','Byo4rgMHUM4','Toei Animation',6),

(24,'anime','Dragon Ball Super',ARRAY['Action','Fantasy'],2015,94,NULL,'131 Episodes','zap',ARRAY['Tournament','Gods','Saiyan'],'Goku reaches new heights of power against gods and universes.','FN57gmQlmLU','Toei Animation',7),

(25,'anime','One Punch Man',ARRAY['Action','Comedy'],2015,96,NULL,'TV Series','zap',ARRAY['Hero','Comedy','Action'],'A hero who defeats every enemy with one punch searches for a real challenge.','Poo5lqoWSGw','Madhouse',0),

(26,'anime','Mob Psycho 100',ARRAY['Action','Comedy'],2016,95,NULL,'TV Series','ghost',ARRAY['Psychic','Comedy','Supernatural'],'A powerful psychic struggles to live a normal teenage life.','Bw-5Lka7gPE','Bones',1),

(27,'anime','Black Clover',ARRAY['Action','Fantasy'],2017,94,NULL,'170 Episodes','leaf',ARRAY['Magic','Shonen','Adventure'],'Asta aims to become the Wizard King despite having no magic.','PrgxJ1_sUcs','Studio Pierrot',2),

(28,'anime','Fire Force',ARRAY['Action','Fantasy'],2019,93,NULL,'TV Series','flame',ARRAY['Fire','Supernatural','Shonen'],'Special Fire Force soldiers battle mysterious human combustion incidents.','JBqxVX_LXvk','David Production',3),

(29,'anime','Dr. Stone',ARRAY['Adventure','Sci-Fi'],2019,95,NULL,'TV Series','leaf',ARRAY['Science','Survival','Adventure'],'A scientific genius rebuilds civilization thousands of years after humanity turns to stone.','yDdMuxGKIYs','TMS Entertainment',4),

(30,'anime','Death Note',ARRAY['Mystery','Thriller'],2006,99,NULL,'37 Episodes','ghost',ARRAY['Psychological','Crime','Supernatural'],'A student discovers a notebook that can kill anyone whose name is written inside it.','NlJZ-YgAt-c','Madhouse',5)

ON CONFLICT (id) DO UPDATE SET
type=EXCLUDED.type,
name=EXCLUDED.name,
genre=EXCLUDED.genre,
year=EXCLUDED.year,
match=EXCLUDED.match,
duration=EXCLUDED.duration,
episodes=EXCLUDED.episodes,
glyph=EXCLUDED.glyph,
tags=EXCLUDED.tags,
syn=EXCLUDED.syn,
youtube_id=EXCLUDED.youtube_id,
studio=EXCLUDED.studio,
palette_seed=EXCLUDED.palette_seed;


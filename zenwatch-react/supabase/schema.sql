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
INSERT INTO public.titles (
  id, type, name, genre, year, match, duration, episodes,
  glyph, tags, syn, youtube_id, studio, palette_seed
)
VALUES

(31,'anime','Hunter x Hunter',ARRAY['Action','Adventure'],2011,99,NULL,'148 Episodes','leaf',ARRAY['Hunters','Shonen','Adventure'],'Young Gon Freecss sets out to become a Hunter and find his father.','d6kBeJjTGnY','Madhouse',6),

(32,'anime','Vinland Saga',ARRAY['Action','Drama'],2019,98,NULL,'TV Series','sword',ARRAY['Vikings','Historical','Seinen'],'A young Viking seeks revenge while questioning the meaning of true strength.','H3fS-bZ4e2E','WIT Studio / MAPPA',2),

(33,'anime','Tokyo Ghoul',ARRAY['Action','Horror'],2014,94,NULL,'48 Episodes','ghost',ARRAY['Ghouls','Dark','Seinen'],'A college student becomes half-ghoul after a life-changing encounter.','vGuQeQsoRgU','Studio Pierrot',0),

(34,'anime','Parasyte: The Maxim',ARRAY['Action','Sci-Fi'],2014,97,NULL,'24 Episodes','ghost',ARRAY['Aliens','Body Horror','Seinen'],'A high-school student coexists with a parasite that failed to take over his brain.','Rm8UjBAS3cs','Madhouse',4),

(35,'anime','Code Geass',ARRAY['Action','Mecha'],2006,98,NULL,'50 Episodes','flame',ARRAY['Strategy','Rebellion','Mecha'],'An exiled prince gains the power of absolute command and leads a revolution.','Ab9ztHX-DVg','Sunrise',5),

(36,'anime','Steins;Gate',ARRAY['Sci-Fi','Thriller'],2011,99,NULL,'24 Episodes','moon',ARRAY['Time Travel','Psychological','Sci-Fi'],'A self-proclaimed mad scientist accidentally discovers time travel.','uMYhjVwp0Fk','White Fox',6),

(37,'anime','Re:ZERO - Starting Life in Another World',ARRAY['Fantasy','Drama'],2016,96,NULL,'TV Series','heart',ARRAY['Isekai','Time Loop','Fantasy'],'A teenager is transported to another world where death resets time.','ETWPtIfesyA','White Fox',1),

(38,'anime','Sword Art Online',ARRAY['Action','Fantasy'],2012,92,NULL,'TV Series','zap',ARRAY['VR','Game','Adventure'],'Players trapped in a virtual reality game must clear it to survive.','WmGQmACm2XU','A-1 Pictures',2),

(39,'anime','No Game No Life',ARRAY['Fantasy','Comedy'],2014,94,NULL,'12 Episodes','compass',ARRAY['Games','Fantasy','Siblings'],'Two genius gamers are transported to a world where everything is decided by games.','xX6R_TTnPEA','Madhouse',3),

(40,'anime','The Eminence in Shadow',ARRAY['Action','Fantasy'],2022,95,NULL,'TV Series','moon',ARRAY['Isekai','Comedy','Action'],'A boy obsessed with becoming a hidden mastermind accidentally creates a real secret organization.','PUiP4HhF5E8','Nexus',4),

(41,'anime','Blue Lock',ARRAY['Sports','Drama'],2022,96,NULL,'TV Series','zap',ARRAY['Football','Competition','Sports'],'Japan''s best young strikers compete to become the ultimate goal scorer.','IVsII3dLbWc','8bit',5),

(42,'anime','Haikyuu!!',ARRAY['Sports','Comedy'],2014,98,NULL,'85 Episodes','heart',ARRAY['Volleyball','Teamwork','Sports'],'A determined volleyball player joins Karasuno High to chase the national championship.','JOGp2c7-cKc','Production I.G',6)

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
INSERT INTO public.titles (
  id, type, name, genre, year, match, duration, episodes,
  glyph, tags, syn, youtube_id, studio, palette_seed
)
VALUES

(43,'movie','Iron Man',ARRAY['Action','Sci-Fi'],2008,96,'2h 6m',NULL,'zap',ARRAY['Marvel','MCU','Superhero'],'Tony Stark builds a powerful suit of armor and becomes Iron Man.','8ugaeA-nMTc','Marvel Studios',0),

(44,'movie','The Incredible Hulk',ARRAY['Action','Sci-Fi'],2008,88,'1h 52m',NULL,'zap',ARRAY['Marvel','MCU','Hulk'],'Bruce Banner searches for a cure while fleeing from the military.','xbqNb2PFKKA','Marvel Studios',1),

(45,'movie','Iron Man 2',ARRAY['Action','Sci-Fi'],2010,91,'2h 4m',NULL,'zap',ARRAY['Marvel','MCU','Tony Stark'],'Tony Stark faces new enemies while dealing with his own legacy.','BoohRoVA9WQ','Marvel Studios',2),

(46,'movie','Thor',ARRAY['Action','Fantasy'],2011,90,'1h 55m',NULL,'zap',ARRAY['Marvel','Asgard','MCU'],'The arrogant God of Thunder is banished to Earth.','JOddp-nlNvQ','Marvel Studios',3),

(47,'movie','Captain America: The First Avenger',ARRAY['Action','Adventure'],2011,92,'2h 4m',NULL,'shield',ARRAY['Marvel','MCU','WWII'],'Steve Rogers becomes the first super soldier.','JerVrbLldXw','Marvel Studios',4),

(48,'movie','The Avengers',ARRAY['Action','Sci-Fi'],2012,97,'2h 23m',NULL,'zap',ARRAY['Marvel','MCU','Team'],'Earth''s mightiest heroes unite against Loki.','eOrNdBpGMv8','Marvel Studios',5),

(49,'movie','Iron Man 3',ARRAY['Action','Sci-Fi'],2013,90,'2h 10m',NULL,'zap',ARRAY['Marvel','MCU','Tony Stark'],'Tony Stark battles the mysterious Mandarin.','Ke1Y3P9D0Bc','Marvel Studios',6),

(50,'movie','Thor: The Dark World',ARRAY['Action','Fantasy'],2013,87,'1h 52m',NULL,'zap',ARRAY['Marvel','Asgard','MCU'],'Thor faces the Dark Elves to save the Nine Realms.','npvJ9FTgZbM','Marvel Studios',7),

(51,'movie','Captain America: The Winter Soldier',ARRAY['Action','Thriller'],2014,98,'2h 16m',NULL,'shield',ARRAY['Marvel','Spy','MCU'],'Captain America uncovers a conspiracy within S.H.I.E.L.D.','7SlILk2WMTI','Marvel Studios',1),

(52,'movie','Guardians of the Galaxy',ARRAY['Action','Comedy'],2014,97,'2h 1m',NULL,'moon',ARRAY['Marvel','Space','MCU'],'A group of unlikely heroes protect a powerful artifact.','d96cjJhvlMA','Marvel Studios',2),

(53,'movie','Avengers: Age of Ultron',ARRAY['Action','Sci-Fi'],2015,93,'2h 21m',NULL,'zap',ARRAY['Marvel','MCU','Ultron'],'The Avengers battle a rogue AI determined to destroy humanity.','tmeOjFno6Do','Marvel Studios',3),

(54,'movie','Ant-Man',ARRAY['Action','Comedy'],2015,91,'1h 57m',NULL,'bug',ARRAY['Marvel','MCU','Heist'],'Scott Lang becomes Ant-Man and pulls off an impossible mission.','pWdKf3MneyI','Marvel Studios',4),

(55,'movie','Captain America: Civil War',ARRAY['Action','Adventure'],2016,98,'2h 27m',NULL,'shield',ARRAY['Marvel','MCU','Avengers'],'The Avengers split into opposing factions over government oversight.','dKrVegVI0Us','Marvel Studios',5)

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

INSERT INTO public.titles (
id,type,name,genre,year,match,duration,episodes,glyph,tags,syn,youtube_id,studio,palette_seed
)
VALUES

(56,'movie','Doctor Strange',ARRAY['Action','Fantasy'],2016,95,'1h 55m',NULL,'moon',ARRAY['Marvel','Magic','MCU'],'A brilliant surgeon becomes the Sorcerer Supreme after a life-changing accident.','HSzx-zryEgM','Marvel Studios',6),

(57,'movie','Guardians of the Galaxy Vol. 2',ARRAY['Action','Comedy'],2017,95,'2h 16m',NULL,'moon',ARRAY['Marvel','Space','MCU'],'The Guardians uncover the truth about Peter Quill''s father.','dW1BIid8Osg','Marvel Studios',7),

(58,'movie','Spider-Man: Homecoming',ARRAY['Action','Adventure'],2017,96,'2h 13m',NULL,'zap',ARRAY['Marvel','Spider-Man','MCU'],'Peter Parker balances high school life with being Spider-Man.','rk-dF1lIbIg','Marvel Studios',2),

(59,'movie','Thor: Ragnarok',ARRAY['Action','Comedy'],2017,98,'2h 10m',NULL,'flame',ARRAY['Marvel','Thor','Hulk'],'Thor teams up with Hulk to stop Ragnarok.','ue80QwXMRHg','Marvel Studios',1),

(60,'movie','Black Panther',ARRAY['Action','Adventure'],2018,97,'2h 14m',NULL,'ghost',ARRAY['Marvel','Wakanda','MCU'],'T''Challa returns home to become the king of Wakanda.','xjDjIWPwcPU','Marvel Studios',4),

(61,'movie','Avengers: Infinity War',ARRAY['Action','Sci-Fi'],2018,99,'2h 29m',NULL,'zap',ARRAY['Marvel','Thanos','MCU'],'The Avengers unite to stop Thanos from collecting the Infinity Stones.','6ZfuNTqbHE8','Marvel Studios',5),

(62,'movie','Ant-Man and the Wasp',ARRAY['Action','Comedy'],2018,91,'1h 58m',NULL,'leaf',ARRAY['Marvel','Quantum','MCU'],'Scott Lang joins forces with the Wasp on a rescue mission.','UUkn-enk2RU','Marvel Studios',3),

(63,'movie','Captain Marvel',ARRAY['Action','Sci-Fi'],2019,92,'2h 4m',NULL,'zap',ARRAY['Marvel','Cosmic','MCU'],'Carol Danvers becomes one of the universe''s most powerful heroes.','Z1BCujX3pw8','Marvel Studios',6),

(64,'movie','Spider-Man: Far From Home',ARRAY['Action','Adventure'],2019,94,'2h 9m',NULL,'zap',ARRAY['Marvel','Europe','MCU'],'Peter Parker faces new threats while on vacation in Europe.','Nt9L1jCKGnE','Marvel Studios',2),

(65,'movie','Black Widow',ARRAY['Action','Spy'],2021,90,'2h 14m',NULL,'ghost',ARRAY['Marvel','Natasha','MCU'],'Natasha Romanoff confronts her past before becoming an Avenger.','Fp9pNPdNwjI','Marvel Studios',7),

(66,'movie','Shang-Chi and the Legend of the Ten Rings',ARRAY['Action','Fantasy'],2021,95,'2h 12m',NULL,'sword',ARRAY['Marvel','Martial Arts','MCU'],'Shang-Chi faces his father and discovers his destiny.','8YjFbMbfXaQ','Marvel Studios',0),

(67,'movie','Spider-Man: No Way Home',ARRAY['Action','Adventure'],2021,99,'2h 28m',NULL,'zap',ARRAY['Marvel','Multiverse','Spider-Man'], 'Spider-Man''s identity is revealed, opening the multiverse.','JfVOs4VSpmA','Marvel Studios',5),

(68,'movie','Doctor Strange in the Multiverse of Madness',ARRAY['Action','Fantasy'],2022,94,'2h 6m',NULL,'moon',ARRAY['Marvel','Multiverse','Magic'],'Doctor Strange explores dangerous alternate realities.','aWzlQ2N6qqg','Marvel Studios',1)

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
INSERT INTO public.titles (
id,type,name,genre,year,match,duration,episodes,glyph,tags,syn,youtube_id,studio,palette_seed
)
VALUES

(69,'movie','The Batman',ARRAY['Crime','Thriller'],2022,97,'2h 56m',NULL,'ghost',ARRAY['DC','Detective','Batman'],'Batman investigates a series of murders committed by the Riddler.','WPVOf1ozYm4','Warner Bros. Pictures',2),

(70,'movie','Joker',ARRAY['Crime','Drama'],2019,98,'2h 2m',NULL,'ghost',ARRAY['DC','Psychological','Arthur Fleck'],'A failed comedian descends into madness and becomes Gotham''s infamous Joker.','zAGVQLHvwOY','Warner Bros. Pictures',3),

(71,'movie','Man of Steel',ARRAY['Action','Sci-Fi'],2013,93,'2h 23m',NULL,'zap',ARRAY['DC','Superman','Origin'],'Clark Kent embraces his destiny as Superman while facing General Zod.','T6DJcgm3wNY','Warner Bros. Pictures',1),

(72,'movie','Wonder Woman',ARRAY['Action','Fantasy'],2017,95,'2h 21m',NULL,'heart',ARRAY['DC','Amazon','Hero'],'Diana leaves her island to help end World War I.','1Q8fG0TtVAY','Warner Bros. Pictures',4),

(73,'movie','Aquaman',ARRAY['Action','Adventure'],2018,91,'2h 23m',NULL,'moon',ARRAY['DC','Atlantis','Adventure'],'Arthur Curry fights to become the rightful king of Atlantis.','WDkg3h8PCVU','Warner Bros. Pictures',5),

(74,'movie','The Dark Knight',ARRAY['Crime','Action'],2008,100,'2h 32m',NULL,'ghost',ARRAY['Batman','Joker','Nolan'],'Batman faces the Joker in one of Gotham''s darkest battles.','EXeTwQWrcwY','Warner Bros. Pictures',6),

(75,'movie','Batman Begins',ARRAY['Action','Crime'],2005,96,'2h 20m',NULL,'ghost',ARRAY['Batman','Origin','Nolan'],'Bruce Wayne begins his journey as Gotham''s protector.','neY2xVmOfUM','Warner Bros. Pictures',7),

(76,'movie','The Dark Knight Rises',ARRAY['Action','Crime'],2012,95,'2h 44m',NULL,'ghost',ARRAY['Batman','Bane','Nolan'],'Batman returns from retirement to face Bane.','g8evyE9TuYk','Warner Bros. Pictures',0),

(77,'movie','Interstellar',ARRAY['Sci-Fi','Adventure'],2014,100,'2h 49m',NULL,'moon',ARRAY['Space','Nolan','Sci-Fi'],'Explorers travel through a wormhole to save humanity.','zSWdZVtXT7E','Warner Bros. Pictures',1),

(78,'movie','Inception',ARRAY['Sci-Fi','Thriller'],2010,99,'2h 28m',NULL,'moon',ARRAY['Dreams','Nolan','Mind-Bending'],'A skilled thief enters dreams to steal valuable secrets.','YoHD9XEInc0','Warner Bros. Pictures',2),

(79,'movie','Oppenheimer',ARRAY['Drama','History'],2023,98,'3h 0m',NULL,'zap',ARRAY['Nolan','Biography','History'],'The story of J. Robert Oppenheimer and the Manhattan Project.','uYPbbksJxIg','Universal Pictures',3),

(80,'movie','Dunkirk',ARRAY['War','Drama'],2017,95,'1h 46m',NULL,'compass',ARRAY['War','Nolan','WWII'],'Allied soldiers struggle to evacuate from Dunkirk during World War II.','F-eMt3SrfFU','Warner Bros. Pictures',4),

(81,'movie','Tenet',ARRAY['Sci-Fi','Action'],2020,93,'2h 30m',NULL,'moon',ARRAY['Time','Nolan','Espionage'],'A secret agent manipulates time to prevent global catastrophe.','L3pk_TBkihU','Warner Bros. Pictures',5)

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
INSERT INTO public.titles (
id,type,name,genre,year,match,duration,episodes,glyph,tags,syn,youtube_id,studio,palette_seed
)
VALUES

(82,'movie','Avatar',ARRAY['Sci-Fi','Adventure'],2009,98,'2h 42m',NULL,'moon',ARRAY['Pandora','Epic','Sci-Fi'],'A marine enters the world of Pandora and becomes part of the Na''vi people.','5PSNL1qE6VY','20th Century Studios',1),

(83,'movie','Avatar: The Way of Water',ARRAY['Sci-Fi','Adventure'],2022,97,'3h 12m',NULL,'moon',ARRAY['Pandora','Family','Sci-Fi'],'Jake Sully and Neytiri protect their family in the oceans of Pandora.','d9MyW72ELq0','20th Century Studios',2),

(84,'movie','John Wick',ARRAY['Action','Thriller'],2014,97,'1h 41m',NULL,'sword',ARRAY['Assassin','Revenge','Action'],'A retired hitman returns to the underworld after a personal tragedy.','C0BMx-qxsP4','Lionsgate',3),

(85,'movie','John Wick: Chapter 2',ARRAY['Action','Thriller'],2017,96,'2h 2m',NULL,'sword',ARRAY['Assassin','Action','Crime'],'John Wick is forced back into the assassin world to honor a blood oath.','XGk2EfbD_Ps','Lionsgate',4),

(86,'movie','John Wick: Chapter 3 – Parabellum',ARRAY['Action','Thriller'],2019,97,'2h 10m',NULL,'sword',ARRAY['Assassin','Action','Crime'],'John Wick fights for survival after becoming the world''s most wanted assassin.','M7XM597XO94','Lionsgate',5),

(87,'movie','John Wick: Chapter 4',ARRAY['Action','Thriller'],2023,99,'2h 49m',NULL,'sword',ARRAY['Assassin','Action','Crime'],'John Wick challenges the High Table in a final fight for freedom.','qEVUtrk8_B4','Lionsgate',6),

(88,'movie','Mission: Impossible – Fallout',ARRAY['Action','Spy'],2018,98,'2h 27m',NULL,'compass',ARRAY['Spy','Action','Mission'],'Ethan Hunt races to prevent a global catastrophe.','wb49-oV0F78','Paramount Pictures',1),

(89,'movie','Mission: Impossible – Dead Reckoning Part One',ARRAY['Action','Spy'],2023,96,'2h 43m',NULL,'compass',ARRAY['Spy','AI','Mission'],'Ethan Hunt pursues a dangerous AI weapon before it falls into the wrong hands.','avz06PDqDbM','Paramount Pictures',2),

(90,'movie','Mad Max: Fury Road',ARRAY['Action','Adventure'],2015,98,'2h 0m',NULL,'flame',ARRAY['Post-Apocalyptic','Action','Desert'],'Max teams up with Furiosa in a high-speed escape across the wasteland.','hEJnMQG9ev8','Warner Bros. Pictures',3),

(91,'movie','The Matrix',ARRAY['Sci-Fi','Action'],1999,99,'2h 16m',NULL,'moon',ARRAY['AI','Cyberpunk','Classic'],'A hacker discovers the reality he knows is a simulation.','m8e-FF8MsqU','Warner Bros. Pictures',4),

(92,'movie','The Matrix Reloaded',ARRAY['Sci-Fi','Action'],2003,92,'2h 18m',NULL,'moon',ARRAY['AI','Cyberpunk','Sci-Fi'],'Neo continues the fight against the machines.','zsgrsiZoymA','Warner Bros. Pictures',5),

(93,'movie','The Matrix Revolutions',ARRAY['Sci-Fi','Action'],2003,90,'2h 9m',NULL,'moon',ARRAY['AI','Cyberpunk','Sci-Fi'],'The final battle between humans and machines begins.','hMbexEPAOQI','Warner Bros. Pictures',6),

(94,'movie','Edge of Tomorrow',ARRAY['Sci-Fi','Action'],2014,97,'1h 53m',NULL,'zap',ARRAY['Time Loop','Aliens','Action'],'A soldier relives the same day while fighting an alien invasion.','vw61gCe2oqI','Warner Bros. Pictures',7)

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
INSERT INTO public.titles (
id,type,name,genre,year,match,duration,episodes,glyph,tags,syn,youtube_id,studio,palette_seed
)
VALUES

(95,'movie','The Lord of the Rings: The Fellowship of the Ring',ARRAY['Fantasy','Adventure'],2001,100,'2h 58m',NULL,'compass',ARRAY['Fantasy','Middle-earth','Epic'],'A young hobbit begins a perilous quest to destroy the One Ring.','V75dMMIW2B4','New Line Cinema',0),

(96,'movie','The Lord of the Rings: The Two Towers',ARRAY['Fantasy','Adventure'],2002,99,'2h 59m',NULL,'compass',ARRAY['Fantasy','Middle-earth','Epic'],'The Fellowship is broken as the battle for Middle-earth intensifies.','LbfMDwc4azU','New Line Cinema',1),

(97,'movie','The Lord of the Rings: The Return of the King',ARRAY['Fantasy','Adventure'],2003,100,'3h 21m',NULL,'compass',ARRAY['Fantasy','Middle-earth','Epic'],'The final battle for Middle-earth begins as Frodo reaches Mount Doom.','r5X-hFf6Bwo','New Line Cinema',2),

(98,'movie','Harry Potter and the Sorcerer''s Stone',ARRAY['Fantasy','Adventure'],2001,97,'2h 32m',NULL,'moon',ARRAY['Magic','Wizard','Fantasy'],'Harry Potter discovers he is a wizard and begins his journey at Hogwarts.','VyHV0BRtdxo','Warner Bros. Pictures',3),

(99,'movie','Harry Potter and the Chamber of Secrets',ARRAY['Fantasy','Adventure'],2002,96,'2h 41m',NULL,'moon',ARRAY['Magic','Hogwarts','Fantasy'],'Harry returns to Hogwarts to uncover the mystery of the Chamber of Secrets.','1bq0qff4iF8','Warner Bros. Pictures',4),

(100,'movie','Harry Potter and the Prisoner of Azkaban',ARRAY['Fantasy','Adventure'],2004,98,'2h 22m',NULL,'moon',ARRAY['Magic','Sirius Black','Fantasy'],'Harry learns the truth about Sirius Black and his parents'' past.','lAxgztbYDbs','Warner Bros. Pictures',5)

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
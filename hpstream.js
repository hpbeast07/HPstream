/* ============================================================
   HPstream — Shutabug-Style Curated Cinema Gallery & Streamer
   ============================================================ */

(() => {
  'use strict';

  /* ============================================================
     SVG ICONS
     ============================================================ */
  const ic = {
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    bookmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    arrowL: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
    arrowR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>`
  };

  function ep(n, title, dur, desc, still) {
    return { ep: n, title, dur, desc, still: still || '' };
  }

  /* ============================================================
     CURATED CATALOG DATASET (FALLBACK + MERGED WITH SUPABASE TMDB)
     ============================================================ */
  const INITIAL_TITLES = [
    {
      id: 'midnight-horizon',
      title: 'Midnight Horizon',
      tmdbId: '603',
      type: 'movie',
      category: 'hollywood',
      tagline: 'When the sun sets, the truth rises.',
      rating: 8.8,
      year: 2026,
      duration: '2h 18m',
      age: 'U/A 16+',
      languages: ['English', 'Hindi'],
      genres: ['Action', 'Thriller', 'Crime'],
      quality: ['4K', '1080p'],
      cast: ['Adrian Cole', 'Nina Marsh', 'Owen Blake', 'Priya Anand'],
      director: 'Marcus Feld',
      description: 'A disgraced detective has one night to stop a citywide blackout scheme before it swallows everything he has left to protect.',
      poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/vKQi3bBA1y8?autoplay=1',
      isTrending: true
    },
    {
      id: 'rangrezz',
      title: 'Rangrezz: Symphony of Fire',
      tmdbId: '557',
      type: 'movie',
      category: 'bollywood',
      tagline: 'Every colour tells a story of rebellion and love.',
      rating: 8.6,
      year: 2026,
      duration: '2h 32m',
      age: 'U/A 13+',
      languages: ['Hindi', 'English', 'Tamil'],
      genres: ['Drama', 'Romance', 'Action'],
      quality: ['4K', '1080p'],
      cast: ['Aarav Malhotra', 'Simran Kapoor', 'Devika Rao'],
      director: 'Kabir Suri',
      description: 'A master textile artisan in old Jodhpur discovers an underground heritage smuggling ring, igniting a fiery revolution.',
      poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/L_LUpnjgPso?autoplay=1',
      isTrending: true
    },
    {
      id: 'kage-no-kishi',
      title: 'Kage no Kishi: Shadow Knight',
      tmdbId: '94605',
      type: 'series',
      category: 'anime',
      tagline: 'The Shadow Knight remembers every lost timeline.',
      rating: 9.1,
      year: 2026,
      duration: 'Series',
      age: 'U/A 16+',
      languages: ['Japanese', 'English', 'Hindi'],
      genres: ['Animation', 'Action', 'Fantasy', 'Sci-Fi'],
      quality: ['4K', '1080p'],
      cast: ['Ren Katsuragi', 'Miu Fujita', 'Kenjiro Tsuda'],
      director: 'Studio Kurogane',
      description: 'A cursed swordsman bound to relive every fatal battle finds a temporal blade that retains memory across loops.',
      poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/1roy4o4tqQM?autoplay=1',
      isTrending: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'The First Loop: Blood & Petals', '24m', 'Kirei wakes on the rain-soaked battlefield for the forty-seventh time.'),
            ep(2, 'The Ashen Prince', '23m', 'A shadow merchant reveals the secret bloodline behind the Emperor\'s army.'),
            ep(3, 'Blade of the Forgotten Gods', '25m', 'Kirei infiltrates the Grand Clocktower before midnight.')
          ]
        }
      ]
    },
    {
      id: 'winter-sonata-redux',
      title: 'Winter Sonata Redux',
      tmdbId: '93405',
      type: 'series',
      category: 'kdrama',
      tagline: 'Some melodies echo through decades of snow.',
      rating: 8.9,
      year: 2026,
      duration: 'Series',
      age: 'U/A 13+',
      languages: ['Korean', 'English', 'Hindi'],
      genres: ['Drama', 'Romance'],
      quality: ['4K', '1080p'],
      cast: ['Ji-ho Baek', 'Soo-ah Lim', 'Tae-yang Moon'],
      director: 'Han Seo-yeon',
      description: 'A concert pianist returns to her snowbound alpine hometown after a decade away, uncovering a forgotten concerto.',
      poster: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/kJQP7kiw5Fk?autoplay=1',
      isTrending: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'First Snowfall in Pyeongchang', '62m', 'Soo-ah checks into Room 4 without recognizing the innkeeper.'),
            ep(2, 'The Silent Piano in the Attic', '58m', 'An unfinished music sheet reveals secrets kept hidden for ten years.')
          ]
        }
      ]
    },
    {
      id: 'velocity',
      title: 'Velocity: Chrono Surge',
      tmdbId: '157336',
      type: 'movie',
      category: 'hollywood',
      tagline: 'Outrun the clock before time runs out for humanity.',
      rating: 8.5,
      year: 2026,
      duration: '1h 58m',
      age: 'U/A 16+',
      languages: ['English', 'Hindi'],
      genres: ['Sci-Fi', 'Action', 'Thriller'],
      quality: ['4K', '1080p'],
      cast: ['Owen Blake', 'Rhea Sato', 'Tomas King'],
      director: 'Wren Achebe',
      description: 'In a metropolis where human lifespan is traded as digital currency, an underground runner intercepts unlimited time credits.',
      poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/yoPeAms42t4?autoplay=1',
      isTrending: true
    },
    {
      id: 'steel-requiem',
      title: 'Steel Requiem',
      tmdbId: '245891',
      type: 'movie',
      category: 'hollywood',
      tagline: 'Loyalty has a price. Vengeance is priceless.',
      rating: 8.2,
      year: 2026,
      duration: '2h 11m',
      age: 'A 18+',
      languages: ['English', 'Hindi'],
      genres: ['Action', 'Crime', 'Thriller'],
      quality: ['4K', '1080p'],
      cast: ['Tomas King', 'Adrian Cole', 'Rhea Sato'],
      director: 'Ines Calder',
      description: 'A retired special operative is summoned back to the underworld when his former brotherhood orchestrates a hostile takeover.',
      poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/tgbNymZ7vqY?autoplay=1',
      isTrending: false
    },
    {
      id: 'seoul-undercover',
      title: 'Seoul Undercover',
      tmdbId: '119051',
      type: 'series',
      category: 'kdrama',
      tagline: 'Trust no badge. The syndicate is everywhere.',
      rating: 8.7,
      year: 2025,
      duration: 'Series',
      age: 'U/A 16+',
      languages: ['Korean', 'English'],
      genres: ['Crime', 'Thriller', 'Mystery', 'Action'],
      quality: ['4K', '1080p'],
      cast: ['Tae-yang Moon', 'Eun-ji Park', 'Ji-ho Baek'],
      director: 'Choi Min-jae',
      description: 'An undercover intelligence agent infiltrates an elite maritime syndicate just as internal affairs opens a treason inquiry.',
      poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/L_LUpnjgPso?autoplay=1',
      isTrending: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'Infiltration Point', '55m', 'Eun-ji establishes her undercover identity inside the Port District.'),
            ep(2, 'The Double Ledger', '57m', 'A cryptographic key proves corruption within the Commissioner\'s circle.')
          ]
        }
      ]
    },
    {
      id: 'firewall',
      title: 'Firewall: Cyber Heist',
      tmdbId: '66732',
      type: 'series',
      category: 'webseries',
      tagline: 'Every system has a zero-day exploit.',
      rating: 8.3,
      year: 2026,
      duration: 'Series',
      age: 'U/A 16+',
      languages: ['English', 'Hindi'],
      genres: ['Thriller', 'Crime', 'Sci-Fi'],
      quality: ['4K', '1080p'],
      cast: ['Priya Anand', 'Wren Achebe', 'Faisal Rhone'],
      director: 'Dana Okafor',
      description: 'A rogue security architect discovers an artificial intelligence backdoor implanted deep into global banking infrastructure.',
      poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/1roy4o4tqQM?autoplay=1',
      isTrending: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'Zero Day Protocol', '38m', 'Priya uncovers code executing outside the central cloud.'),
            ep(2, 'The Air Gap Defense', '36m', 'The team isolates a quantum server in an abandoned bunker.')
          ]
        }
      ]
    },
    {
      id: 'punjab-heist',
      title: 'The Great Punjab Robbery',
      tmdbId: '27205',
      type: 'movie',
      category: 'bollywood',
      tagline: 'One vault. Five misfits. Zero regrets.',
      rating: 9.0,
      year: 2026,
      duration: '2h 14m',
      age: 'U/A 13+',
      languages: ['Hindi', 'Punjabi'],
      genres: ['Comedy', 'Crime', 'Action'],
      quality: ['4K', '1080p'],
      cast: ['Diljit Dosanjh', 'Ammy Virk', 'Sonam Bajwa'],
      director: 'Anurag Singh',
      description: 'Five small-town dreamers plot the boldest bullion heist in Chandigarh history, only to find the vault belongs to a rival syndicate.',
      poster: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/yoPeAms42t4?autoplay=1',
      isTrending: true
    },
    {
      id: 'neon-samurai',
      title: 'Neon Samurai: Zero',
      tmdbId: '37854',
      type: 'movie',
      category: 'anime',
      tagline: 'Cut through the static.',
      rating: 8.7,
      year: 2025,
      duration: '1h 52m',
      age: 'U/A 16+',
      languages: ['Japanese', 'English', 'Hindi'],
      genres: ['Animation', 'Action', 'Sci-Fi'],
      quality: ['4K', '1080p'],
      cast: ['Kenjiro Tsuda', 'Saori Hayami'],
      director: 'Shinichiro Watanabe',
      description: 'In a flooded megacity powered by rogue AI, a lone cyber-ronin escorts a memory-wiped android across five syndicate districts.',
      poster: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/1roy4o4tqQM?autoplay=1',
      isTrending: false
    },
    {
      id: 'aurora-protocol',
      title: 'Aurora Protocol',
      tmdbId: '299534',
      type: 'movie',
      category: 'hollywood',
      tagline: 'Beyond the arctic circle lies the final signal.',
      rating: 8.4,
      year: 2025,
      duration: '2h 04m',
      age: 'U/A 13+',
      languages: ['English', 'Hindi'],
      genres: ['Sci-Fi', 'Mystery', 'Adventure'],
      quality: ['4K', '1080p'],
      cast: ['Rebecca Ferguson', 'Oscar Isaac', 'Dev Patel'],
      director: 'Denis Villeneuve',
      description: 'A deep-space listening outpost in Svalbard intercepts a repeating mathematical sequence coming from beneath the polar ice shelf.',
      poster: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/yoPeAms42t4?autoplay=1',
      isTrending: false
    },
    {
      id: 'mayasabha',
      title: 'Mayasabha: Hall of Illusion',
      tmdbId: '155',
      type: 'movie',
      category: 'bollywood',
      tagline: 'Nothing inside the palace is what it seems.',
      rating: 9.0,
      year: 2026,
      duration: '2h 25m',
      age: 'U/A 16+',
      languages: ['Hindi', 'Telugu', 'Tamil'],
      genres: ['Mystery', 'Thriller', 'Drama'],
      quality: ['4K', '1080p'],
      cast: ['Manoj Bajpayee', 'Rakul Preet', 'Vijay Sethupathi'],
      director: 'Rahi Anil Barve',
      description: 'An investigative journalist enters a labyrinthine desert palace where every mirror hides a century-old political conspiracy.',
      poster: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/tgbNymZ7vqY?autoplay=1',
      isTrending: false
    }
  ];

  let TITLES = [...INITIAL_TITLES];
  const byId = {};
  function rebuildIndex() {
    Object.keys(byId).forEach(k => delete byId[k]);
    TITLES.forEach(t => { byId[t.id] = t; });
  }
  rebuildIndex();

  /* ============================================================
     SUPABASE TMDB & STREAM BACKEND ENGINE
     ============================================================ */
  const SUPABASE_TMDB_URL = 'https://hwuguxuqytxdslbuawdp.supabase.co/functions/v1/tmdb';
  const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/';

  const TMDB_GENRES = {
    28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
    80: 'Crime', 99: 'Documentary', 18: 'Drama', 14: 'Fantasy',
    27: 'Horror', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 53: 'Thriller'
  };

  function tmdbImage(path, size = 'w780') {
    return path ? `${TMDB_IMAGE_BASE}${size}${path}` : '';
  }

  async function tmdbRequest(action, params = {}) {
    const query = new URLSearchParams({ action, ...params });
    const response = await fetch(`${SUPABASE_TMDB_URL}?${query.toString()}`);
    if (!response.ok) throw new Error(`TMDB error ${response.status}`);
    return await response.json();
  }

  async function getStreamUrl(item, season = 1, episode = 1) {
    const params = {
      action: 'stream',
      type: item.type === 'series' ? 'tv' : 'movie',
      id: item.tmdbId
    };
    if (item.type === 'series') {
      params.season = season;
      params.episode = episode;
    }
    const query = new URLSearchParams(params);
    const response = await fetch(`${SUPABASE_TMDB_URL}?${query.toString()}`);
    if (!response.ok) throw new Error(`Stream error ${response.status}`);
    const data = await response.json();
    if (!data.embed_url) throw new Error('Stream URL not found');
    return data.embed_url;
  }

  function convertTMDBTitle(item, forcedType = null) {
    const isSeries = forcedType === 'series' || item.media_type === 'tv' || !!item.name;
    const title = isSeries ? item.name : item.title;
    const date = isSeries ? item.first_air_date : item.release_date;
    const language = String(item.original_language || '').toLowerCase();

    let category = 'hollywood';
    if (isSeries) {
      if (language === 'ko') category = 'kdrama';
      else if (language === 'ja') category = 'anime';
      else category = 'webseries';
    } else if (['hi', 'ta', 'te', 'ml', 'kn'].includes(language)) {
      category = 'bollywood';
    }

    const genres = Array.isArray(item.genre_ids)
      ? item.genre_ids.map(id => TMDB_GENRES[id]).filter(Boolean)
      : (Array.isArray(item.genres) ? item.genres.map(g => g.name || g).filter(Boolean) : ['Drama']);

    return {
      id: `${isSeries ? 'tv' : 'movie'}-${item.id}`,
      tmdbId: String(item.id),
      title: title || 'Untitled',
      type: isSeries ? 'series' : 'movie',
      category,
      tagline: item.overview ? item.overview.split('.')[0] : 'Stream on HPstream.',
      rating: Number(Number(item.vote_average || 8.0).toFixed(1)),
      year: date ? Number(date.slice(0, 4)) : 2026,
      duration: item.runtime ? `${Math.floor(item.runtime / 60)}h ${item.runtime % 60}m` : (isSeries ? 'Series' : '2h 10m'),
      age: item.adult ? 'A 18+' : 'U/A 13+',
      languages: language ? [language.toUpperCase(), 'English'] : ['English'],
      genres: genres.length ? genres : ['Action', 'Drama'],
      quality: ['4K', '1080p'],
      cast: item.credits && item.credits.cast ? item.credits.cast.slice(0, 4).map(c => c.name) : ['HPstream Cast'],
      director: item.credits && item.credits.crew ? (item.credits.crew.find(c => c.job === 'Director')?.name || 'Cinema Studio') : 'Cinema Studio',
      description: item.overview || 'Stream this title exclusively on HPstream in HD & 4K.',
      isTrending: (item.vote_average || 0) > 7.2,
      poster: tmdbImage(item.poster_path, 'w780') || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=85',
      backdrop: tmdbImage(item.backdrop_path, 'w1280') || tmdbImage(item.poster_path, 'w780') || 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1280&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/vKQi3bBA1y8?autoplay=1',
      seasons: []
    };
  }

  async function searchTMDB(query) {
    if (!query || !query.trim()) return [];
    try {
      const data = await tmdbRequest('search', { query: query.trim(), page: '1' });
      return (data.results || [])
        .filter(item => !item.adult)
        .map(item => convertTMDBTitle(item, item.media_type === 'tv' ? 'series' : 'movie'));
    } catch (err) {
      console.warn('TMDB search error:', err);
      return [];
    }
  }

  async function hydrateSeriesSeasons(item) {
    if (!item || item.type !== 'series' || (item.seasons && item.seasons.length > 0) || !item.tmdbId) return;
    try {
      const data = await tmdbRequest('tv', { id: String(item.tmdbId) });
      const avgDur = (Array.isArray(data.episode_run_time) && data.episode_run_time[0])
        ? `${data.episode_run_time[0]}m`
        : (data.last_episode_to_air && data.last_episode_to_air.runtime ? `${data.last_episode_to_air.runtime}m` : '45m');

      if (Array.isArray(data.seasons)) {
        item.seasons = data.seasons
          .filter(s => s.season_number > 0)
          .map(s => {
            const count = Number(s.episode_count) || 0;
            return {
              season: s.season_number,
              name: s.name || `Season ${s.season_number}`,
              episodeCount: count,
              episodes: Array.from({ length: count > 0 ? count : 1 }, (_, idx) =>
                ep(idx + 1, `Episode ${idx + 1}`, avgDur, s.overview || 'Stream this episode on HPstream.')
              )
            };
          });
        if (state.view === 'detail' && state.params.id === item.id) render();
      }
    } catch {}
  }

  async function loadHPStreamTMDB() {
    try {
      const [t1, t2, p1, p2] = await Promise.allSettled([
        tmdbRequest('trending', { page: '1' }),
        tmdbRequest('trending', { page: '2' }),
        tmdbRequest('popular', { page: '1' }),
        tmdbRequest('popular', { page: '2' })
      ]);

      const freshItems = [];
      [t1, t2].forEach(res => {
        if (res.status === 'fulfilled' && res.value && Array.isArray(res.value.results)) {
          freshItems.push(...res.value.results.map(i => convertTMDBTitle(i)));
        }
      });
      [p1, p2].forEach(res => {
        if (res.status === 'fulfilled' && res.value && Array.isArray(res.value.results)) {
          freshItems.push(...res.value.results.map(i => convertTMDBTitle(i, 'movie')));
        }
      });

      if (freshItems.length) {
        const map = new Map();
        [...freshItems, ...INITIAL_TITLES].forEach(item => {
          if (item && !map.has(item.id)) map.set(item.id, item);
        });
        TITLES = Array.from(map.values());
        rebuildIndex();
        if (state.view === 'home' || state.view === 'browse') render();
      }
    } catch (err) {
      console.warn('Supabase TMDB sync failed, using local catalog:', err);
    }
  }

  /* ============================================================
     EMBED SERVERS
     ============================================================ */
  const EMBED_SERVERS = {
    vidsrc: {
      name: 'VidSrc HD',
      url: (item, season, epNum) => {
        if (!item.tmdbId) return null;
        return item.type === 'series'
          ? `https://vidsrc.to/embed/tv/${item.tmdbId}/${season}/${epNum}`
          : `https://vidsrc.to/embed/movie/${item.tmdbId}`;
      }
    },
    embedsu: {
      name: 'EmbedSu 4K',
      url: (item, season, epNum) => {
        if (!item.tmdbId) return null;
        return item.type === 'series'
          ? `https://embed.su/embed/tv/${item.tmdbId}/${season}/${epNum}`
          : `https://embed.su/embed/movie/${item.tmdbId}`;
      }
    },
    autoembed: {
      name: 'AutoEmbed',
      url: (item, season, epNum) => {
        if (!item.tmdbId) return null;
        return item.type === 'series'
          ? `https://player.autoembed.cc/embed/tv/${item.tmdbId}/${season}/${epNum}`
          : `https://player.autoembed.cc/embed/movie/${item.tmdbId}`;
      }
    },
    multiembed: {
      name: 'MultiEmbed',
      url: (item, season, epNum) => {
        if (!item.tmdbId) return null;
        return item.type === 'series'
          ? `https://multiembed.mov/?video_id=${item.tmdbId}&tmdb=1&s=${season}&e=${epNum}`
          : `https://multiembed.mov/?video_id=${item.tmdbId}&tmdb=1`;
      }
    }
  };

  /* ============================================================
     PERSISTENCE & STATE
     ============================================================ */
  function loadWatchlist() {
    try { return new Set(JSON.parse(localStorage.getItem('hpstream_watchlist') || '[]')); }
    catch { return new Set(); }
  }

  function saveWatchlist() {
    try { localStorage.setItem('hpstream_watchlist', JSON.stringify([...state.watchlist])); } catch {}
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem('hpstream_history') || '[]'); }
    catch { return []; }
  }

  function saveHistoryItem(id, label) {
    try {
      const list = loadHistory().filter(x => x.id !== id);
      list.unshift({ id, label, ts: Date.now() });
      localStorage.setItem('hpstream_history', JSON.stringify(list.slice(0, 20)));
    } catch {}
  }

  function loadTheme() {
    try { return localStorage.getItem('hpstream_theme') || 'dark'; }
    catch { return 'dark'; }
  }

  const state = {
    view: 'home',         // 'home' | 'collection' | 'browse' | 'detail' | 'watch' | 'watchlist' | 'profile'
    homeMode: 'gallery',  // 'gallery' | 'list'
    collectionSlug: 'trending',
    galleryIdx: 0,
    collectionIdx: 0,
    params: {},
    watchlist: loadWatchlist(),
    activeServer: 'vidsrc',
    theme: loadTheme(),
    searchOpen: false,
    searchQuery: '',
    searchResults: [],
    helpOpen: false,
    newsletterDismissed: false
  };

  const COLLECTIONS_META = {
    trending: {
      title: 'TRENDING MOVIES',
      kicker: 'COLLECTION · 01',
      desc: 'A curated selection of the most watched, highest-rated trending movies streaming right now on HPstream — updated live from global charts in 4K & HD.',
      items: () => {
        const list = TITLES.filter(t => t.isTrending && t.type === 'movie');
        return list.length ? list : TITLES.filter(t => t.type === 'movie');
      }
    },
    hollywood: {
      title: 'HOLLYWOOD',
      kicker: 'COLLECTION · 02',
      desc: 'Blockbuster cinema, sci-fi epics, and neo-noir thrillers from Hollywood.',
      items: () => TITLES.filter(t => t.category === 'hollywood')
    },
    bollywood: {
      title: 'BOLLYWOOD',
      kicker: 'COLLECTION · 03',
      desc: 'Contemporary Indian cinema, musical dramas, and high-stakes heists.',
      items: () => TITLES.filter(t => t.category === 'bollywood')
    },
    anime: {
      title: 'ANIME',
      kicker: 'COLLECTION · 04',
      desc: 'Animated features and series from acclaimed Japanese studios.',
      items: () => TITLES.filter(t => t.category === 'anime')
    },
    kdrama: {
      title: 'K-DRAMA',
      kicker: 'COLLECTION · 05',
      desc: 'Critically acclaimed Korean dramas, thrillers, and romances.',
      items: () => TITLES.filter(t => t.category === 'kdrama')
    },
    webseries: {
      title: 'WEB SERIES',
      kicker: 'COLLECTION · 06',
      desc: 'Binge-worthy original series and limited-run mysteries.',
      items: () => TITLES.filter(t => t.category === 'webseries')
    }
  };

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#000000' : '#f2f2f0');
    try { localStorage.setItem('hpstream_theme', theme); } catch {}
  }
  applyTheme(state.theme);

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    let stack = root.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.className = 'toast-stack';
      root.appendChild(stack);
    }
    const el = document.createElement('div');
    el.className = 'toast-pill';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  /* ============================================================
     HEADER & NAVIGATION
     ============================================================ */
  function headerHTML() {
    const wlCount = state.watchlist.size;
    const isHome = state.view === 'home';
    const isMovies = state.view === 'browse' && state.params.type === 'movie';
    const isSeries = state.view === 'browse' && state.params.type === 'series';
    const isCollections = state.view === 'browse' && !state.params.type;

    return `
      <header class="sh-top">
        <div class="sh-top-left">
          <button type="button" class="sh-icon-btn mobile-menu-trigger" data-action="open-mobile-nav" aria-label="Menu">
            ${ic.menu}
          </button>
          <a href="#home" class="logo" data-action="go-home" aria-label="HPSTREAM">HPSTREAM<span class="dot">.</span></a>
          <nav class="sh-nav" aria-label="Primary">
            <button type="button" class="sh-nav-link ${isHome ? 'active' : ''}" data-action="go-home">Home</button>
            <button type="button" class="sh-nav-link ${isMovies ? 'active' : ''}" data-action="browse-type" data-val="movie">Movies</button>
            <button type="button" class="sh-nav-link ${isSeries ? 'active' : ''}" data-action="browse-type" data-val="series">Series</button>
            <button type="button" class="sh-nav-link ${isCollections ? 'active' : ''}" data-action="browse-filter" data-val="all">Collections</button>
            <div style="position:relative;">
              <button type="button" class="sh-nav-link" data-action="toggle-help">Help</button>
              ${state.helpOpen ? `
                <div class="sh-dropdown-panel sh-help-panel">
                  <div class="sh-chrome-label" style="margin-bottom:10px;">HPSTREAM SUPPORT</div>
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    <button type="button" class="sh-search-hit" data-action="open-policy" data-val="contact"><span>Request a Movie / Series</span><span class="sh-chrome-label">→</span></button>
                    <button type="button" class="sh-search-hit" data-action="open-policy" data-val="privacy"><span>Privacy Policy</span><span class="sh-chrome-label">→</span></button>
                    <button type="button" class="sh-search-hit" data-action="open-policy" data-val="dmca"><span>DMCA Notice</span><span class="sh-chrome-label">→</span></button>
                    <button type="button" class="sh-search-hit" data-action="open-policy" data-val="disclaimer"><span>Disclaimer</span><span class="sh-chrome-label">→</span></button>
                  </div>
                </div>
              ` : ''}
            </div>
          </nav>
        </div>

        <div class="sh-top-right">
          <div class="sh-search-wrap">
            <div class="sh-search-pill ${state.searchOpen ? 'expanded' : ''}">
              ${ic.search}
              <input
                type="search"
                id="sh-search-input"
                placeholder="Search"
                value="${esc(state.searchQuery)}"
                autocomplete="off"
                aria-label="Search movies and series"
              >
              <span class="sh-kbd">Ctrl K</span>
            </div>
            ${state.searchOpen ? searchDropdownHTML() : ''}
          </div>

          <button type="button" class="sh-icon-btn" data-action="toggle-theme" aria-label="Toggle theme" title="Switch Light / Dark mode">
            ${state.theme === 'dark' ? ic.sun : ic.moon}
          </button>
          <button type="button" class="sh-icon-btn" data-action="go-watchlist" aria-label="Saved list" title="Saved List">
            ${ic.bookmark}
            ${wlCount > 0 ? `<span class="sh-badge-count">${wlCount}</span>` : ''}
          </button>
          <button type="button" class="sh-icon-btn" data-action="go-profile" aria-label="Settings" title="Settings &amp; History">
            ${ic.user}
          </button>
        </div>
      </header>
    `;
  }

  function searchDropdownHTML() {
    const q = state.searchQuery.trim().toLowerCase();
    const localHits = q
      ? TITLES.filter(t =>
          t.title.toLowerCase().includes(q) ||
          t.genres.some(g => g.toLowerCase().includes(q)) ||
          t.category.toLowerCase().includes(q)
        )
      : TITLES.slice(0, 6);

    const combined = new Map();
    [...localHits, ...state.searchResults].forEach(item => {
      if (item && !combined.has(item.id)) combined.set(item.id, item);
    });
    const list = Array.from(combined.values()).slice(0, 8);

    return `
      <div class="sh-dropdown-panel" id="sh-search-dropdown">
        <div class="sh-chrome-label">BROWSE COLLECTIONS</div>
        <div class="sh-chip-row" style="margin-bottom:14px;">
          <button type="button" class="sh-chip" data-action="browse-cat" data-val="hollywood">Hollywood</button>
          <button type="button" class="sh-chip" data-action="browse-cat" data-val="bollywood">Bollywood</button>
          <button type="button" class="sh-chip" data-action="browse-cat" data-val="anime">Anime</button>
          <button type="button" class="sh-chip" data-action="browse-cat" data-val="kdrama">K-Drama</button>
          <button type="button" class="sh-chip" data-action="browse-cat" data-val="webseries">Web Series</button>
        </div>

        <div class="sh-chrome-label" style="margin-bottom:6px;">${q ? 'MATCHING TITLES' : 'FEATURED TITLES'}</div>
        <div id="sh-search-hits-box">
          ${list.length ? list.map(h => `
            <button type="button" class="sh-search-hit" data-action="open-detail" data-id="${h.id}">
              <img src="${esc(h.poster)}" alt="">
              <div style="min-width:0;flex:1;">
                <div style="font-size:0.92rem;font-weight:500;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(h.title)}</div>
                <div class="sh-chrome-label" style="font-size:9px;">${h.year} · ★ ${Number(h.rating || 8).toFixed(1)} · ${h.type === 'series' ? 'Series' : 'Movie'}</div>
              </div>
              <span class="sh-chrome-label">→</span>
            </button>
          `).join('') : `<div style="padding:14px 4px;color:var(--dim);font-size:0.88rem;">No matching titles found.</div>`}
        </div>
      </div>
    `;
  }

  function mobileNavHTML() {
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
        <span class="logo">HPSTREAM<span class="dot">.</span></span>
        <button type="button" class="sh-icon-btn" data-action="close-mobile-nav" aria-label="Close">${ic.close}</button>
      </div>
      <div style="margin-bottom:18px;">
        <div class="sh-mobile-search-box">
          ${ic.search}
          <input type="search" id="sh-mobile-search-input" placeholder="Search movies, series..." value="${esc(state.searchQuery)}" aria-label="Search movies and series">
        </div>
        <div id="sh-mobile-search-results"></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="go-home">Home (Gallery / List)</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="browse-type" data-val="movie">Movies</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="browse-type" data-val="series">Series</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="browse-cat" data-val="hollywood">Hollywood</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="browse-cat" data-val="bollywood">Bollywood</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="browse-cat" data-val="anime">Anime</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="browse-cat" data-val="kdrama">K-Drama</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="go-watchlist">Saved (${state.watchlist.size})</button>
        <button type="button" class="sh-nav-link" style="text-align:left;" data-action="go-profile">Settings</button>
      </div>
    `;
  }

  /* ============================================================
     HOMEPAGE: GALLERY MODE (3D CURVED ROTUNDA) & LIST MODE
     ============================================================ */
  function galleryModeHTML() {
    return `
      <div class="sh-switches" role="group" aria-label="View mode">
        <button type="button" class="sh-switch-btn active" data-action="set-home-mode" data-mode="gallery">Gallery</button>
        <button type="button" class="sh-switch-btn" data-action="set-home-mode" data-mode="list">List</button>
      </div>

      <section class="sh-gallery-scene is-webgl" id="sh-gallery-scene" aria-label="3D Cinema Gallery">
        <canvas id="sh-rotunda-canvas" aria-label="Interactive 3D Cinema Gallery Corridor"></canvas>

        ${!state.newsletterDismissed ? `
          <aside class="sh-origami-card" id="sh-origami-card" aria-label="Weekly Releases Newsletter">
            <button type="button" class="sh-origami-close" data-action="close-newsletter" aria-label="Dismiss newsletter">${ic.close}</button>
            <div class="sh-origami-kicker">NEWSLETTER</div>
            <h2 class="sh-origami-title">WEEKLY RELEASES</h2>
            <p class="sh-origami-desc">New movies, trending drops and 4K picks, a few times a week. Nothing else.</p>
            <form class="sh-origami-form" id="sh-newsletter-form">
              <input type="email" id="sh-newsletter-email" placeholder="you@example.com" required aria-label="Email address">
              <button type="submit" class="sh-origami-submit" aria-label="Subscribe">${ic.arrowR}</button>
            </form>
            <div class="sh-origami-note">Unsubscribe whenever you like.</div>
          </aside>
        ` : ''}

        <div class="sh-gallery-hud-center scene-rise">
          <div class="sh-chrome-label">YOU ARE WALKING PAST</div>
          <h1>TRENDING MOVIES</h1>
          <button type="button" class="sh-enter-link" data-action="enter-collection" data-slug="trending">
            ENTER THE COLLECTION →
          </button>
        </div>

        <div class="sh-gallery-hud-right">
          <div class="sh-round-arrows">
            <button type="button" class="sh-round-btn" data-action="gallery-prev" aria-label="Previous">${ic.arrowL}</button>
            <button type="button" class="sh-round-btn" data-action="gallery-next" aria-label="Next">${ic.arrowR}</button>
          </div>
          <div class="sh-hud-hint">
            SCROLL OR DRAG TO WALK ROUND<br>
            CLICK A TILE TO LOOK CLOSER
          </div>
        </div>
      </section>
    `;
  }

  /* ============================================================
     THREE.JS 3D CIRCULAR CORRIDOR (LANDING PAGE ONLY)
     ============================================================ */
  const corridor3D = {
    rafId: null,
    renderer: null,
    scene: null,
    camera: null,
    targetTheta: 0,
    theta: 0,
    tiltVel: 0,
    tiltAngle: 0,
    hitMeshes: [],
    onResize: null,
    onWheel: null,
    onPointerDown: null,
    onPointerMove: null,
    onPointerUp: null,
    onClick: null
  };

  function disposeCorridor3D() {
    if (corridor3D.rafId) {
      cancelAnimationFrame(corridor3D.rafId);
      corridor3D.rafId = null;
    }
    if (corridor3D.onResize) window.removeEventListener('resize', corridor3D.onResize);
    if (corridor3D.onPointerMove) window.removeEventListener('pointermove', corridor3D.onPointerMove);
    if (corridor3D.onPointerUp) window.removeEventListener('pointerup', corridor3D.onPointerUp);
    if (corridor3D.renderer) {
      try { corridor3D.renderer.dispose(); } catch {}
      corridor3D.renderer = null;
    }
    corridor3D.scene = null;
    corridor3D.camera = null;
    corridor3D.hitMeshes = [];
  }

  function makeSpotlightTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 384;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 155, 16, 128, 175, 185);
    g.addColorStop(0, 'rgba(255, 254, 248, 0.98)');
    g.addColorStop(0.55, 'rgba(252, 250, 244, 0.45)');
    g.addColorStop(1, 'rgba(240, 238, 232, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 384);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makePlaqueTexture(title, sub) {
    const c = document.createElement('canvas');
    c.width = 360;
    c.height = 84;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = 'rgba(17, 17, 16, 0.14)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, c.width - 2, c.height - 2);
    ctx.fillStyle = '#111110';
    ctx.font = '600 22px Georgia, serif';
    ctx.textBaseline = 'middle';
    const label = title.length > 24 ? title.slice(0, 23) + '…' : title;
    ctx.fillText(label, 16, 32);
    ctx.fillStyle = '#686865';
    ctx.font = '500 15px monospace';
    ctx.fillText(sub.toUpperCase(), 16, 60);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function makeDividerTexture(kicker, title) {
    const c = document.createElement('canvas');
    c.width = 384;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f2f1ec';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = 'rgba(17,17,16,0.08)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, c.width - 4, c.height - 4);
    ctx.fillStyle = '#686865';
    ctx.font = '500 18px monospace';
    ctx.fillText(kicker, 36, 200);
    ctx.fillStyle = '#111110';
    ctx.font = '700 44px "Bebas Neue", Arial, sans-serif';
    const words = title.split(' ');
    words.forEach((w, i) => ctx.fillText(w, 36, 256 + i * 48));
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function stepCorridor(dir) {
    corridor3D.targetTheta -= dir * 0.24;
  }

  function initShutabug3DCorridor() {
    disposeCorridor3D();
    const canvas = document.getElementById('sh-rotunda-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const isDark = state.theme === 'dark';
    const width = window.innerWidth;
    const height = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    const scene = new THREE.Scene();
    const fogColor = isDark ? 0x0b0e16 : 0xebeae5;
    scene.background = new THREE.Color(fogColor);
    scene.fog = new THREE.Fog(fogColor, 22, 54);

    // Wide architectural perspective camera standing inside the curved corridor
    const getCorridorFov = (w) => (w < 600 ? 78 : (w < 960 ? 68 : 58));
    const camera = new THREE.PerspectiveCamera(getCorridorFov(width), width / height, 0.1, 120);

    // Dimensions of circular corridor (both left & right walls)
    const R_IN = 13.5;     // inner wall (left side, curving left)
    const R_OUT = 24.5;    // outer wall (right sweeping showcase wall)
    const R_CAM = 18.2;    // camera walking path radius
    const WALL_H = 10.6;
    const FLOOR_Y = -3.6;
    const CEIL_Y = FLOOR_Y + WALL_H;

    const wallColor = isDark ? 0xeae9e4 : 0xf4f3ef;
    const wallMat = new THREE.MeshBasicMaterial({ color: wallColor, side: THREE.DoubleSide });

    // Outer curved wall
    const outerGeo = new THREE.CylinderGeometry(R_OUT, R_OUT, WALL_H, 160, 1, true);
    const outerWall = new THREE.Mesh(outerGeo, wallMat);
    outerWall.position.y = FLOOR_Y + WALL_H / 2;
    scene.add(outerWall);

    // Inner curved wall (left side of corridor)
    const innerGeo = new THREE.CylinderGeometry(R_IN, R_IN, WALL_H, 120, 1, true);
    const innerWall = new THREE.Mesh(innerGeo, wallMat);
    innerWall.position.y = FLOOR_Y + WALL_H / 2;
    scene.add(innerWall);

    // Floor ring
    const floorGeo = new THREE.RingGeometry(R_IN - 0.5, R_OUT + 0.5, 160);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x2a2c33 : 0xd6d5d0,
      side: THREE.DoubleSide
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = FLOOR_Y;
    scene.add(floor);

    // Ceiling ring
    const ceilGeo = new THREE.RingGeometry(R_IN - 0.5, R_OUT + 0.5, 160);
    ceilGeo.rotateX(Math.PI / 2);
    const ceilMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x090c14 : 0xf2f1ec,
      side: THREE.DoubleSide
    });
    const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
    ceiling.position.y = CEIL_Y;
    scene.add(ceiling);

    // Shared spotlight halo texture & texture loader
    const spotTex = makeSpotlightTexture();
    const spotMat = new THREE.MeshBasicMaterial({
      map: spotTex,
      transparent: true,
      depthWrite: false
    });
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    const hitMeshes = [];
    const items = TITLES.length ? TITLES : INITIAL_TITLES;
    const outerSlots = 24;
    const innerSlots = 14;

    function mountArtwork(item, radius, angle, faceInward, isDivider = false) {
      const group = new THREE.Group();
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      group.position.set(x, 0.75, z);
      group.lookAt(faceInward ? 0 : x * 2, 0.75, faceInward ? 0 : z * 2);

      // Soft spotlight glow on the wall behind the artwork
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 8.6), spotMat);
      halo.position.set(0, 0.25, 0.01);
      group.add(halo);

      // Artwork dimensions
      const w = 3.0;
      const h = 4.25;
      const matPad = 0.22;
      const frameThickness = 0.16;
      const frameDepth = 0.14;

      if (!isDivider) {
        // Subtle wall drop shadow behind the 3D frame
        const shadow = new THREE.Mesh(
          new THREE.PlaneGeometry(w + matPad * 2 + frameThickness * 2 + 0.2, h + matPad * 2 + frameThickness * 2 + 0.2),
          new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18, depthWrite: false })
        );
        shadow.position.set(0.08, 0.06, 0.025);
        group.add(shadow);

        // Outer museum frame (deep matte charcoal / obsidian wood with 3D depth)
        const outerFrameGeo = new THREE.BoxGeometry(
          w + matPad * 2 + frameThickness * 2,
          h + matPad * 2 + frameThickness * 2,
          frameDepth
        );
        const outerFrameMat = new THREE.MeshBasicMaterial({ color: 0x161618 });
        const outerFrame = new THREE.Mesh(outerFrameGeo, outerFrameMat);
        outerFrame.position.set(0, 0.15, frameDepth / 2 + 0.02);
        group.add(outerFrame);

        // Crisp subtle inner bevel trim
        const bevelGeo = new THREE.PlaneGeometry(w + matPad * 2 + 0.06, h + matPad * 2 + 0.06);
        const bevelMat = new THREE.MeshBasicMaterial({ color: 0xd6d3cb });
        const bevel = new THREE.Mesh(bevelGeo, bevelMat);
        bevel.position.set(0, 0.15, frameDepth + 0.022);
        group.add(bevel);

        // Ivory gallery mat board
        const matGeo = new THREE.PlaneGeometry(w + matPad * 2, h + matPad * 2);
        const matBoardMat = new THREE.MeshBasicMaterial({ color: 0xf7f6f2 });
        const matBoard = new THREE.Mesh(matGeo, matBoardMat);
        matBoard.position.set(0, 0.15, frameDepth + 0.028);
        group.add(matBoard);
      }

      const artGeo = new THREE.PlaneGeometry(w, h);
      let artMat;

      if (isDivider) {
        artMat = new THREE.MeshBasicMaterial({
          map: makeDividerTexture('HPSTREAM', 'TRENDING MOVIES')
        });
      } else {
        artMat = new THREE.MeshBasicMaterial({ color: 0x22252c });
        if (item.poster) {
          const isTMDB = item.poster.includes('image.tmdb.org');
          const texUrl = isTMDB
            ? `https://wsrv.nl/?url=${encodeURIComponent(item.poster)}&w=600&output=jpg`
            : item.poster;
          loader.load(texUrl, (tex) => {
            if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
            artMat.color.setHex(0xffffff);
            artMat.map = tex;
            artMat.needsUpdate = true;
          }, undefined, () => {
            // Fallback to direct URL if proxy unavailable
            loader.load(item.poster, (tex2) => {
              if ('colorSpace' in tex2 && THREE.SRGBColorSpace) tex2.colorSpace = THREE.SRGBColorSpace;
              artMat.color.setHex(0xffffff);
              artMat.map = tex2;
              artMat.needsUpdate = true;
            }, undefined, () => {});
          });
        }
      }

      const artMesh = new THREE.Mesh(artGeo, artMat);
      artMesh.position.set(0, 0.15, isDivider ? 0.08 : frameDepth + 0.036);
      artMesh.userData = isDivider
        ? { kind: 'collection', slug: 'trending', label: 'TRENDING MOVIES' }
        : { kind: 'detail', id: item.id, label: item.title };
      group.add(artMesh);
      hitMeshes.push(artMesh);

      if (!isDivider) {
        const plaqueTex = makePlaqueTexture(item.title, `${item.year} · ★ ${Number(item.rating || 8).toFixed(1)}`);
        const plaque = new THREE.Mesh(
          new THREE.PlaneGeometry(2.15, 0.5),
          new THREE.MeshBasicMaterial({ map: plaqueTex, transparent: true })
        );
        plaque.position.set(-0.62, -2.76, 0.06);
        group.add(plaque);
      }

      scene.add(group);
    }

    // Mount movie posters all around the sweeping outer wall
    for (let i = 0; i < outerSlots; i++) {
      const angle = (i / outerSlots) * Math.PI * 2;
      if (i === 4) {
        mountArtwork(null, R_OUT - 0.16, angle, true, true);
      } else {
        mountArtwork(items[i % items.length], R_OUT - 0.16, angle, true, false);
      }
    }

    // Mount movie posters along the inner left wall too (gallery on both sides!)
    for (let i = 0; i < innerSlots; i++) {
      const angle = ((i + 0.5) / innerSlots) * Math.PI * 2;
      mountArtwork(items[(i + 9) % items.length], R_IN + 0.16, angle, false, false);
    }

    // Camera & controls
    corridor3D.renderer = renderer;
    corridor3D.scene = scene;
    corridor3D.camera = camera;
    corridor3D.hitMeshes = hitMeshes;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    let dragging = false;
    let moved = false;
    let lastX = 0;

    corridor3D.onWheel = (e) => {
      e.preventDefault();
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      corridor3D.targetTheta += d * 0.00095;
    };

    corridor3D.onPointerDown = (e) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
    };

    corridor3D.onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - lastX;
        if (Math.abs(dx) > 3) moved = true;
        corridor3D.targetTheta -= dx * 0.0028;
        lastX = e.clientX;
      }

      // Hover tooltip pill
      const tip = document.getElementById('sh-cursor-tip');
      if (tip && !dragging) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length) {
          tip.textContent = hits[0].object.userData.label || 'Inspect movie';
          tip.classList.add('visible');
          tip.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 16}px, 0) scale(1)`;
          canvas.style.cursor = 'pointer';
        } else {
          tip.classList.remove('visible');
          canvas.style.cursor = 'grab';
        }
      }
    };

    corridor3D.onPointerUp = () => {
      dragging = false;
    };

    corridor3D.onClick = () => {
      if (moved) return;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length) {
        const u = hits[0].object.userData;
        if (u.kind === 'collection') {
          state.collectionSlug = u.slug || 'trending';
          state.collectionIdx = 0;
          navigate('collection', { slug: state.collectionSlug });
        } else if (u.kind === 'detail' && u.id) {
          navigate('detail', { id: u.id });
        }
      }
    };

    corridor3D.onResize = () => {
      if (!corridor3D.renderer || !corridor3D.camera) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      corridor3D.camera.fov = getCorridorFov(w);
      corridor3D.camera.aspect = w / h;
      corridor3D.camera.updateProjectionMatrix();
      corridor3D.renderer.setSize(w, h);
    };

    canvas.addEventListener('wheel', corridor3D.onWheel, { passive: false });
    canvas.addEventListener('pointerdown', corridor3D.onPointerDown);
    canvas.addEventListener('click', corridor3D.onClick);
    window.addEventListener('pointermove', corridor3D.onPointerMove, { passive: true });
    window.addEventListener('pointerup', corridor3D.onPointerUp, { passive: true });
    window.addEventListener('resize', corridor3D.onResize, { passive: true });

    let prev = corridor3D.theta;
    function animate() {
      if (!corridor3D.renderer) return;
      const diff = corridor3D.targetTheta - corridor3D.theta;
      corridor3D.theta += diff * 0.085;
      const vel = corridor3D.theta - prev;
      prev = corridor3D.theta;

      // Subtle camera banking/tilt left-right as you walk round the curve
      const targetTilt = Math.max(-0.045, Math.min(0.045, -vel * 1.4));
      corridor3D.tiltAngle += (targetTilt - corridor3D.tiltAngle) * 0.1;

      const t = corridor3D.theta;
      const camX = Math.cos(t) * R_CAM;
      const camZ = Math.sin(t) * R_CAM;

      // Look ahead turning LEFT along the circular curve (outer sweeping wall on right, curving LEFT)
      const lookT = t - 0.56;
      const lookR = R_CAM + 2.6;
      camera.position.set(camX, 0.55, camZ);
      camera.lookAt(Math.cos(lookT) * lookR, 0.35, Math.sin(lookT) * lookR);
      camera.rotation.z += corridor3D.tiltAngle;

      renderer.render(scene, camera);
      corridor3D.rafId = requestAnimationFrame(animate);
    }

    animate();
  }

  /* ============================================================
     OG SHUTABUG INERTIA ROTUNDA, SWAY PHYSICS & CURSOR TOOLTIP
     ============================================================ */
  const rotundaAnim = {
    rafId: null,
    pos: 0,
    target: 0,
    sway: 0,
    swayVel: 0,
    lastView: null,
    lastTime: 0,
    initialized: false
  };

  function getReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function stepRotundaFrame(now) {
    const track = document.getElementById('sh-rotunda-track');
    if (!track) {
      rotundaAnim.rafId = null;
      return;
    }

    const alcoves = Array.from(track.querySelectorAll('.sh-alcove'));
    const count = alcoves.length;
    if (!count) {
      rotundaAnim.rafId = null;
      return;
    }

    const isCol = state.view === 'collection';
    const dt = rotundaAnim.lastTime ? Math.min(0.05, (now - rotundaAnim.lastTime) / 1000) : 0.016;
    rotundaAnim.lastTime = now;

    // Sync target index when view switches
    if (rotundaAnim.lastView !== state.view) {
      rotundaAnim.lastView = state.view;
      rotundaAnim.target = isCol ? state.collectionIdx : state.galleryIdx;
      rotundaAnim.pos = rotundaAnim.target;
      rotundaAnim.sway = 0;
      rotundaAnim.swayVel = 0;
    } else {
      rotundaAnim.target = isCol ? state.collectionIdx : state.galleryIdx;
    }

    const reduced = getReducedMotion();
    if (reduced) {
      rotundaAnim.pos = rotundaAnim.target;
      rotundaAnim.sway = 0;
    } else {
      const prevPos = rotundaAnim.pos;
      const ease = 1 - Math.pow(0.0018, dt);
      rotundaAnim.pos += (rotundaAnim.target - rotundaAnim.pos) * ease;
      if (Math.abs(rotundaAnim.target - rotundaAnim.pos) < 0.0008) {
        rotundaAnim.pos = rotundaAnim.target;
      }

      const moveVel = (rotundaAnim.pos - prevPos) / Math.max(dt, 0.008);
      // Expressive spring-damper left-right tilt physics (matches OG shutabug sway)
      const force = -moveVel * 5.2 - rotundaAnim.sway * 12 - rotundaAnim.swayVel * 2.8;
      rotundaAnim.swayVel += force * dt;
      rotundaAnim.sway += rotundaAnim.swayVel * dt;
      rotundaAnim.sway = Math.max(-22, Math.min(22, rotundaAnim.sway));
      rotundaAnim.lean = Math.max(-14, Math.min(14, -moveVel * 1.35));
    }

    // Wrap smoothly in range [0, count)
    const current = ((rotundaAnim.pos % count) + count) % count;
    const snapped = ((Math.round(rotundaAnim.pos) % count) + count) % count;
    const radius = Math.min(window.innerWidth * 0.62, 760);
    const tSec = now * 0.001;

    alcoves.forEach((el, idx) => {
      let diff = idx - current;
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;

      const absDiff = Math.abs(diff);
      if (absDiff > 4.2) {
        el.style.visibility = 'hidden';
        el.style.pointerEvents = 'none';
        return;
      }

      const angle = diff * 26;
      const rad = (angle * Math.PI) / 180;
      const x = Math.sin(rad) * radius;
      const z = (Math.cos(rad) - 1) * radius * 0.85;
      const rotY = -angle * 0.9;
      const scale = Math.max(0.72, 1.06 - absDiff * 0.08);
      const opacity = absDiff > 3.5 ? 0 : Math.max(0.25, 1 - absDiff * 0.22);

      // Subtle breeze + strong left-right tilt on slide for both Homepage & Collection
      const breeze = !reduced ? Math.sin(tSec * 1.35 + idx * 0.85) * (isCol ? 1.2 : 0.45) : 0;
      const tiltMult = isCol ? 1.0 : 0.72;
      const falloff = Math.max(0.45, 1 - absDiff * 0.1);
      const dynamicTilt = reduced ? 0 : ((rotundaAnim.sway + (rotundaAnim.lean || 0) * 0.45) * tiltMult * falloff + breeze);

      el.style.visibility = 'visible';
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(100 - Math.round(absDiff * 10));
      el.style.pointerEvents = absDiff > 3 ? 'none' : 'auto';
      el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateZ(${dynamicTilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });

    if (isCol) {
      const swayBar = document.getElementById('sh-sway-bar');
      if (swayBar) {
        const pct = Math.max(-150, Math.min(150, rotundaAnim.sway * 9.5));
        swayBar.style.transform = `translateX(calc(-50% + ${pct.toFixed(1)}%))`;
      }

      const meta = COLLECTIONS_META[state.collectionSlug] || COLLECTIONS_META.trending;
      const items = meta.items();
      const active = items[snapped];
      const counter = document.getElementById('sh-collection-counter');
      const colTitle = document.getElementById('sh-col-hud-title');
      const colLink = document.getElementById('sh-col-hud-link');
      if (counter) counter.textContent = `${String(snapped + 1).padStart(2, '0')} — ${String(count).padStart(2, '0')}`;
      if (active && colTitle && colLink && colLink.dataset.id !== active.id) {
        colTitle.textContent = active.title;
        colLink.dataset.id = active.id;
      }

      // Draw curved 3D perspective wire aligned precisely with the hanging clips
      const wirePath = document.getElementById('sh-collection-wire-path');
      const wireShadow = document.getElementById('sh-collection-wire-shadow');
      const stage = track.parentElement;
      const sampleEl = alcoves[0];
      if (wirePath && stage && sampleEl) {
        const sceneRect = stage.parentElement ? stage.parentElement.getBoundingClientRect() : stage.getBoundingClientRect();
        const stageRect = stage.getBoundingClientRect();
        const w = stageRect.width;
        const h = stageRect.height;
        const stageOffsetY = stageRect.top - sceneRect.top;
        const cx = w * 0.5;
        const topPct = window.innerWidth <= 760 ? 0.42 : 0.40;
        const cy = stageOffsetY + h * topPct;
        const tileH = sampleEl.offsetHeight || 340;
        const persp = 1400;
        // Local offset from element center to the top clip center
        const localClipY = -tileH * 0.5 - 12;

        // Subtle dynamic bounce on wire when tiles swing
        const bounce = reduced ? 0 : rotundaAnim.sway * 0.35;
        const pts = [];
        const segs = 36;
        for (let s = 0; s <= segs; s++) {
          const d = -4.2 + (8.4 * s) / segs;
          const ang = d * 26;
          const rad = (ang * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const z = (Math.cos(rad) - 1) * radius * 0.85;
          const p = persp / (persp - z);
          const sx = cx + x * p;
          const sy = cy + (localClipY + bounce * Math.cos(rad)) * p;
          pts.push(`${s === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`);
        }
        const dAttr = pts.join(' ');
        wirePath.setAttribute('d', dAttr);
        if (wireShadow) wireShadow.setAttribute('d', dAttr);
      }
    }

    rotundaAnim.rafId = requestAnimationFrame(stepRotundaFrame);
  }

  function positionRotunda() {
    if (!rotundaAnim.rafId) {
      rotundaAnim.lastTime = 0;
      rotundaAnim.rafId = requestAnimationFrame(stepRotundaFrame);
    }
  }

  function setupCursorTooltip() {
    let tip = document.getElementById('sh-cursor-tip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'sh-cursor-tip';
      tip.className = 'sh-cursor-tip';
      document.body.appendChild(tip);
    }
    if (tip.dataset.bound === '1') return;
    tip.dataset.bound = '1';

    let tx = -9999;
    let ty = -9999;
    let cx = -9999;
    let cy = -9999;
    let visible = false;
    let tipRaf = null;

    function animateTip() {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      tip.style.transform = `translate3d(${(cx + 16).toFixed(1)}px, ${(cy + 16).toFixed(1)}px, 0) scale(${visible ? 1 : 0.9})`;
      if (visible || Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        tipRaf = requestAnimationFrame(animateTip);
      } else {
        tipRaf = null;
      }
    }

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const target = e.target.closest('.sh-alcove, .sh-tile');
      if (target) {
        const titleEl = target.querySelector('.plaque-title, .sh-tile-title');
        const label = titleEl ? titleEl.textContent.trim() : 'Inspect movie';
        if (tip.textContent !== label) tip.textContent = label;
        if (!visible) {
          visible = true;
          tip.classList.add('visible');
          cx = e.clientX;
          cy = e.clientY;
        }
        tx = e.clientX;
        ty = e.clientY;
        if (!tipRaf) tipRaf = requestAnimationFrame(animateTip);
      } else if (visible) {
        visible = false;
        tip.classList.remove('visible');
      }
    }, { passive: true });
  }

  /* ============================================================
     COLLECTION PAGE (SHUTABUG /shop/prints/<slug> EQUIVALENT)
     ============================================================ */
  function renderCollection(slug = 'trending') {
    const meta = COLLECTIONS_META[slug] || COLLECTIONS_META.trending;
    const items = meta.items();
    const count = items.length;

    if (state.homeMode === 'list') {
      return `
        <div class="sh-switches" role="group" aria-label="View mode">
          <button type="button" class="sh-switch-btn" data-action="set-home-mode" data-mode="gallery">Gallery</button>
          <button type="button" class="sh-switch-btn active" data-action="set-home-mode" data-mode="list">List</button>
        </div>

        <main class="sh-list-page">
          <div style="margin-bottom:2rem;">
            <button type="button" class="sh-chrome-label" data-action="go-home" style="color:var(--ink);">← HOME</button>
            <h1 style="margin:10px 0 0;font-family:var(--font-display);font-size:clamp(2.2rem,5vw,3.8rem);font-weight:400;line-height:0.95;letter-spacing:0.02em;">${esc(meta.title)}</h1>
            <p class="sh-collection-intro">${esc(meta.desc)}</p>
            <div class="sh-chrome-label">${count} TITLES IN THIS COLLECTION</div>
          </div>

          <div>
            ${items.map(item => `
              <article class="sh-row" data-reveal data-action="open-detail" data-id="${item.id}">
                <div class="sh-row-thumb">
                  <img src="${esc(item.backdrop || item.poster)}" alt="${esc(item.title)}" loading="lazy">
                </div>
                <div class="sh-row-body">
                  <h3 class="sh-row-title">${esc(item.title)}</h3>
                  <div class="sh-row-sub">${esc((item.genres || []).slice(0, 3).join(' · '))} · ${item.year}</div>
                  <p class="sh-row-desc">${esc(item.description)}</p>
                </div>
                <div class="sh-row-price">★ ${Number(item.rating || 8).toFixed(1)}</div>
                <div class="sh-row-go">→</div>
              </article>
            `).join('')}
          </div>
        </main>
      `;
    }

    const curIdx = count ? ((state.collectionIdx % count) + count) % count : 0;
    const active = items[curIdx] || items[0];

    return `
      <div class="sh-switches" role="group" aria-label="View mode">
        <button type="button" class="sh-switch-btn active" data-action="set-home-mode" data-mode="gallery">Gallery</button>
        <button type="button" class="sh-switch-btn" data-action="set-home-mode" data-mode="list">List</button>
      </div>

      <section class="sh-gallery-scene" id="sh-gallery-scene" aria-label="${esc(meta.title)} Gallery">
        <div class="sh-gallery-ceiling" aria-hidden="true"></div>
        <div class="sh-gallery-wall" aria-hidden="true"></div>
        <svg class="sh-collection-wire-svg" id="sh-collection-wire-svg" aria-hidden="true">
          <path class="sh-collection-wire-shadow" id="sh-collection-wire-shadow" d=""></path>
          <path class="sh-collection-wire-path" id="sh-collection-wire-path" d=""></path>
        </svg>
        <div class="sh-gallery-floor" aria-hidden="true"></div>

        <div class="sh-rotunda-stage">
          <div class="sh-rotunda-track" id="sh-rotunda-track">
            ${items.map((item, idx) => `
              <article class="sh-alcove is-hanging" data-idx="${idx}" data-action="open-detail" data-id="${item.id}">
                <div class="sh-alcove-frame">
                  <div class="sh-alcove-shot">
                    <img src="${esc(item.poster)}" alt="${esc(item.title)}" draggable="false">
                    <div class="sh-alcove-hover-detail">
                      <div class="sh-tile-overlay-meta">★ ${Number(item.rating || 8).toFixed(1)} · ${item.year} · ${esc((item.quality || ['4K'])[0])}</div>
                      <div class="sh-tile-overlay-desc">${esc(item.description)}</div>
                    </div>
                  </div>
                </div>
                <div class="sh-alcove-plaque">
                  <div class="plaque-title">${esc(item.title)}</div>
                  <div class="plaque-sub">${item.year} · ★ ${Number(item.rating || 8).toFixed(1)}</div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>

        <div class="sh-collection-counter">
          <div id="sh-collection-counter">${String(curIdx + 1).padStart(2, '0')} — ${String(count).padStart(2, '0')}</div>
          <div class="sh-sway-wrap" aria-hidden="true">
            <div class="sh-sway-label">SWAY</div>
            <div class="sh-sway-track"><div class="sh-sway-bar" id="sh-sway-bar"></div></div>
          </div>
        </div>

        <div class="sh-gallery-hud-center scene-rise" style="max-width:36rem;">
          <div class="sh-chrome-label">${esc(meta.title)}</div>
          <h1 id="sh-col-hud-title">${active ? esc(active.title) : ''}</h1>
          <p style="margin:6px auto 10px;font-size:0.86rem;color:var(--dim);line-height:1.45;max-width:32rem;">${esc(meta.desc)}</p>
          ${active ? `
            <button type="button" class="sh-enter-link" id="sh-col-hud-link" data-action="open-detail" data-id="${active.id}">
              WATCH OR INSPECT →
            </button>
          ` : ''}
        </div>

        <div class="sh-gallery-hud-right">
          <div class="sh-round-arrows">
            <button type="button" class="sh-round-btn" data-action="gallery-prev" aria-label="Previous">${ic.arrowL}</button>
            <button type="button" class="sh-round-btn" data-action="gallery-next" aria-label="Next">${ic.arrowR}</button>
          </div>
          <div class="sh-hud-hint">
            TAP A MOVIE TO WATCH<br>
            SWITCH TO LIST FOR ALL ${count}
          </div>
        </div>
      </section>
    `;
  }

  function listModeHTML() {
    const groups = [
      { key: 'all', title: 'All Movies & Series', items: TITLES, action: 'browse-filter', val: 'all' },
      { key: 'trending', title: 'Trending Now', items: TITLES.filter(t => t.isTrending), action: 'browse-filter', val: 'trending' },
      { key: 'hollywood', title: 'Hollywood', items: TITLES.filter(t => t.category === 'hollywood'), action: 'browse-cat', val: 'hollywood' },
      { key: 'bollywood', title: 'Bollywood', items: TITLES.filter(t => t.category === 'bollywood'), action: 'browse-cat', val: 'bollywood' },
      { key: 'anime', title: 'Anime', items: TITLES.filter(t => t.category === 'anime'), action: 'browse-cat', val: 'anime' },
      { key: 'kdrama', title: 'K-Drama', items: TITLES.filter(t => t.category === 'kdrama'), action: 'browse-cat', val: 'kdrama' },
      { key: 'webseries', title: 'Web Series', items: TITLES.filter(t => t.category === 'webseries'), action: 'browse-cat', val: 'webseries' }
    ].filter(g => g.items.length > 0);

    return `
      <div class="sh-switches" role="group" aria-label="View mode">
        <button type="button" class="sh-switch-btn" data-action="set-home-mode" data-mode="gallery">Gallery</button>
        <button type="button" class="sh-switch-btn active" data-action="set-home-mode" data-mode="list">List</button>
      </div>

      <main class="sh-list-page">
        ${groups.map(g => `
          <section class="sh-list-section">
            <div class="sh-list-head" data-reveal>
              <div class="sh-list-head-left">
                <h2>${esc(g.title)}</h2>
                <span class="sh-chrome-label">${g.items.length} TITLES</span>
              </div>
              <button type="button" class="sh-chrome-label" data-action="${g.action}" data-val="${esc(g.val)}" style="color:var(--ink);">
                ALL ${g.items.length} →
              </button>
            </div>
            <div>
              ${g.items.map(item => `
                <article class="sh-row" data-reveal data-action="open-detail" data-id="${item.id}">
                  <div class="sh-row-thumb">
                    <img src="${esc(item.backdrop || item.poster)}" alt="${esc(item.title)}" loading="lazy">
                  </div>
                  <div class="sh-row-body">
                    <h3 class="sh-row-title">${esc(item.title)}</h3>
                    <div class="sh-row-sub">${esc((item.genres || []).slice(0, 3).join(' · '))} · ${item.year}</div>
                    <p class="sh-row-desc">${esc(item.description)}</p>
                  </div>
                  <div class="sh-row-price">★ ${Number(item.rating || 8).toFixed(1)}</div>
                  <div class="sh-row-go">→</div>
                </article>
              `).join('')}
            </div>
          </section>
        `).join('')}
      </main>
    `;
  }

  /* ============================================================
     4-COLUMN MOVIE TILE GRID (SHUTABUG .sh-tile)
     ============================================================ */
  function movieTileHTML(item) {
    const isSaved = state.watchlist.has(item.id);
    return `
      <article class="sh-tile" data-action="open-detail" data-id="${item.id}">
        <div class="sh-tile-shot">
          <img src="${esc(item.poster)}" alt="${esc(item.title)}" loading="lazy">
          <div class="sh-tile-overlay">
            <div class="sh-tile-overlay-meta">★ ${Number(item.rating || 8).toFixed(1)} · ${item.year} · ${esc((item.quality || ['HD'])[0])}</div>
            <div class="sh-tile-overlay-desc">${esc(item.description)}</div>
          </div>
        </div>
        <div class="sh-tile-foot">
          <div style="min-width:0;">
            <h3 class="sh-tile-title">${esc(item.title)}</h3>
            <div class="sh-tile-sub">${item.type === 'series' ? 'Series' : 'Movie'} · ${esc((item.genres || [])[0] || item.category)}</div>
          </div>
          <button type="button" class="sh-save-btn ${isSaved ? 'saved' : ''}" data-action="toggle-watchlist" data-id="${item.id}" aria-label="Save">
            ${isSaved ? '✓' : '+'}
          </button>
        </div>
      </article>
    `;
  }

  function renderBrowse(params = {}) {
    let items = [...TITLES];
    let heading = 'All Collections';

    if (params.type === 'movie') {
      items = items.filter(t => t.type === 'movie');
      heading = 'Movies';
    } else if (params.type === 'series') {
      items = items.filter(t => t.type === 'series');
      heading = 'Series & Shows';
    } else if (params.category) {
      items = items.filter(t => t.category === params.category);
      heading = params.category.toUpperCase();
    } else if (params.genre) {
      items = items.filter(t => t.genres.includes(params.genre));
      heading = `${params.genre}`;
    } else if (params.filter === 'trending') {
      items = items.filter(t => t.isTrending);
      heading = 'Trending Now';
    }

    const filters = [
      { label: 'All', action: 'browse-filter', val: 'all', active: !params.type && !params.category && params.filter !== 'trending' },
      { label: 'Trending', action: 'browse-filter', val: 'trending', active: params.filter === 'trending' },
      { label: 'Movies', action: 'browse-type', val: 'movie', active: params.type === 'movie' },
      { label: 'Series', action: 'browse-type', val: 'series', active: params.type === 'series' },
      { label: 'Hollywood', action: 'browse-cat', val: 'hollywood', active: params.category === 'hollywood' },
      { label: 'Bollywood', action: 'browse-cat', val: 'bollywood', active: params.category === 'bollywood' },
      { label: 'Anime', action: 'browse-cat', val: 'anime', active: params.category === 'anime' },
      { label: 'K-Drama', action: 'browse-cat', val: 'kdrama', active: params.category === 'kdrama' }
    ];

    return `
      <main class="sh-page">
        <div class="sh-page-head">
          <div>
            <div class="sh-chrome-label">HPSTREAM ARCHIVE</div>
            <h1>${esc(heading)}</h1>
          </div>
          <span class="sh-chrome-label">${items.length} TITLES</span>
        </div>

        <div class="sh-chip-row" style="margin-bottom:28px;">
          ${filters.map(f => `
            <button type="button" class="sh-chip ${f.active ? 'active' : ''}" data-action="${f.action}" data-val="${esc(f.val)}">${esc(f.label)}</button>
          `).join('')}
        </div>

        <div class="sh-shelf">
          ${items.map(movieTileHTML).join('')}
        </div>
      </main>
    `;
  }

  /* ============================================================
     DETAIL PAGE (.sh-pdp)
     ============================================================ */
  function renderDetail(id, seasonNum = 1) {
    const item = byId[id];
    if (!item) return renderBrowse();
    if (item.type === 'series' && (!item.seasons || item.seasons.length === 0)) {
      hydrateSeriesSeasons(item);
    }

    const isSaved = state.watchlist.has(item.id);
    const isSeries = item.type === 'series';
    const activeSeason = isSeries && item.seasons && item.seasons.length
      ? (item.seasons.find(s => s.season === Number(seasonNum)) || item.seasons[0])
      : null;

    const related = TITLES.filter(t => t.id !== item.id).slice(0, 4);

    return `
      <main class="sh-page">
        <section class="sh-pdp">
          <div class="sh-pdp-media">
            <div class="sh-pdp-poster">
              <img src="${esc(item.poster)}" alt="${esc(item.title)}">
            </div>
            <div class="sh-pdp-media-bar">
              <span class="sh-chrome-label">1 / 1</span>
              <button type="button" class="sh-chrome-label" data-action="open-trailer" data-id="${item.id}" style="color:var(--ink);">
                WATCH TRAILER ↗
              </button>
              <button type="button" class="sh-icon-btn" data-action="toggle-watchlist" data-id="${item.id}" aria-label="Save">
                ${ic.bookmark}
              </button>
            </div>
          </div>

          <div class="sh-pdp-info">
            <button type="button" class="sh-chrome-label" data-action="go-home" style="color:var(--ink);">← HOME</button>
            <h1>${esc(item.title)}</h1>
            <div class="sh-pdp-meta">
              <span>★ ${Number(item.rating || 8).toFixed(1)}</span>
              <span>·</span>
              <span>${item.year}</span>
              <span>·</span>
              <span>${esc(item.duration || (isSeries ? 'Series' : 'Movie'))}</span>
              <span>·</span>
              <span>${esc(item.age || 'U/A 13+')}</span>
            </div>

            <p class="sh-pdp-desc">${esc(item.description)}</p>

            <div style="margin-bottom:20px;">
              <div class="sh-chrome-label">GENRES &amp; AUDIO</div>
              <div class="sh-chip-row">
                ${(item.genres || []).map(g => `<button type="button" class="sh-chip" data-action="browse-genre" data-val="${esc(g)}">${esc(g)}</button>`).join('')}
                ${(item.languages || []).map(l => `<span class="sh-chip">${esc(l)}</span>`).join('')}
              </div>
            </div>

            <div style="margin-bottom:26px;">
              <div class="sh-chrome-label">CREDITS</div>
              <div style="margin-top:6px;font-size:0.95rem;">
                <strong>Director:</strong> ${esc(item.director || 'Cinema Studio')} &nbsp;·&nbsp;
                <strong>Cast:</strong> ${esc((item.cast || []).join(', '))}
              </div>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <button type="button" class="sh-btn-primary" data-action="go-watch" data-id="${item.id}">
                ${ic.play} <span>${isSeries ? 'WATCH S01 E01' : 'WATCH NOW'}</span>
              </button>
              <button type="button" class="sh-btn-outline" data-action="toggle-watchlist" data-id="${item.id}">
                <span>${isSaved ? 'SAVED IN LIST ✓' : '+ ADD TO LIST'}</span>
              </button>
            </div>

            ${activeSeason ? `
              <div class="sh-episodes-list">
                <div class="sh-episodes-head">
                  <span class="sh-chrome-label">SEASON ${activeSeason.season} · ${activeSeason.episodes.length} EPISODES</span>
                  ${item.seasons.length > 1 ? `
                    <div class="sh-season-pills">
                      ${item.seasons.map(s => `
                        <button type="button" class="sh-chip ${s.season === activeSeason.season ? 'active' : ''}" data-action="switch-season" data-id="${item.id}" data-season="${s.season}">S${s.season}</button>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>
                ${activeSeason.episodes.map(e => `
                  <button type="button" class="sh-ep-row" data-action="go-watch-ep" data-id="${item.id}" data-season="${activeSeason.season}" data-ep="${e.ep}">
                    <div>
                      <div class="sh-chrome-label">EPISODE ${String(e.ep).padStart(2, '0')} · ${esc(e.dur)}</div>
                      <div style="font-size:1rem;font-weight:500;margin-top:2px;">${esc(e.title)}</div>
                    </div>
                    <span class="sh-chrome-label">WATCH →</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </section>

        <section>
          <h2 style="font-family:var(--font-display);font-size:2rem;font-weight:400;margin:0 0 22px;letter-spacing:0.02em;">YOU MAY ALSO LIKE</h2>
          <div class="sh-shelf">
            ${related.map(movieTileHTML).join('')}
          </div>
        </section>
      </main>
    `;
  }

  /* ============================================================
     WATCH / PLAYER VIEW
     ============================================================ */
  function renderWatch(id, params = {}) {
    const item = byId[id];
    if (!item) return renderBrowse();
    const season = Number(params.season) || 1;
    const epNum = Number(params.ep) || 1;
    const server = EMBED_SERVERS[state.activeServer] || EMBED_SERVERS.vidsrc;
    const fallbackUrl = server.url(item, season, epNum);
    saveHistoryItem(item.id, item.type === 'series' ? `S${season} E${epNum}` : 'Movie');

    setTimeout(async () => {
      const iframe = document.getElementById('hp-player-iframe');
      if (!iframe) return;
      try {
        const supaUrl = await getStreamUrl(item, season, epNum);
        if (supaUrl && document.getElementById('hp-player-iframe')) {
          document.getElementById('hp-player-iframe').src = supaUrl;
          return;
        }
      } catch {}
      if (fallbackUrl && document.getElementById('hp-player-iframe')) {
        document.getElementById('hp-player-iframe').src = fallbackUrl;
      }
    }, 0);

    return `
      <main class="sh-page">
        <div class="sh-page-head" style="margin-bottom:16px;">
          <div>
            <button type="button" class="sh-chrome-label" data-action="open-detail" data-id="${item.id}" style="color:var(--ink);">← BACK TO DETAILS</button>
            <h1>${esc(item.title)} ${item.type === 'series' ? `· S${String(season).padStart(2, '0')} E${String(epNum).padStart(2, '0')}` : ''}</h1>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" class="sh-btn-primary" data-action="toggle-fullscreen">FULLSCREEN</button>
            <button type="button" class="sh-btn-outline" data-action="toggle-watchlist" data-id="${item.id}">
              ${state.watchlist.has(item.id) ? 'SAVED ✓' : '+ SAVE'}
            </button>
          </div>
        </div>

        <div class="player-frame-box" id="hp-player-box">
          <iframe
            id="hp-player-iframe"
            src="${esc(fallbackUrl || '')}"
            allowfullscreen="true"
            webkitallowfullscreen="true"
            mozallowfullscreen="true"
            allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
            referrerpolicy="origin"
            title="${esc(item.title)} Player"
          ></iframe>
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px;">
          <span class="sh-chrome-label">STREAM SERVERS:</span>
          ${Object.entries(EMBED_SERVERS).map(([key, srv]) => `
            <button type="button" class="sh-chip ${state.activeServer === key ? 'active' : ''}" data-action="switch-server" data-server="${key}">
              ${esc(srv.name)}
            </button>
          `).join('')}
        </div>
      </main>
    `;
  }

  /* ============================================================
     WATCHLIST & SETTINGS VIEWS
     ============================================================ */
  function renderWatchlist() {
    const items = [...state.watchlist].map(id => byId[id]).filter(Boolean);
    return `
      <main class="sh-page">
        <div class="sh-page-head">
          <div>
            <div class="sh-chrome-label">SAVED ARCHIVE</div>
            <h1>My Saved List</h1>
          </div>
          <span class="sh-chrome-label">${items.length} TITLES</span>
        </div>
        ${items.length ? `<div class="sh-shelf">${items.map(movieTileHTML).join('')}</div>` : `
          <div style="padding:48px 0;border-top:1px solid var(--line);color:var(--dim);">
            Your saved list is empty. Click <strong>+</strong> on any movie tile to save it.
          </div>
        `}
      </main>
    `;
  }

  function renderProfile() {
    const history = loadHistory().map(h => ({ ...h, item: byId[h.id] })).filter(h => h.item);
    return `
      <main class="sh-page">
        <div class="sh-page-head">
          <div>
            <div class="sh-chrome-label">PREFERENCES</div>
            <h1>Settings &amp; History</h1>
          </div>
        </div>
        <div style="border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:20px 0;margin-bottom:36px;display:flex;flex-wrap:wrap;gap:24px;justify-content:space-between;align-items:center;">
          <div>
            <div class="sh-chrome-label" style="margin-bottom:8px;">DEFAULT STREAM SERVER</div>
            <div class="sh-chip-row">
              ${Object.entries(EMBED_SERVERS).map(([key, srv]) => `
                <button type="button" class="sh-chip ${state.activeServer === key ? 'active' : ''}" data-action="switch-server" data-server="${key}">${esc(srv.name)}</button>
              `).join('')}
            </div>
          </div>
          <button type="button" class="sh-btn-outline" data-action="clear-history">CLEAR WATCH HISTORY</button>
        </div>
        ${history.length ? `
          <h2 style="font-family:var(--font-display);font-size:1.8rem;font-weight:400;margin:0 0 20px;">RECENTLY WATCHED</h2>
          <div class="sh-shelf">${history.map(h => movieTileHTML(h.item)).join('')}</div>
        ` : ''}
      </main>
    `;
  }

  /* ============================================================
     FOOTER
     ============================================================ */
  function footerHTML() {
    if ((state.view === 'home' || state.view === 'collection') && state.homeMode === 'gallery') return '';
    return `
      <footer class="sh-foot">
        <div>© HPstream · 2026</div>
        <div class="sh-foot-social">
          <span class="sh-chrome-label">4K · HD INDEX</span>
        </div>
        <div class="sh-foot-policies">
          Policies:
          <button type="button" data-action="open-policy" data-val="privacy">Privacy</button>,
          <button type="button" data-action="open-policy" data-val="contact">Contact</button>,
          <button type="button" data-action="open-policy" data-val="dmca">DMCA</button> and
          <button type="button" data-action="open-policy" data-val="disclaimer">Disclaimer</button>
        </div>
      </footer>
    `;
  }

  /* ============================================================
     MODALS & SCROLL REVEAL
     ============================================================ */
  function closeModals() {
    const mr = document.getElementById('modal-root');
    const tr = document.getElementById('trailer-modal-root');
    if (mr) mr.innerHTML = '';
    if (tr) tr.innerHTML = '';
  }

  function openTrailerModal(id) {
    const item = byId[id];
    const tr = document.getElementById('trailer-modal-root');
    if (!item || !item.youtubeTrailer || !tr) return;
    tr.innerHTML = `
      <div class="sh-modal-backdrop" data-action="close-modal">
        <div class="sh-modal-box" style="max-width:860px;padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="sh-chrome-label">${esc(item.title)} — TRAILER</span>
            <button type="button" class="sh-icon-btn" data-action="close-modal" aria-label="Close">${ic.close}</button>
          </div>
          <div class="player-frame-box">
            <iframe src="${esc(item.youtubeTrailer)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Trailer"></iframe>
          </div>
        </div>
      </div>
    `;
  }

  function openPolicyModal(kind) {
    const mr = document.getElementById('modal-root');
    if (!mr) return;
    const copy = {
      privacy: { title: 'Privacy Policy', body: 'HPstream respects your privacy. Saved titles and watch history are stored locally in your browser.' },
      contact: { title: 'Contact & Requests', body: 'Need to request a movie or report a broken link? Reach out at support@hpmcpe.in.' },
      dmca: { title: 'DMCA Notice', body: 'HPstream does not host media files on its own servers. All streams are indexed from publicly available third-party providers.' },
      disclaimer: { title: 'Disclaimer', body: 'All trademarks, posters, and titles belong to their respective owners.' }
    }[kind] || { title: 'Info', body: '' };

    mr.innerHTML = `
      <div class="sh-modal-backdrop" data-action="close-modal">
        <div class="sh-modal-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h3 style="margin:0;font-family:var(--font-display);font-size:1.8rem;font-weight:400;">${esc(copy.title)}</h3>
            <button type="button" class="sh-icon-btn" data-action="close-modal" aria-label="Close">${ic.close}</button>
          </div>
          <p style="margin:0;font-size:0.98rem;line-height:1.65;color:var(--dim);">${esc(copy.body)}</p>
        </div>
      </div>
    `;
  }

  function setupListReveal() {
    const els = document.querySelectorAll('[data-reveal]:not(.shown)');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('shown'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('shown');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
  }

  let cleanupGalleryInteractions = null;

  function setupGalleryInteractions() {
    if (cleanupGalleryInteractions) {
      cleanupGalleryInteractions();
      cleanupGalleryInteractions = null;
    }

    const scene = document.getElementById('sh-gallery-scene');
    if (!scene) return;
    positionRotunda();

    let dragging = false;
    let activePointerId = null;
    let startX = 0;
    let lastX = 0;
    let moved = false;

    const threshold = window.innerWidth <= 760 ? 28 : 36;

    const onPointerDown = (e) => {
      if (e.target.closest('button, a, input, form')) return;
      dragging = true;
      activePointerId = e.pointerId;
      moved = false;
      startX = e.clientX;
      lastX = e.clientX;
      try { scene.setPointerCapture(e.pointerId); } catch {}
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      const dx = e.clientX - lastX;
      if (Math.abs(e.clientX - startX) > 6) moved = true;
      if (Math.abs(dx) >= threshold) {
        const steps = Math.trunc(Math.abs(dx) / threshold);
        const dir = dx < 0 ? 1 : -1;
        if (state.view === 'collection') state.collectionIdx += dir * steps;
        else state.galleryIdx += dir * steps;
        lastX = e.clientX;
        positionRotunda();
      }
    };

    const onPointerEnd = (e) => {
      if (activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
      dragging = false;
      activePointerId = null;
      setTimeout(() => { moved = false; }, 60);
    };

    const onClickCapture = (e) => {
      if (moved) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    let wheelLock = 0;
    const onWheel = (e) => {
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLock < 140) return;
      wheelLock = now;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta > 0) {
        if (state.view === 'collection') state.collectionIdx += 1;
        else state.galleryIdx += 1;
      } else if (delta < 0) {
        if (state.view === 'collection') state.collectionIdx -= 1;
        else state.galleryIdx -= 1;
      }
      positionRotunda();
    };

    scene.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerEnd, { passive: true });
    window.addEventListener('pointercancel', onPointerEnd, { passive: true });
    scene.addEventListener('click', onClickCapture, true);
    scene.addEventListener('wheel', onWheel, { passive: false });

    cleanupGalleryInteractions = () => {
      scene.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerEnd);
      window.removeEventListener('pointercancel', onPointerEnd);
      scene.removeEventListener('click', onClickCapture, true);
      scene.removeEventListener('wheel', onWheel);
    };
  }

  /* ============================================================
     RENDER & NAVIGATION
     ============================================================ */
  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    let body = '';
    switch (state.view) {
      case 'home':
        body = state.homeMode === 'list' ? listModeHTML() : galleryModeHTML();
        break;
      case 'collection':
        body = renderCollection(state.collectionSlug);
        break;
      case 'browse':
        body = renderBrowse(state.params);
        break;
      case 'detail':
        body = renderDetail(state.params.id, state.params.season);
        break;
      case 'watch':
        body = renderWatch(state.params.id, state.params);
        break;
      case 'watchlist':
        body = renderWatchlist();
        break;
      case 'profile':
        body = renderProfile();
        break;
      default:
        body = galleryModeHTML();
    }

    app.innerHTML = `${headerHTML()}${body}${footerHTML()}`;

    const mobilePanel = document.querySelector('#mobile-nav .panel');
    if (mobilePanel) mobilePanel.innerHTML = mobileNavHTML();

    const mobileInput = document.getElementById('sh-mobile-search-input');
    const mobileResults = document.getElementById('sh-mobile-search-results');
    if (mobileInput && mobileResults && !mobileInput.dataset.bound) {
      mobileInput.dataset.bound = '1';
      let mTimer = null;
      const paintMobileHits = (list) => {
        mobileResults.innerHTML = list.slice(0, 6).map(h => `
          <button type="button" class="sh-search-hit" data-action="open-detail" data-id="${h.id}">
            <img src="${esc(h.poster)}" alt="">
            <div style="min-width:0;flex:1;">
              <div style="font-size:0.86rem;font-weight:500;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(h.title)}</div>
              <div class="sh-chrome-label" style="font-size:9px;">${h.year} · ★ ${Number(h.rating || 8).toFixed(1)}</div>
            </div>
          </button>
        `).join('');
      };
      mobileInput.addEventListener('input', (e) => {
        const q = (e.target.value || '').trim();
        state.searchQuery = e.target.value;
        if (!q) { mobileResults.innerHTML = ''; return; }
        const local = TITLES.filter(t => t.title.toLowerCase().includes(q.toLowerCase()));
        paintMobileHits(local);
        clearTimeout(mTimer);
        if (q.length >= 2) {
          mTimer = setTimeout(async () => {
            const hits = await searchTMDB(q);
            hits.forEach(r => { if (!byId[r.id]) { TITLES.push(r); byId[r.id] = r; } });
            const merged = new Map();
            [...local, ...hits].forEach(x => merged.set(x.id, x));
            paintMobileHits(Array.from(merged.values()));
          }, 300);
        }
      });
    }

    bindSearchInput();
    setupListReveal();
    setupCursorTooltip();
    if (state.view === 'home' && state.homeMode === 'gallery') {
      initShutabug3DCorridor();
    } else {
      disposeCorridor3D();
      setupGalleryInteractions();
    }

    const nlForm = document.getElementById('sh-newsletter-form');
    if (nlForm && !nlForm.dataset.bound) {
      nlForm.dataset.bound = '1';
      nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('sh-newsletter-email')?.value.trim();
        if (!email) return;
        state.newsletterDismissed = true;
        showToast('Subscribed to Weekly Releases!');
        render();
      });
    }
  }

  function runWithTransition(fn) {
    if (document.startViewTransition && !getReducedMotion()) {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  }

  function navigate(view, params = {}) {
    runWithTransition(() => {
      state.view = view;
      state.params = params;
      state.searchOpen = false;
      state.helpOpen = false;
      closeModals();
      document.getElementById('mobile-nav')?.classList.remove('open');
      window.scrollTo({ top: 0, behavior: 'auto' });
      render();
    });
  }

  let searchDebounce = null;
  function bindSearchInput() {
    const input = document.getElementById('sh-search-input');
    if (!input) return;

    input.addEventListener('focus', () => {
      if (!state.searchOpen) {
        state.searchOpen = true;
        render();
        const el = document.getElementById('sh-search-input');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      }
    });

    input.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      const box = document.getElementById('sh-search-dropdown');
      if (box) {
        const tmp = document.createElement('div');
        tmp.innerHTML = searchDropdownHTML();
        box.replaceWith(tmp.firstElementChild);
      }

      clearTimeout(searchDebounce);
      const q = state.searchQuery.trim();
      if (q.length >= 2) {
        searchDebounce = setTimeout(async () => {
          const hits = await searchTMDB(q);
          if (hits.length) {
            hits.forEach(r => {
              if (!byId[r.id]) {
                TITLES.push(r);
                byId[r.id] = r;
              }
            });
            state.searchResults = hits;
            const currentBox = document.getElementById('sh-search-dropdown');
            if (currentBox) {
              const tmp = document.createElement('div');
              tmp.innerHTML = searchDropdownHTML();
              currentBox.replaceWith(tmp.firstElementChild);
            }
          }
        }, 300);
      } else {
        state.searchResults = [];
      }
    });
  }

  /* ============================================================
     GLOBAL EVENTS
     ============================================================ */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) {
      if ((state.searchOpen && !e.target.closest('.sh-search-wrap')) || (state.helpOpen && !e.target.closest('.sh-help-panel'))) {
        state.searchOpen = false;
        state.helpOpen = false;
        render();
      }
      return;
    }

    const action = el.dataset.action;
    const id = el.dataset.id;
    const val = el.dataset.val;

    if (action === 'toggle-watchlist') {
      e.stopPropagation();
      if (!id) return;
      if (state.watchlist.has(id)) {
        state.watchlist.delete(id);
        showToast('Removed from Saved List');
      } else {
        state.watchlist.add(id);
        showToast('Saved to List');
      }
      saveWatchlist();
      render();
      return;
    }

    switch (action) {
      case 'go-home':
        e.preventDefault();
        navigate('home');
        break;
      case 'enter-collection':
        state.collectionSlug = el.dataset.slug || 'trending';
        state.collectionIdx = 0;
        navigate('collection', { slug: state.collectionSlug });
        break;
      case 'set-home-mode':
        runWithTransition(() => {
          state.homeMode = el.dataset.mode === 'list' ? 'list' : 'gallery';
          render();
        });
        break;
      case 'gallery-prev':
        if (state.view === 'collection') {
          state.collectionIdx -= 1;
          positionRotunda();
        } else {
          stepCorridor(-1);
        }
        break;
      case 'gallery-next':
        if (state.view === 'collection') {
          state.collectionIdx += 1;
          positionRotunda();
        } else {
          stepCorridor(1);
        }
        break;
      case 'open-detail':
        navigate('detail', { id });
        break;
      case 'go-watch':
        navigate('watch', { id, season: 1, ep: 1 });
        break;
      case 'go-watch-ep':
        navigate('watch', { id, season: Number(el.dataset.season) || 1, ep: Number(el.dataset.ep) || 1 });
        break;
      case 'toggle-fullscreen': {
        const box = document.getElementById('hp-player-box');
        if (!box) break;
        if (document.fullscreenElement || document.webkitFullscreenElement) {
          (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
        } else {
          (box.requestFullscreen || box.webkitRequestFullscreen)?.call(box);
        }
        break;
      }
      case 'switch-season':
        navigate('detail', { id, season: Number(el.dataset.season) || 1 });
        break;
      case 'switch-server':
        state.activeServer = el.dataset.server;
        render();
        showToast(`Switched to ${EMBED_SERVERS[state.activeServer]?.name || state.activeServer}`);
        break;
      case 'browse-type':
        navigate('browse', { type: val });
        break;
      case 'browse-cat':
        navigate('browse', { category: val });
        break;
      case 'browse-genre':
        navigate('browse', { genre: val });
        break;
      case 'browse-filter':
        navigate('browse', { filter: val });
        break;
      case 'go-watchlist':
        navigate('watchlist');
        break;
      case 'go-profile':
        navigate('profile');
        break;
      case 'toggle-theme':
        applyTheme(state.theme === 'dark' ? 'light' : 'dark');
        render();
        break;
      case 'toggle-help':
        state.helpOpen = !state.helpOpen;
        state.searchOpen = false;
        render();
        break;
      case 'open-trailer':
        openTrailerModal(id);
        break;
      case 'open-policy':
        state.helpOpen = false;
        openPolicyModal(val);
        break;
      case 'close-modal':
        if (el.classList.contains('sh-modal-backdrop') && e.target !== el) return;
        closeModals();
        break;
      case 'open-mobile-nav':
        document.getElementById('mobile-nav')?.classList.add('open');
        break;
      case 'close-mobile-nav':
        document.getElementById('mobile-nav')?.classList.remove('open');
        break;
      case 'close-newsletter':
        state.newsletterDismissed = true;
        render();
        break;
      case 'clear-history':
        localStorage.removeItem('hpstream_history');
        showToast('Watch history cleared');
        render();
        break;
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      state.searchOpen = true;
      render();
      document.getElementById('sh-search-input')?.focus();
    } else if (e.key === 'Escape') {
      closeModals();
      if (state.searchOpen || state.helpOpen) {
        state.searchOpen = false;
        state.helpOpen = false;
        render();
      }
      document.getElementById('mobile-nav')?.classList.remove('open');
    } else if (state.view === 'home' && state.homeMode === 'gallery' && !state.searchOpen) {
      if (e.key === 'ArrowRight') stepCorridor(1);
      else if (e.key === 'ArrowLeft') stepCorridor(-1);
    }
  });

  window.addEventListener('resize', () => {
    if (state.view === 'home' && state.homeMode === 'gallery') positionRotunda();
  }, { passive: true });

  /* ============================================================
     BOOT
     ============================================================ */
  render();
  loadHPStreamTMDB();
})();

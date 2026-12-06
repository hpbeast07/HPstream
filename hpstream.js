/* ============================================================
   HPstream — Cinema Streaming Web Application
   ============================================================ */

(() => {
  'use strict';

  /* ============================================================
     SVG ICONS
     ============================================================ */
  const ic = {
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    bookmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="21" y2="21"/><line x1="4" x2="20" y1="14" y2="14"/><line x1="4" x2="20" y1="7" y2="7"/><circle cx="9" cy="14" r="2" fill="#080a0d"/><circle cx="15" cy="7" r="2" fill="#080a0d"/><circle cx="12" cy="21" r="2" fill="#080a0d"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    chevD: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    chevL: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    chevR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5L7 4.5z"/></svg>`,
    playOutline: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>`
  };

  /* ============================================================
     NAVIGATION & NETWORKS CONFIGURATION
     ============================================================ */
  const NAV_MENUS = [
    { key: 'home', label: 'Home', action: 'go-home' },
    {
      key: 'genre',
      label: 'Genre',
      cols: 4,
      items: [
        'Action', 'Adventure', 'Animation', 'Comedy',
        'Crime', 'Documentary', 'Drama', 'Family',
        'Fantasy', 'Horror', 'Mystery', 'Romance',
        'Sci-Fi', 'Thriller', 'War'
      ].map(g => ({ label: g, action: 'browse-genre', val: g }))
    },
    {
      key: 'category',
      label: 'Category',
      cols: 1,
      items: [
        { label: 'Hollywood', action: 'browse-cat', val: 'hollywood' },
        { label: 'Bollywood', action: 'browse-cat', val: 'bollywood' },
        { label: 'Anime', action: 'browse-cat', val: 'anime' },
        { label: 'K-Drama', action: 'browse-cat', val: 'kdrama' },
        { label: 'Web Series', action: 'browse-cat', val: 'webseries' }
      ]
    },
    {
      key: 'ott',
      label: 'OTT',
      cols: 2,
      items: [
        'Amazon Prime', 'Jio Hotstar', 'Jio OTT', 'K-drama',
        'MX Player', 'Netflix', 'Sony Liv', 'Zee 5'
      ].map(n => ({ label: n, action: 'browse-network', val: n }))
    },
    {
      key: 'genz',
      label: 'Gen Z',
      cols: 2,
      items: [
        { label: 'Trending Now', action: 'browse-filter', val: 'trending' },
        { label: 'New Releases', action: 'browse-filter', val: 'new' },
        { label: '4K Ultra HD', action: 'browse-filter', val: '4k' },
        { label: 'Sci-Fi & Cyber', action: 'browse-genre', val: 'Sci-Fi' },
        { label: 'Anime Picks', action: 'browse-cat', val: 'anime' },
        { label: 'K-Drama Hits', action: 'browse-cat', val: 'kdrama' },
        { label: 'Crime & Mystery', action: 'browse-genre', val: 'Crime' },
        { label: 'Top Rated', action: 'browse-filter', val: 'top' },
        { label: 'All Movies', action: 'browse-type', val: 'movie' }
      ]
    },
    {
      key: 'collection',
      label: 'Collection',
      cols: 3,
      items: [
        { label: 'Featured Picks', action: 'browse-filter', val: 'featured' },
        { label: 'Top Rated Movies', action: 'browse-type', val: 'movie' },
        { label: 'Top Rated Series', action: 'browse-type', val: 'series' },
        { label: '2026 Releases', action: 'browse-year', val: '2026' },
        { label: '2025 Releases', action: 'browse-year', val: '2025' },
        { label: 'Dual Audio', action: 'browse-filter', val: 'all' },
        { label: 'Action Blockbusters', action: 'browse-genre', val: 'Action' },
        { label: 'Thriller Nights', action: 'browse-genre', val: 'Thriller' },
        { label: 'Romance Specials', action: 'browse-genre', val: 'Romance' }
      ]
    },
    {
      key: 'sos',
      label: 'SOS',
      cols: 1,
      items: [
        { label: 'Request Title', action: 'open-policy', val: 'contact' },
        { label: 'Report Issue', action: 'open-policy', val: 'contact' },
        { label: 'DMCA', action: 'open-policy', val: 'dmca' },
        { label: 'Disclaimer', action: 'open-policy', val: 'disclaimer' }
      ]
    }
  ];

  const NETWORKS = [
    { name: 'Amazon Prime', badge: '<span style="color:#00a8e1;font-weight:800;font-size:13px;letter-spacing:-0.3px;">prime video</span>' },
    { name: 'Jio Hotstar', badge: '<span style="background:#fff;color:#0b1220;padding:3px 9px;border-radius:4px;font-size:11px;font-weight:800;">JioHotstar</span>' },
    { name: 'Jio OTT', badge: '<span style="width:32px;height:32px;border-radius:50%;background:#0f3cc9;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;">Jio</span>' },
    { name: 'K-drama', badge: '<span style="color:#f472b6;font-size:13px;font-weight:700;">♡ K-drama</span>' },
    { name: 'MX Player', badge: '<span style="color:#ffffff;font-size:12px;font-weight:800;letter-spacing:0.3px;">▶ MXPLAYER</span>' },
    { name: 'Netflix', badge: '<span style="color:#e50914;font-size:16px;font-weight:900;letter-spacing:1px;">NETFLIX</span>' },
    { name: 'Sony Liv', badge: '<span style="background:linear-gradient(135deg,#f59e0b,#ec4899,#6366f1);color:#fff;padding:3px 8px;border-radius:5px;font-size:11px;font-weight:800;">SONY liv</span>' },
    { name: 'Zee 5', badge: '<span style="color:#ffffff;font-size:18px;font-weight:800;letter-spacing:-0.5px;">Z<span style="color:#a855f7;">5</span></span>' }
  ];

  function ep(n, title, dur, desc, still) {
    return { ep: n, title, dur, desc, still: still || '' };
  }

  /* ============================================================
     CURATED CATALOG DATASET
     ============================================================ */
  const INITIAL_TITLES = [
    {
      id: 'midnight-horizon',
      title: 'Midnight Horizon',
      tmdbId: '603',
      type: 'movie',
      category: 'hollywood',
      network: 'Netflix',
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
      description: 'A disgraced detective has one night to stop a citywide blackout scheme before it swallows everything he has left to protect. As the power grid goes pitch black block by block, old debts and syndicate enforcers surface across neon-lit skyscrapers.',
      poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/vKQi3bBA1y8?autoplay=1',
      isTrending: true,
      isNew: true
    },
    {
      id: 'rangrezz',
      title: 'Rangrezz: Symphony of Fire',
      tmdbId: '557',
      type: 'movie',
      category: 'bollywood',
      network: 'Amazon Prime',
      tagline: 'Every colour tells a story of rebellion and love.',
      rating: 8.6,
      year: 2026,
      duration: '2h 32m',
      age: 'U/A 13+',
      languages: ['Hindi', 'English', 'Tamil'],
      genres: ['Drama', 'Romance', 'Action'],
      quality: ['4K', '1080p'],
      cast: ['Aarav Malhotra', 'Simran Kapoor', 'Devika Rao', 'Pankaj Tripathi'],
      director: 'Kabir Suri',
      description: 'A master textile artisan in the blue lanes of old Jodhpur discovers an underground heritage smuggling ring backed by powerful royal oligarchs, igniting a fiery revolution to save the city\'s ancestral soul.',
      poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/L_LUpnjgPso?autoplay=1',
      isTrending: true,
      isNew: true
    },
    {
      id: 'kage-no-kishi',
      title: 'Kage no Kishi: Shadow Knight',
      tmdbId: '94605',
      type: 'series',
      category: 'anime',
      network: 'Netflix',
      tagline: 'The Shadow Knight remembers every lost timeline.',
      rating: 9.1,
      year: 2026,
      age: 'U/A 16+',
      languages: ['Japanese', 'English', 'Hindi'],
      genres: ['Animation', 'Action', 'Fantasy', 'Sci-Fi'],
      quality: ['4K', '1080p'],
      cast: ['Ren Katsuragi', 'Miu Fujita', 'Kenjiro Tsuda'],
      director: 'Studio Kurogane',
      description: 'A cursed swordsman bound to relive every fatal battle finds a temporal blade that retains memory across loops. In the neon-cyber feudal capital of Neo-Edo, he challenges immortal deities to preserve his fallen clan.',
      poster: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/1roy4o4tqQM?autoplay=1',
      isTrending: true,
      isNew: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'The First Loop: Blood & Petals', '24m', 'Kirei wakes on the rain-soaked battlefield for the forty-seventh time with a shattered blade.', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=800&auto=format&fit=crop&q=80'),
            ep(2, 'The Ashen Prince', '23m', 'A shadow merchant reveals the secret bloodline behind the Emperor\'s mechanical army.', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80'),
            ep(3, 'Blade of the Forgotten Gods', '25m', 'Kirei infiltrates the Grand Clocktower to recover the catalyst before midnight.', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80')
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
      network: 'K-drama',
      tagline: 'Some melodies echo through decades of snow.',
      rating: 8.9,
      year: 2026,
      age: 'U/A 13+',
      languages: ['Korean', 'English', 'Hindi'],
      genres: ['Drama', 'Romance'],
      quality: ['4K', '1080p'],
      cast: ['Ji-ho Baek', 'Soo-ah Lim', 'Tae-yang Moon', 'Han So-hee'],
      director: 'Han Seo-yeon',
      description: 'A world-renowned concert pianist returns to her snowbound alpine hometown after a decade of absence, discovering that her high school love now operates the mountain\'s oldest sanctuary inn.',
      poster: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/kJQP7kiw5Fk?autoplay=1',
      isTrending: true,
      isNew: false,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'First Snowfall in Pyeongchang', '62m', 'Soo-ah checks into Room 4 without recognizing the innkeeper who once wrote her first concerto.', 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&auto=format&fit=crop&q=80'),
            ep(2, 'The Silent Piano in the Attic', '58m', 'An unfinished music sheet reveals secrets kept hidden during ten years of separation.', 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=800&auto=format&fit=crop&q=80')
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
      network: 'Amazon Prime',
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
      description: 'In a futuristic metropolis where human lifespan is traded as digital currency, an elite underground runner intercepts a drive containing unlimited time credits.',
      poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/yoPeAms42t4?autoplay=1',
      isTrending: true,
      isNew: true
    },
    {
      id: 'steel-requiem',
      title: 'Steel Requiem',
      tmdbId: '245891',
      type: 'movie',
      category: 'hollywood',
      network: 'Jio Hotstar',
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
      description: 'A retired special operative is summoned back to the underworld when his former brotherhood orchestrates an international corporate takeover.',
      poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/tgbNymZ7vqY?autoplay=1',
      isTrending: false,
      isNew: true
    },
    {
      id: 'seoul-undercover',
      title: 'Seoul Undercover',
      tmdbId: '119051',
      type: 'series',
      category: 'kdrama',
      network: 'K-drama',
      tagline: 'Trust no badge. The syndicate is everywhere.',
      rating: 8.7,
      year: 2025,
      age: 'U/A 16+',
      languages: ['Korean', 'English'],
      genres: ['Crime', 'Thriller', 'Mystery', 'Action'],
      quality: ['4K', '1080p'],
      cast: ['Tae-yang Moon', 'Eun-ji Park', 'Ji-ho Baek'],
      director: 'Choi Min-jae',
      description: 'An undercover intelligence agent infiltrates an elite maritime syndicate just as internal affairs opens a treason investigation into her covert team.',
      poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/L_LUpnjgPso?autoplay=1',
      isTrending: true,
      isNew: false,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'Infiltration Point', '55m', 'Eun-ji establishes her undercover identity inside the Port District hierarchy.', 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&auto=format&fit=crop&q=80'),
            ep(2, 'The Double Ledger', '57m', 'A cryptographic key proves corruption within the Police Commissioner\'s inner circle.', 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=800&auto=format&fit=crop&q=80')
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
      network: 'Sony Liv',
      tagline: 'Every system has a zero-day exploit.',
      rating: 8.3,
      year: 2026,
      age: 'U/A 16+',
      languages: ['English', 'Hindi'],
      genres: ['Thriller', 'Crime', 'Sci-Fi'],
      quality: ['4K', '1080p'],
      cast: ['Priya Anand', 'Wren Achebe', 'Faisal Rhone'],
      director: 'Dana Okafor',
      description: 'A rogue security architect discovers an artificial intelligence backdoor implanted deep into global banking infrastructure.',
      poster: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/1roy4o4tqQM?autoplay=1',
      isTrending: true,
      isNew: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'Zero Day Protocol', '38m', 'Priya uncovers code that executes commands outside the central cloud.', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80'),
            ep(2, 'The Air Gap Defense', '36m', 'The team isolates a quantum server in an abandoned bunker.', 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80')
          ]
        }
      ]
    },
    {
      id: 'dexter-resurrection',
      title: 'Dexter: Resurrection',
      tmdbId: '1405',
      type: 'series',
      category: 'hollywood',
      network: 'Jio Hotstar',
      tagline: 'The Dark Passenger returns to New York.',
      rating: 8.5,
      year: 2025,
      age: 'A 18+',
      languages: ['English', 'Hindi'],
      genres: ['Crime', 'Drama', 'Mystery'],
      quality: ['1080p', '4K'],
      cast: ['Michael C. Hall', 'David Zayas', 'Jack Alcott'],
      director: 'Marcos Siega',
      description: 'Set weeks after New Blood, Dexter Morgan chases a missing Harrison to New York City, where Captain Angel Batista is hot on their trail from way down south.',
      poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/vKQi3bBA1y8?autoplay=1',
      isTrending: true,
      isNew: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'A Beating Heart', '52m', 'Dexter awakens in an unfamiliar clinic and heads south toward Manhattan.', 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&auto=format&fit=crop&q=80'),
            ep(2, 'Shadows of Iron Lake', '49m', 'Batista arrives in New York with a warrant that changes everything.', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop&q=80')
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
      network: 'Jio OTT',
      tagline: 'One vault. Five misfits. Zero regrets.',
      rating: 9.2,
      year: 2026,
      duration: '2h 14m',
      age: 'U/A 13+',
      languages: ['Hindi', 'Punjabi'],
      genres: ['Comedy', 'Crime', 'Action'],
      quality: ['4K', '1080p'],
      cast: ['Diljit Dosanjh', 'Ammy Virk', 'Sonam Bajwa'],
      director: 'Anurag Singh',
      description: 'Five small-town dreamers plot the boldest bullion heist in Chandigarh history, only to discover the vault belongs to a rival syndicate.',
      poster: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/yoPeAms42t4?autoplay=1',
      isTrending: true,
      isNew: true
    },
    {
      id: 'mayasabha',
      title: 'Mayasabha: Hall of Illusion',
      tmdbId: '155',
      type: 'movie',
      category: 'bollywood',
      network: 'Zee 5',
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
      backdrop: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/tgbNymZ7vqY?autoplay=1',
      isTrending: false,
      isNew: true
    },
    {
      id: 'operation-safed-sagar',
      title: 'Operation Safed Sagar',
      tmdbId: '87108',
      type: 'series',
      category: 'webseries',
      network: 'MX Player',
      tagline: 'High altitude. Higher stakes.',
      rating: 8.8,
      year: 2026,
      age: 'U/A 16+',
      languages: ['Hindi', 'English'],
      genres: ['Action', 'War', 'Drama'],
      quality: ['4K', '1080p'],
      cast: ['Siddharth Malhotra', 'Jimmy Sheirgill', 'Nimrat Kaur'],
      director: 'Neeraj Pandey',
      description: 'Inspired by real-life high-altitude air operations, squadron pilots navigate impossible weather and radar locks to defend the northern ridge.',
      poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/L_LUpnjgPso?autoplay=1',
      isTrending: true,
      isNew: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'Thin Air', '46m', 'Squadron 17 receives emergency scramble orders at 18,000 feet.', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80'),
            ep(2, 'Night Sortie', '48m', 'Laser-guided strikes illuminate the glacial valley.', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&auto=format&fit=crop&q=80')
          ]
        }
      ]
    },
    {
      id: 'dutton-ranch',
      title: 'Dutton Ranch',
      tmdbId: '73586',
      type: 'series',
      category: 'hollywood',
      network: 'Amazon Prime',
      tagline: 'Land is the only legacy worth fighting for.',
      rating: 9.0,
      year: 2026,
      age: 'U/A 16+',
      languages: ['English'],
      genres: ['Drama', 'Action'],
      quality: ['4K', '1080p'],
      cast: ['Kelly Reilly', 'Cole Hauser', 'Luke Grimes'],
      director: 'Taylor Sheridan',
      description: 'As corporate developers close in on the Montana border, the next generation of ranchers fights to hold onto sixty thousand acres of untamed valley.',
      poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/vKQi3bBA1y8?autoplay=1',
      isTrending: false,
      isNew: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'Borderline', '54m', 'A land dispute erupts at the north creek.', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80')
          ]
        }
      ]
    },
    {
      id: 'perfect-crown',
      title: 'Perfect Crown',
      tmdbId: '100088',
      type: 'series',
      category: 'kdrama',
      network: 'Netflix',
      tagline: 'Power wears a heavy jewel.',
      rating: 8.9,
      year: 2026,
      age: 'U/A 13+',
      languages: ['Korean', 'English', 'Hindi'],
      genres: ['Drama', 'Romance'],
      quality: ['4K', '1080p'],
      cast: ['IU', 'Byeon Woo-seok', 'Noh Sang-hyun'],
      director: 'Park Joon-hwa',
      description: 'In a modern constitutional monarchy, a chaebol heiress and a reluctant prince enter a strategic marriage that turns into a battle for the throne.',
      poster: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&auto=format&fit=crop&q=85',
      backdrop: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/kJQP7kiw5Fk?autoplay=1',
      isTrending: true,
      isNew: true,
      seasons: [
        {
          season: 1,
          episodes: [
            ep(1, 'The Royal Contract', '64m', 'A midnight press conference shocks the capital.', 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80')
          ]
        }
      ]
    },
    {
      id: 'aurora-protocol',
      title: 'Aurora Protocol',
      tmdbId: '299534',
      type: 'movie',
      category: 'hollywood',
      network: 'Netflix',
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
      backdrop: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/yoPeAms42t4?autoplay=1',
      isTrending: false,
      isNew: false
    },
    {
      id: 'neon-samurai',
      title: 'Neon Samurai: Zero',
      tmdbId: '37854',
      type: 'movie',
      category: 'anime',
      network: 'Jio Hotstar',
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
      backdrop: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop&q=85',
      youtubeTrailer: 'https://www.youtube.com/embed/1roy4o4tqQM?autoplay=1',
      isTrending: false,
      isNew: true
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
      isNew: true,
      poster: tmdbImage(item.poster_path, 'w780') || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=85',
      backdrop: tmdbImage(item.backdrop_path, 'w1280') || tmdbImage(item.poster_path, 'w780') || 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=85',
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
      if (Array.isArray(data.seasons)) {
        item.seasons = data.seasons
          .filter(s => s.season_number > 0)
          .map(s => ({
            season: s.season_number,
            name: s.name,
            episodes: Array.from({ length: Math.min(s.episode_count || 6, 12) }, (_, idx) =>
              ep(idx + 1, `Episode ${idx + 1}`, '45m', s.overview || 'Stream this episode on HPstream.')
            )
          }));
        if (state.view === 'detail' && state.params.id === item.id) render();
      }
    } catch {}
  }

  async function loadHPStreamTMDB() {
    try {
      const [trendingData, popularData] = await Promise.allSettled([
        tmdbRequest('trending', { page: '1' }),
        tmdbRequest('popular', { page: '1' })
      ]);

      const freshItems = [];
      if (trendingData.status === 'fulfilled' && trendingData.value && Array.isArray(trendingData.value.results)) {
        freshItems.push(...trendingData.value.results.map(i => convertTMDBTitle(i)));
      }
      if (popularData.status === 'fulfilled' && popularData.value && Array.isArray(popularData.value.results)) {
        freshItems.push(...popularData.value.results.map(i => convertTMDBTitle(i, 'movie')));
      }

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
    try {
      const raw = localStorage.getItem('hpstream_watchlist');
      return new Set(raw ? JSON.parse(raw) : []);
    } catch { return new Set(); }
  }

  function saveWatchlist() {
    try {
      localStorage.setItem('hpstream_watchlist', JSON.stringify([...state.watchlist]));
    } catch {}
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem('hpstream_history');
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  function saveHistoryItem(id, label) {
    try {
      let list = loadHistory().filter(x => x.id !== id);
      list.unshift({ id, label, ts: Date.now() });
      list = list.slice(0, 20);
      localStorage.setItem('hpstream_history', JSON.stringify(list));
    } catch {}
  }

  const state = {
    view: 'home',
    params: {},
    heroIndex: 0,
    heroTimer: null,
    watchlist: loadWatchlist(),
    activeServer: 'vidsrc',
    openDropdown: null
  };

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
    setTimeout(() => { el.remove(); }, 2800);
  }

  /* ============================================================
     BRAND LOGO & HEADER
     ============================================================ */
  function brandLogoHTML() {
    return `<span class="logo" aria-label="HPSTREAM">HPSTREAM<span class="dot">.</span></span>`;
  }

  function headerHTML() {
    const navItems = NAV_MENUS.map(menu => {
      const isHomeActive = menu.key === 'home' && state.view === 'home';
      const isOpen = state.openDropdown === menu.key;
      if (!menu.items) {
        return `
          <li class="nav-item">
            <button type="button" class="nav-pill-btn ${isHomeActive ? 'active' : ''}" data-action="${menu.action}">
              ${esc(menu.label)}
            </button>
          </li>
        `;
      }
      return `
        <li class="nav-item ${isOpen ? 'open' : ''}">
          <button type="button" class="nav-pill-btn ${isOpen ? 'open' : ''}" data-action="toggle-nav-dropdown" data-key="${menu.key}">
            ${esc(menu.label)} ${ic.chevD}
          </button>
          <div class="nav-panel cols-${menu.cols || 2}">
            <div class="nav-panel-grid">
              ${menu.items.map(it => `
                <button type="button" class="nav-panel-link" data-action="${it.action}" data-val="${esc(it.val)}">
                  <span>${esc(it.label)}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </li>
      `;
    }).join('');

    const wlCount = state.watchlist.size;
    return `
      <div class="header-inner">
        <div class="header-left">
          <button type="button" class="icon-button menu-trigger" data-action="open-mobile-nav" aria-label="Open menu">
            ${ic.menu}
          </button>
          <a href="#home" data-action="go-home">${brandLogoHTML()}</a>
        </div>

        <nav class="desktop-navigation" aria-label="Primary">
          <ul>${navItems}</ul>
        </nav>

        <div class="header-actions">
          <button type="button" class="icon-button" data-action="open-search" aria-label="Search" title="Search (Ctrl+K)">
            ${ic.search}
          </button>
          <button type="button" class="icon-button ${state.view === 'watchlist' ? 'active' : ''}" data-action="go-watchlist" aria-label="My List" title="My List">
            ${ic.bookmark}
            ${wlCount > 0 ? `<span class="icon-badge">${wlCount}</span>` : ''}
          </button>
          <button type="button" class="icon-button ${state.view === 'profile' ? 'active' : ''}" data-action="go-profile" aria-label="Settings" title="Settings">
            ${ic.sliders}
          </button>
        </div>
      </div>
    `;
  }

  function mobileNavHTML() {
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
        <a href="#home" data-action="go-home">${brandLogoHTML()}</a>
        <button type="button" class="icon-button" data-action="close-mobile-nav" aria-label="Close menu">${ic.close}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <button type="button" class="nav-panel-link" data-action="go-home">Home</button>
        <button type="button" class="nav-panel-link" data-action="browse-type" data-val="movie">Movies</button>
        <button type="button" class="nav-panel-link" data-action="browse-type" data-val="series">TV Series</button>
        <button type="button" class="nav-panel-link" data-action="browse-cat" data-val="hollywood">Hollywood</button>
        <button type="button" class="nav-panel-link" data-action="browse-cat" data-val="bollywood">Bollywood</button>
        <button type="button" class="nav-panel-link" data-action="browse-cat" data-val="anime">Anime</button>
        <button type="button" class="nav-panel-link" data-action="browse-cat" data-val="kdrama">K-Drama</button>
        <button type="button" class="nav-panel-link" data-action="go-watchlist">My List (${state.watchlist.size})</button>
        <button type="button" class="nav-panel-link" data-action="go-profile">Settings</button>
      </div>
    `;
  }

  /* ============================================================
     HERO FEATURED SLIDER (10 SLIDES)
     ============================================================ */
  function getHeroPool() {
    return TITLES.slice(0, 10);
  }

  function heroSectionHTML() {
    const pool = getHeroPool();
    const activeIdx = state.heroIndex % pool.length;
    const totalStr = String(pool.length).padStart(2, '0');
    const curStr = String(activeIdx + 1).padStart(2, '0');

    const slidesHTML = pool.map((item, idx) => {
      const isSaved = state.watchlist.has(item.id);
      const isSeries = item.type === 'series';
      const ctaLabel = isSeries ? 'Explore episodes' : 'Watch now';
      const qLabel = (item.quality && item.quality[0]) || '1080p';
      return `
        <article class="hero-slide ${idx === activeIdx ? 'active' : ''}" data-slide="${idx}">
          <img
            class="hero-backdrop"
            src="${esc(item.backdrop || item.poster)}"
            alt="${esc(item.title)}"
            ${idx === activeIdx ? 'fetchpriority="high"' : 'loading="lazy"'}
          >
          <div class="cinema-shade"></div>
          <div class="hero-copy">
            <div class="hero-label">LATEST UPDATES</div>
            <h1 class="hero-title">${esc(item.title)}</h1>
            <div class="hero-meta">
              <span class="star">★ ${item.rating.toFixed(1)}</span>
              <span class="dot">·</span>
              <span>${item.year}</span>
              <span class="dot">·</span>
              <span>${isSeries ? 'Series' : 'Movie'}</span>
              <span class="dot">·</span>
              <span>${esc(qLabel)}</span>
            </div>
            <p class="hero-synopsis">${esc(item.description)}</p>
            <div class="hero-cta-group">
              <button type="button" class="button-light" data-action="${isSeries ? 'open-detail' : 'go-watch'}" data-id="${item.id}">
                ${ic.playOutline}
                <span>${ctaLabel}</span>
              </button>
              <button type="button" class="button-glass" data-action="open-detail" data-id="${item.id}">
                ${ic.info}
                <span>More info</span>
              </button>
              <button type="button" class="icon-button ${isSaved ? 'active' : ''}" data-action="toggle-watchlist" data-id="${item.id}" aria-label="Save to My List" title="Save to My List">
                ${isSaved ? ic.check : ic.plus}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    return `
      <section class="cinema-hero" aria-label="Featured">
        <div class="hero-slides">${slidesHTML}</div>
        <div class="hero-pagination">
          <div class="hero-counter">${curStr}<span>/ ${totalStr}</span></div>
          <div class="hero-dashes">
            ${pool.map((_, i) => `
              <button type="button" class="hero-dash ${i === activeIdx ? 'active' : ''}" data-action="hero-goto" data-idx="${i}" aria-label="Slide ${i + 1}"></button>
            `).join('')}
          </div>
          <div class="hero-arrows">
            <button type="button" class="icon-button" data-action="hero-prev" aria-label="Previous slide">${ic.chevL}</button>
            <button type="button" class="icon-button" data-action="hero-next" aria-label="Next slide">${ic.chevR}</button>
          </div>
        </div>
      </section>
    `;
  }

  /* ============================================================
     CARDS & RAILS
     ============================================================ */
  function posterCardHTML(item) {
    const isSaved = state.watchlist.has(item.id);
    const typeLabel = item.type === 'series' ? 'Series' : 'Movie';
    return `
      <div class="card-3d-wrap">
        <article class="poster-card card-3d">
          <div class="poster-art" data-action="open-detail" data-id="${item.id}">
            <img src="${esc(item.poster)}" alt="${esc(item.title)}" loading="lazy">
            <span class="poster-rating">★ ${item.rating.toFixed(1)}</span>
            ${item.quality && item.quality[0] ? `<span class="poster-quality">${esc(item.quality[0])}</span>` : ''}
            <div class="poster-play">
              <span class="poster-play-circle">${ic.play}</span>
            </div>
            <div class="card-glare"></div>
          </div>
          <div class="poster-caption">
            <h3 class="poster-title" data-action="open-detail" data-id="${item.id}" title="${esc(item.title)}">${esc(item.title)}</h3>
            <button type="button" class="save-mini-btn ${isSaved ? 'saved' : ''}" data-action="toggle-watchlist" data-id="${item.id}" aria-label="Save ${esc(item.title)}">
              ${isSaved ? '✓' : '+'}
            </button>
          </div>
          <div class="poster-meta">${item.year} · ${typeLabel}</div>
        </article>
      </div>
    `;
  }

  function railModuleHTML({ id, kicker, title, items, seeAllAction, seeAllVal }) {
    return `
      <section class="home-module-shell reveal">
        <div class="section-header-row">
          <div>
            ${kicker ? `<div class="section-kicker">${esc(kicker)}</div>` : ''}
            <h2 class="section-title">${esc(title)}</h2>
          </div>
          <div class="section-controls">
            ${seeAllAction ? `<button type="button" class="view-all-link" data-action="${seeAllAction}" data-val="${esc(seeAllVal || '')}">View all ${ic.chevR}</button>` : ''}
            <div class="rail-arrows">
              <button type="button" class="icon-button" data-action="rail-scroll" data-target="${id}" data-dir="-1" aria-label="Scroll left">${ic.chevL}</button>
              <button type="button" class="icon-button" data-action="rail-scroll" data-target="${id}" data-dir="1" aria-label="Scroll right">${ic.chevR}</button>
            </div>
          </div>
        </div>
        <div class="poster-rail" id="${id}">
          ${items.map(posterCardHTML).join('')}
        </div>
      </section>
    `;
  }

  function latestEpisodesHTML() {
    const epItems = [];
    TITLES.filter(t => t.type === 'series' && t.seasons && t.seasons.length).forEach(series => {
      const s = series.seasons[0];
      s.episodes.slice(0, 2).forEach(epObj => {
        epItems.push({ series, season: s.season, epObj });
      });
    });

    return `
      <section class="content-shelf reveal">
        <div class="section-header-row">
          <div>
            <h2 class="section-title">Latest episodes</h2>
          </div>
          <div class="section-controls">
            <div class="rail-arrows">
              <button type="button" class="icon-button" data-action="rail-scroll" data-target="rail-episodes" data-dir="-1" aria-label="Scroll left">${ic.chevL}</button>
              <button type="button" class="icon-button" data-action="rail-scroll" data-target="rail-episodes" data-dir="1" aria-label="Scroll right">${ic.chevR}</button>
            </div>
          </div>
        </div>
        <div class="episode-rail" id="rail-episodes">
          ${epItems.map(({ series, season, epObj }) => `
            <div class="card-3d-wrap">
              <article class="episode-card card-3d" data-action="go-watch-ep" data-id="${series.id}" data-season="${season}" data-ep="${epObj.ep}">
                <div class="episode-thumb">
                  <img src="${esc(epObj.still || series.backdrop || series.poster)}" alt="${esc(series.title)}" loading="lazy">
                  <span class="poster-rating">★ ${series.rating.toFixed(1)}</span>
                  <span class="episode-badge">S${String(season).padStart(2, '0')} · E${String(epObj.ep).padStart(2, '0')}</span>
                  <div class="poster-play">
                    <span class="poster-play-circle">${ic.play}</span>
                  </div>
                  <div class="card-glare"></div>
                </div>
                <h3 class="episode-title">${esc(series.title)}</h3>
                <div class="episode-sub">${esc(epObj.title)} · ${esc(epObj.dur)}</div>
              </article>
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  function topListCardHTML(title, items, seeAllVal) {
    // Pad to 10 items using available titles of same type or full catalog
    const ranked = [...items].sort((a, b) => b.rating - a.rating).slice(0, 10);
    return `
      <div class="top-list-card">
        <div class="section-header-row">
          <div>
            <div class="section-kicker">TOP RATED · 100+ VOTES</div>
            <h2 class="section-title">${esc(title)}</h2>
          </div>
          <button type="button" class="view-all-link" data-action="browse-type" data-val="${esc(seeAllVal)}">View all ${ic.chevR}</button>
        </div>
        <div class="top-list-items">
          ${ranked.map((item, i) => {
            const isSaved = state.watchlist.has(item.id);
            return `
              <div class="top-list-row" data-action="open-detail" data-id="${item.id}">
                <span class="top-rank">${String(i + 1).padStart(2, '0')}</span>
                <div class="top-thumb">
                  <img src="${esc(item.poster)}" alt="${esc(item.title)}" loading="lazy">
                </div>
                <div class="top-info">
                  <h4>${esc(item.title)}</h4>
                  <div class="top-info-meta">
                    <span>${item.year}</span>
                    <span>·</span>
                    <span class="star">★ ${item.rating.toFixed(1)}</span>
                  </div>
                </div>
                <button type="button" class="save-mini-btn ${isSaved ? 'saved' : ''}" data-action="toggle-watchlist" data-id="${item.id}" aria-label="Save ${esc(item.title)}">
                  ${isSaved ? '✓' : '+'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ============================================================
     HOME VIEW
     ============================================================ */
  function renderHome() {
    const featured = TITLES.filter(t => t.isTrending);
    const movies = TITLES.filter(t => t.type === 'movie');
    const series = TITLES.filter(t => t.type === 'series');
    const discoveryPosters = TITLES.slice(0, 3);

    return `
      ${heroSectionHTML()}

      <main class="home-content">
        <!-- Featured Selections -->
        ${railModuleHTML({
          id: 'rail-featured',
          kicker: 'YOUR NEXT DISCOVERY',
          title: 'Featured selections',
          items: featured.length >= 6 ? featured : TITLES.slice(0, 12),
          seeAllAction: 'browse-filter',
          seeAllVal: 'featured'
        })}

        <!-- Recently Updated Movies -->
        ${railModuleHTML({
          id: 'rail-movies',
          title: 'Recently updated movies',
          items: [...movies, ...TITLES].slice(0, 12),
          seeAllAction: 'browse-type',
          seeAllVal: 'movie'
        })}

        <!-- Recently Updated Series -->
        ${railModuleHTML({
          id: 'rail-series',
          title: 'Recently updated Series',
          items: [...series, ...TITLES].slice(0, 12),
          seeAllAction: 'browse-type',
          seeAllVal: 'series'
        })}

        <!-- Latest Episodes -->
        ${latestEpisodesHTML()}

        <!-- Discovery Banner -->
        <section class="discovery-banner reveal">
          <div class="discovery-copy">
            <div class="section-kicker">MORE THAN A MOVIE NIGHT</div>
            <h2>A different world. Every time you watch.</h2>
            <button type="button" class="button-light" data-action="browse-filter" data-val="all">
              <span>Discover collections</span>
              ${ic.chevR}
            </button>
          </div>
          <div class="discovery-posters" aria-hidden="true">
            ${discoveryPosters.map(p => `
              <div class="discovery-poster">
                <img src="${esc(p.poster)}" alt="" loading="lazy">
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Top Movies & Top Shows -->
        <section class="top-lists reveal">
          ${topListCardHTML('Top Movies', movies, 'movie')}
          ${topListCardHTML('Top Shows', series, 'series')}
        </section>
      </main>
    `;
  }

  /* ============================================================
     BROWSE / CATALOG VIEW
     ============================================================ */
  function renderBrowse(params = {}) {
    let items = [...TITLES];
    let heading = 'All Titles';

    if (params.type === 'movie') {
      items = items.filter(t => t.type === 'movie');
      heading = 'Movies';
    } else if (params.type === 'series') {
      items = items.filter(t => t.type === 'series');
      heading = 'Web Series & Shows';
    } else if (params.category) {
      items = items.filter(t => t.category === params.category);
      heading = params.category.toUpperCase();
    } else if (params.genre) {
      items = items.filter(t => t.genres.includes(params.genre));
      heading = `${params.genre} Titles`;
    } else if (params.network) {
      const net = params.network.toLowerCase();
      const matched = items.filter(t => (t.network || '').toLowerCase() === net);
      items = matched.length ? matched : items;
      heading = `${params.network} Originals & Hits`;
    } else if (params.year) {
      items = items.filter(t => String(t.year) === String(params.year));
      heading = `${params.year} Releases`;
    } else if (params.filter === 'featured' || params.filter === 'trending') {
      items = items.filter(t => t.isTrending);
      heading = 'Featured Selections';
    } else if (params.filter === 'new') {
      items = items.filter(t => t.isNew);
      heading = 'New Releases';
    } else if (params.filter === 'top') {
      items = [...items].sort((a, b) => b.rating - a.rating);
      heading = 'Top Rated';
    }

    const cats = [
      { label: 'All', action: 'browse-filter', val: 'all', active: !params.type && !params.category && !params.genre && !params.network },
      { label: 'Movies', action: 'browse-type', val: 'movie', active: params.type === 'movie' },
      { label: 'Series', action: 'browse-type', val: 'series', active: params.type === 'series' },
      { label: 'Hollywood', action: 'browse-cat', val: 'hollywood', active: params.category === 'hollywood' },
      { label: 'Bollywood', action: 'browse-cat', val: 'bollywood', active: params.category === 'bollywood' },
      { label: 'Anime', action: 'browse-cat', val: 'anime', active: params.category === 'anime' },
      { label: 'K-Drama', action: 'browse-cat', val: 'kdrama', active: params.category === 'kdrama' }
    ];

    return `
      <main class="page-shell">
        <div class="catalog-head">
          <div>
            <div class="section-kicker">HPSTREAM CATALOG</div>
            <h1 class="section-title" style="font-size:30px;">${esc(heading)}</h1>
          </div>
          <span style="font-size:13px;color:var(--muted);">${items.length} titles available</span>
        </div>

        <div class="catalog-filters">
          ${cats.map(c => `
            <button type="button" class="filter-pill ${c.active ? 'active' : ''}" data-action="${c.action}" data-val="${esc(c.val)}">${esc(c.label)}</button>
          `).join('')}
        </div>

        ${items.length ? `
          <div class="poster-grid">
            ${items.map(posterCardHTML).join('')}
          </div>
        ` : `
          <div style="padding:60px 20px;text-align:center;color:var(--muted);background:var(--surface-card);border-radius:14px;border:1px solid var(--line);">
            No titles found for this filter. <button type="button" class="button-light" style="margin-left:12px;" data-action="browse-filter" data-val="all">Show All</button>
          </div>
        `}
      </main>
    `;
  }

  /* ============================================================
     DETAIL VIEW
     ============================================================ */
  function renderDetail(id, seasonNum = 1) {
    const item = byId[id];
    if (!item) return renderHome();
    if (item.type === 'series' && (!item.seasons || item.seasons.length === 0)) {
      hydrateSeriesSeasons(item);
    }
    const isSaved = state.watchlist.has(item.id);
    const isSeries = item.type === 'series';
    const activeSeason = isSeries && item.seasons
      ? (item.seasons.find(s => s.season === Number(seasonNum)) || item.seasons[0])
      : null;

    return `
      <main>
        <section class="detail-hero">
          <img class="detail-bg" src="${esc(item.backdrop || item.poster)}" alt="">
          <div class="cinema-shade"></div>
          <div class="detail-grid">
            <div class="detail-poster">
              <img src="${esc(item.poster)}" alt="${esc(item.title)}">
            </div>
            <div>
              <div class="hero-label">${esc(item.category.toUpperCase())} · ${esc(item.network || 'HPstream')}</div>
              <h1 class="hero-title" style="font-size:clamp(32px,4vw,54px);margin-bottom:10px;">${esc(item.title)}</h1>
              <div class="hero-meta">
                <span class="star">★ ${item.rating.toFixed(1)}</span>
                <span class="dot">·</span>
                <span>${item.year}</span>
                <span class="dot">·</span>
                <span>${esc(item.duration || (isSeries ? 'Series' : 'Movie'))}</span>
                <span class="dot">·</span>
                <span>${esc(item.age || 'U/A 16+')}</span>
              </div>
              <div class="detail-badges">
                ${(item.genres || []).map(g => `<span class="detail-badge">${esc(g)}</span>`).join('')}
                ${(item.languages || []).map(l => `<span class="detail-badge">${esc(l)}</span>`).join('')}
              </div>
              <p class="hero-synopsis" style="-webkit-line-clamp:unset;max-width:680px;">${esc(item.description)}</p>
              <div class="hero-cta-group">
                <button type="button" class="button-light" data-action="go-watch" data-id="${item.id}">
                  ${ic.playOutline}
                  <span>${isSeries ? 'Watch S01 E01' : 'Watch Now'}</span>
                </button>
                ${item.youtubeTrailer ? `
                  <button type="button" class="button-glass" data-action="open-trailer" data-id="${item.id}">
                    <span>Watch Trailer</span>
                  </button>
                ` : ''}
                <button type="button" class="icon-button ${isSaved ? 'active' : ''}" data-action="toggle-watchlist" data-id="${item.id}" aria-label="Save to My List">
                  ${isSaved ? ic.check : ic.plus}
                </button>
              </div>
            </div>
          </div>
        </section>

        <section class="detail-body">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;padding:18px 20px;background:var(--surface-card);border:1px solid var(--line);border-radius:12px;margin-bottom:28px;">
            <div>
              <div class="section-kicker">DIRECTOR / STUDIO</div>
              <div style="font-size:14px;color:#fff;font-weight:500;">${esc(item.director || 'HPstream Originals')}</div>
            </div>
            <div>
              <div class="section-kicker">CAST</div>
              <div style="font-size:14px;color:#cfd6e0;">${esc((item.cast || []).join(', '))}</div>
            </div>
            <div>
              <div class="section-kicker">QUALITY</div>
              <div style="font-size:14px;color:#fff;">${esc((item.quality || ['4K', '1080p']).join(' · '))}</div>
            </div>
          </div>

          ${activeSeason ? `
            <div class="section-header-row">
              <div>
                <div class="section-kicker">SEASON ${activeSeason.season}</div>
                <h2 class="section-title">Episodes</h2>
              </div>
              ${item.seasons.length > 1 ? `
                <div style="display:flex;gap:8px;">
                  ${item.seasons.map(s => `
                    <button type="button" class="filter-pill ${s.season === activeSeason.season ? 'active' : ''}" data-action="switch-season" data-id="${item.id}" data-season="${s.season}">Season ${s.season}</button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
            <div class="episodes-grid">
              ${activeSeason.episodes.map(e => `
                <button type="button" class="ep-card" data-action="go-watch-ep" data-id="${item.id}" data-season="${activeSeason.season}" data-ep="${e.ep}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:11px;font-weight:700;color:var(--accent);">EPISODE ${String(e.ep).padStart(2, '0')}</span>
                    <span style="font-size:11px;color:var(--muted);">${esc(e.dur)}</span>
                  </div>
                  <div style="font-size:14px;font-weight:600;color:#fff;">${esc(e.title)}</div>
                  <div style="font-size:12px;color:var(--overview);line-height:1.5;">${esc(e.desc)}</div>
                </button>
              `).join('')}
            </div>
          ` : ''}
        </section>
      </main>
    `;
  }

  /* ============================================================
     WATCH / PLAYER VIEW
     ============================================================ */
  function renderWatch(id, params = {}) {
    const item = byId[id];
    if (!item) return renderHome();
    const season = Number(params.season) || 1;
    const epNum = Number(params.ep) || 1;
    const server = EMBED_SERVERS[state.activeServer] || EMBED_SERVERS.vidsrc;
    const fallbackUrl = server.url(item, season, epNum);
    saveHistoryItem(item.id, item.type === 'series' ? `S${season} E${epNum}` : 'Movie');

    // Try Supabase stream URL first, fallback to direct embed server
    setTimeout(async () => {
      const iframe = document.getElementById('hp-player-iframe');
      if (!iframe) return;
      try {
        const supaUrl = await getStreamUrl(item, season, epNum);
        if (supaUrl && document.getElementById('hp-player-iframe')) {
          document.getElementById('hp-player-iframe').src = supaUrl;
          const rawBtn = document.getElementById('hp-open-raw-stream');
          if (rawBtn) rawBtn.href = supaUrl;
          return;
        }
      } catch {}
      if (fallbackUrl && document.getElementById('hp-player-iframe')) {
        document.getElementById('hp-player-iframe').src = fallbackUrl;
      }
    }, 0);

    return `
      <main class="watch-shell">
        <div class="watch-topbar">
          <div>
            <button type="button" class="view-all-link" data-action="open-detail" data-id="${item.id}" style="margin-bottom:6px;">
              ${ic.chevL} <span>Back to details</span>
            </button>
            <h1 class="section-title">${esc(item.title)} ${item.type === 'series' ? `<span style="color:var(--muted);font-weight:400;font-size:16px;">· S${String(season).padStart(2, '0')} E${String(epNum).padStart(2, '0')}</span>` : ''}</h1>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a href="${esc(fallbackUrl || '#')}" target="_blank" rel="noopener noreferrer" class="button-light" id="hp-open-raw-stream">
              ${ic.playOutline}
              <span>Open Stream in New Tab</span>
            </a>
            <button type="button" class="button-glass" data-action="toggle-watchlist" data-id="${item.id}">
              <span>${state.watchlist.has(item.id) ? 'Saved in My List' : '+ Add to My List'}</span>
            </button>
          </div>
        </div>

        <div class="player-frame-box">
          <iframe
            id="hp-player-iframe"
            src="${esc(fallbackUrl || '')}"
            allowfullscreen
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerpolicy="origin"
            title="${esc(item.title)} Player"
          ></iframe>
        </div>

        <div class="server-bar">
          <span style="font-size:12px;font-weight:700;color:var(--kicker);margin-right:6px;">STREAM SERVERS:</span>
          ${Object.entries(EMBED_SERVERS).map(([key, srv]) => `
            <button type="button" class="filter-pill ${state.activeServer === key ? 'active' : ''}" data-action="switch-server" data-server="${key}">
              ${esc(srv.name)}
            </button>
          `).join('')}
        </div>

        ${item.type === 'series' && item.seasons ? `
          <div style="margin-top:28px;">
            <h2 class="section-title" style="margin-bottom:14px;">Episodes</h2>
            <div class="episodes-grid">
              ${(item.seasons.find(s => s.season === season) || item.seasons[0]).episodes.map(e => `
                <button type="button" class="ep-card" style="${e.ep === epNum ? 'border-color:var(--accent);background:#171217;' : ''}" data-action="go-watch-ep" data-id="${item.id}" data-season="${season}" data-ep="${e.ep}">
                  <div style="display:flex;justify-content:space-between;">
                    <span style="font-size:11px;font-weight:700;color:var(--accent);">EP ${String(e.ep).padStart(2, '0')}</span>
                    <span style="font-size:11px;color:var(--muted);">${esc(e.dur)}</span>
                  </div>
                  <div style="font-size:13px;font-weight:600;color:#fff;">${esc(e.title)}</div>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </main>
    `;
  }

  /* ============================================================
     WATCHLIST & SETTINGS VIEWS
     ============================================================ */
  function renderWatchlist() {
    const items = [...state.watchlist].map(id => byId[id]).filter(Boolean);
    return `
      <main class="page-shell">
        <div class="catalog-head">
          <div>
            <div class="section-kicker">SAVED COLLECTION</div>
            <h1 class="section-title" style="font-size:30px;">My List</h1>
          </div>
          <span style="font-size:13px;color:var(--muted);">${items.length} saved</span>
        </div>
        ${items.length ? `
          <div class="poster-grid">${items.map(posterCardHTML).join('')}</div>
        ` : `
          <div style="padding:60px 20px;text-align:center;color:var(--muted);background:var(--surface-card);border-radius:14px;border:1px solid var(--line);">
            Your list is empty. Click <strong>+</strong> on any movie or series to save it here.
          </div>
        `}
      </main>
    `;
  }

  function renderProfile() {
    const history = loadHistory().map(h => ({ ...h, item: byId[h.id] })).filter(h => h.item);
    return `
      <main class="page-shell">
        <div class="catalog-head">
          <div>
            <div class="section-kicker">PREFERENCES</div>
            <h1 class="section-title" style="font-size:30px;">Settings &amp; History</h1>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin-bottom:32px;">
          <div class="top-list-card">
            <h3 class="section-title" style="font-size:17px;margin-bottom:10px;">Default Streaming Server</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${Object.entries(EMBED_SERVERS).map(([key, srv]) => `
                <button type="button" class="filter-pill ${state.activeServer === key ? 'active' : ''}" data-action="switch-server" data-server="${key}">${esc(srv.name)}</button>
              `).join('')}
            </div>
          </div>
          <div class="top-list-card">
            <h3 class="section-title" style="font-size:17px;margin-bottom:10px;">Local Data</h3>
            <p style="font-size:12px;color:var(--muted);margin:0 0 14px;">Watchlist and watch history are stored locally in your browser.</p>
            <button type="button" class="button-glass" data-action="clear-history">Clear Watch History</button>
          </div>
        </div>
        ${history.length ? `
          <h2 class="section-title" style="margin-bottom:16px;">Recently Watched</h2>
          <div class="poster-grid">${history.map(h => posterCardHTML(h.item)).join('')}</div>
        ` : ''}
      </main>
    `;
  }

  /* ============================================================
     FOOTER
     ============================================================ */
  function footerHTML() {
    return `
      <footer class="cinema-footer">
        <a href="#home" data-action="go-home">${brandLogoHTML()}</a>
        <p class="footer-disclaimer">
          Note: We Do not host any files on our server. All files shared here are collected from the internet from various Encoders and hosted on third-party sites. We do not accept responsibility for content hosted on third-party websites. We just index those links which are already available on the internet.
        </p>
        <nav class="footer-nav" aria-label="Footer">
          <button type="button" data-action="open-policy" data-val="privacy">Privacy Policy</button>
          <button type="button" data-action="open-policy" data-val="contact">Contact</button>
          <button type="button" data-action="open-policy" data-val="dmca">DMCA</button>
          <button type="button" data-action="open-policy" data-val="disclaimer">Disclaimer</button>
        </nav>
        <div class="footer-since">Since 2022</div>
      </footer>
    `;
  }

  /* ============================================================
     MODALS (SEARCH, TRAILER, POLICY)
     ============================================================ */
  function closeModals() {
    const mr = document.getElementById('modal-root');
    const tr = document.getElementById('trailer-modal-root');
    if (mr) mr.innerHTML = '';
    if (tr) tr.innerHTML = '';
  }

  function openSearchModal() {
    const mr = document.getElementById('modal-root');
    if (!mr) return;
    mr.innerHTML = `
      <div class="cinema-modal-backdrop" data-action="close-modal">
        <div class="search-dialog" role="dialog" aria-modal="true" aria-label="Search HPstream">
          <div class="search-input-row">
            ${ic.search}
            <input type="search" id="hp-search-input" placeholder="Search movies, series, genres, cast..." autofocus>
            <button type="button" class="icon-button" data-action="close-modal" aria-label="Close search">${ic.close}</button>
          </div>
          <div class="search-results-list" id="hp-search-results"></div>
        </div>
      </div>
    `;
    const input = document.getElementById('hp-search-input');
    const results = document.getElementById('hp-search-results');

    function renderHits(list, emptyMsg) {
      results.innerHTML = list.length
        ? list.map(h => `
            <button type="button" class="search-hit" data-action="open-detail" data-id="${h.id}">
              <img src="${esc(h.poster)}" alt="">
              <div style="min-width:0;">
                <div style="font-size:13px;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(h.title)}</div>
                <div style="font-size:11px;color:var(--muted);">${h.year} · ★ ${Number(h.rating || 8).toFixed(1)} · ${h.type === 'series' ? 'Series' : 'Movie'}</div>
              </div>
            </button>
          `).join('')
        : `<div style="grid-column:1/-1;padding:24px;text-align:center;color:var(--muted);">${emptyMsg}</div>`;
    }

    renderHits(TITLES.slice(0, 8), 'No titles available');
    let searchDebounce = null;
    input?.addEventListener('input', e => {
      const q = (e.target.value || '').trim();
      const term = q.toLowerCase();
      const localHits = term
        ? TITLES.filter(t =>
            t.title.toLowerCase().includes(term) ||
            t.genres.some(g => g.toLowerCase().includes(term)) ||
            t.category.toLowerCase().includes(term) ||
            (t.cast || []).some(c => c.toLowerCase().includes(term))
          )
        : TITLES.slice(0, 8);
      renderHits(localHits, `Searching TMDB for "${esc(q)}"...`);

      clearTimeout(searchDebounce);
      if (q.length >= 2) {
        searchDebounce = setTimeout(async () => {
          const remoteHits = await searchTMDB(q);
          if (remoteHits.length) {
            remoteHits.forEach(r => {
              if (!byId[r.id]) {
                TITLES.push(r);
                byId[r.id] = r;
              }
            });
            const merged = new Map();
            [...localHits, ...remoteHits].forEach(x => merged.set(x.id, x));
            renderHits(Array.from(merged.values()), `No results for "${esc(q)}"`);
          } else if (!localHits.length) {
            renderHits([], `No results for "${esc(q)}"`);
          }
        }, 320);
      }
    });
    input?.focus();
  }

  function openTrailerModal(id) {
    const item = byId[id];
    const tr = document.getElementById('trailer-modal-root');
    if (!item || !item.youtubeTrailer || !tr) return;
    tr.innerHTML = `
      <div class="cinema-modal-backdrop" data-action="close-modal">
        <div class="search-dialog" style="max-width:900px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-weight:600;color:#fff;">${esc(item.title)} — Official Trailer</span>
            <button type="button" class="icon-button" data-action="close-modal" aria-label="Close trailer">${ic.close}</button>
          </div>
          <div class="player-frame-box">
            <iframe src="${esc(item.youtubeTrailer)}" allow="autoplay; encrypted-media" allowfullscreen title="Trailer"></iframe>
          </div>
        </div>
      </div>
    `;
  }

  function openPolicyModal(kind) {
    const mr = document.getElementById('modal-root');
    if (!mr) return;
    const copy = {
      privacy: { title: 'Privacy Policy', body: 'HPstream respects your privacy. Watchlist and history are stored locally in your browser via localStorage and are never sold to third parties.' },
      contact: { title: 'Contact & Requests', body: 'Need to request a movie, report a broken link, or reach the HPstream team? Join our Telegram channel or email support@hpmcpe.in.' },
      dmca: { title: 'DMCA Notice', body: 'HPstream does not host any media files on its own servers. All indexed streams are embedded from publicly available third-party providers. For removal requests, contact support@hpmcpe.in.' },
      disclaimer: { title: 'Disclaimer', body: 'All trademarks, posters, and titles belong to their respective owners. HPstream acts solely as an index of third-party embedded sources.' }
    }[kind] || { title: 'Info', body: '' };

    mr.innerHTML = `
      <div class="cinema-modal-backdrop" data-action="close-modal">
        <div class="search-dialog" style="max-width:520px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;font-size:18px;color:#fff;">${esc(copy.title)}</h3>
            <button type="button" class="icon-button" data-action="close-modal" aria-label="Close">${ic.close}</button>
          </div>
          <p style="margin:0;font-size:13px;line-height:1.7;color:var(--overview);">${esc(copy.body)}</p>
        </div>
      </div>
    `;
  }

  /* ============================================================
     RENDER & NAVIGATION
     ============================================================ */
  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    let body = '';
    switch (state.view) {
      case 'home': body = renderHome(); break;
      case 'browse': body = renderBrowse(state.params); break;
      case 'detail': body = renderDetail(state.params.id, state.params.season); break;
      case 'watch': body = renderWatch(state.params.id, state.params); break;
      case 'watchlist': body = renderWatchlist(); break;
      case 'profile': body = renderProfile(); break;
      default: body = renderHome();
    }

    app.innerHTML = `
      <header id="site-header" class="cinema-header ${window.scrollY > 18 ? 'scrolled' : ''}">
        ${headerHTML()}
      </header>
      ${body}
      ${footerHTML()}
    `;

    const mobilePanel = document.querySelector('#mobile-nav .panel');
    if (mobilePanel) mobilePanel.innerHTML = mobileNavHTML();

    attachPostRenderBehaviors();
  }

  /* ============================================================
     3D INTERACTIVE TILT & SCROLL REVEAL ENGINE
     ============================================================ */
  function init3DTilt() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = document.querySelectorAll('.card-3d-wrap');
    cards.forEach(wrap => {
      const card = wrap.querySelector('.card-3d');
      if (!card || wrap.__tiltBound) return;
      wrap.__tiltBound = true;

      wrap.addEventListener('mousemove', (e) => {
        const rect = wrap.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotX = -y * 18;
        const rotY = x * 18;

        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;
        const glare = card.querySelector('.card-glare');
        if (glare) {
          glare.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
          glare.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`);
        }
      }, { passive: true });

      wrap.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }, { passive: true });
    });
  }

  function setupScrollReveal() {
    const els = document.querySelectorAll('.reveal:not(.in-view)');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.06 });
    els.forEach(el => io.observe(el));
  }

  function attachPostRenderBehaviors() {
    setupScrollReveal();
    init3DTilt();
  }

  function navigate(view, params = {}) {
    state.view = view;
    state.params = params;
    state.openDropdown = null;
    closeModals();
    document.getElementById('mobile-nav')?.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'auto' });
    render();
  }

  function resetHeroTimer() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => {
      if (state.view === 'home') {
        const pool = getHeroPool();
        state.heroIndex = (state.heroIndex + 1) % pool.length;
        render();
      }
    }, 8000);
  }

  /* ============================================================
     GLOBAL EVENT DELEGATION
     ============================================================ */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) {
      if (state.openDropdown && !e.target.closest('.nav-item')) {
        state.openDropdown = null;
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
        showToast('Removed from My List');
      } else {
        state.watchlist.add(id);
        showToast('Added to My List');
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
      case 'open-detail':
        navigate('detail', { id });
        break;
      case 'go-watch': {
        const url = `${window.location.origin}${window.location.pathname}#watch/${encodeURIComponent(id)}/1/1`;
        const win = window.open(url, '_blank', 'noopener,noreferrer');
        if (!win) navigate('watch', { id, season: 1, ep: 1 });
        break;
      }
      case 'go-watch-ep': {
        const sNum = Number(el.dataset.season) || 1;
        const eNum = Number(el.dataset.ep) || 1;
        const url = `${window.location.origin}${window.location.pathname}#watch/${encodeURIComponent(id)}/${sNum}/${eNum}`;
        const win = window.open(url, '_blank', 'noopener,noreferrer');
        if (!win) navigate('watch', { id, season: sNum, ep: eNum });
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
      case 'go-watchlist':
        navigate('watchlist');
        break;
      case 'go-profile':
        navigate('profile');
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
      case 'browse-network':
        navigate('browse', { network: val });
        break;
      case 'browse-year':
        navigate('browse', { year: val });
        break;
      case 'browse-filter':
        navigate('browse', { filter: val });
        break;
      case 'toggle-nav-dropdown': {
        const key = el.dataset.key;
        state.openDropdown = state.openDropdown === key ? null : key;
        render();
        break;
      }
      case 'rail-scroll': {
        const rail = document.getElementById(el.dataset.target);
        if (rail) {
          const dir = Number(el.dataset.dir) || 1;
          rail.scrollBy({ left: dir * rail.clientWidth * 0.85, behavior: 'smooth' });
        }
        break;
      }
      case 'hero-goto':
        state.heroIndex = Number(el.dataset.idx) || 0;
        resetHeroTimer();
        render();
        break;
      case 'hero-prev': {
        const pool = getHeroPool();
        state.heroIndex = (state.heroIndex - 1 + pool.length) % pool.length;
        resetHeroTimer();
        render();
        break;
      }
      case 'hero-next': {
        const pool = getHeroPool();
        state.heroIndex = (state.heroIndex + 1) % pool.length;
        resetHeroTimer();
        render();
        break;
      }
      case 'open-search':
        openSearchModal();
        break;
      case 'open-trailer':
        openTrailerModal(id);
        break;
      case 'open-policy':
        openPolicyModal(val);
        break;
      case 'close-modal':
        if (el.classList.contains('cinema-modal-backdrop') && e.target !== el) return;
        closeModals();
        break;
      case 'open-mobile-nav':
        document.getElementById('mobile-nav')?.classList.add('open');
        break;
      case 'close-mobile-nav':
        document.getElementById('mobile-nav')?.classList.remove('open');
        break;
      case 'clear-history':
        localStorage.removeItem('hpstream_history');
        showToast('Watch history cleared');
        render();
        break;
    }
  });

  window.addEventListener('scroll', () => {
    const header = document.getElementById('site-header');
    if (header) header.classList.toggle('scrolled', window.scrollY > 18);
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      closeModals();
      document.getElementById('mobile-nav')?.classList.remove('open');
    }
  });

  /* ============================================================
     BOOT & HASH ROUTING (FOR NEW-TAB WATCH)
     ============================================================ */
  async function handleInitialHash() {
    const h = window.location.hash || '';
    if (h.startsWith('#watch/')) {
      const parts = h.slice(7).split('/');
      const id = decodeURIComponent(parts[0] || '');
      const season = Number(parts[1]) || 1;
      const epNum = Number(parts[2]) || 1;

      if (id && !byId[id] && (id.startsWith('movie-') || id.startsWith('tv-'))) {
        const isTv = id.startsWith('tv-');
        const tmdbId = id.replace(/^(movie|tv)-/, '');
        try {
          const data = await tmdbRequest(isTv ? 'tv' : 'movie', { id: tmdbId });
          const converted = convertTMDBTitle(data, isTv ? 'series' : 'movie');
          TITLES.unshift(converted);
          rebuildIndex();
        } catch {}
      }

      if (id && byId[id]) {
        state.view = 'watch';
        state.params = { id, season, ep: epNum };
        render();
        if (byId[id].type === 'series') hydrateSeriesSeasons(byId[id]);
        return;
      }
    }
    render();
  }

  handleInitialHash();
  resetHeroTimer();
  loadHPStreamTMDB();
})();

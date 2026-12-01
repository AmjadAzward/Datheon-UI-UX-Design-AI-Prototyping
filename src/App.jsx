import React, { useEffect, useMemo, useRef, useState } from 'react';

const MODES = [
  {
    id: 'survival',
    name: 'Island Survival',
    genre: 'Strategy',
    icon: '🏝️',
    color: 'mint',
    description: 'Build a sanctuary, gather resources, and outlast the rising tide.',
    difficulty: 'Thoughtful',
    duration: '5–10 min',
    best: 'Plan ahead. Every turn brings a higher tide.',
    guide: [
      'Choose a structure, then place it on an open island tile.',
      'End the day to collect resources and reveal a dusk encounter.',
      'Build Tide Walls and manage the rising water to protect your settlement.',
      'Complete missions, earn XP, and survive for as many days as you can.',
    ],
  },
  {
    id: 'rush',
    name: 'Reef Rush',
    genre: 'Arcade',
    icon: '🐠',
    color: 'coral',
    description: 'Dive into a quick, colorful chase for the highest reef score.',
    difficulty: 'Quick reflexes',
    duration: '30 sec',
    best: 'Catch the rare fish. Steer clear of jellyfish.',
    guide: [
      'Catch fish before the 30-second timer runs out.',
      'Rare catches are worth more points.',
      'Jellyfish take points away, so choose your targets carefully.',
      'Your score is saved to your local player profile.',
    ],
  },
  {
    id: 'memory',
    name: 'Lighthouse Memory',
    genre: 'Puzzle',
    icon: '🗼',
    color: 'lavender',
    description: 'Turn over the tidepool tiles and find every hidden pair.',
    difficulty: 'Easy to learn',
    duration: '2–4 min',
    best: 'Fewer turns mean a brighter score.',
    guide: [
      'Flip two tiles at a time to reveal their symbols.',
      'Matching symbols stay face up.',
      'Remember what you have seen to solve the board efficiently.',
      'Match every pair to finish the round and save your score.',
    ],
  },
];

const BUILDINGS = {
  grove: { name: 'Palm Grove', icon: '🌴', cost: { wood: 4 }, desc: '+2 wood each day', prod: { wood: 2 }, xp: 8 },
  pier: { name: 'Fishing Pier', icon: '🎣', cost: { wood: 5 }, desc: '+3 fish each day', prod: { fish: 3 }, xp: 10, coast: true },
  quarry: { name: 'Stone Quarry', icon: '⛏️', cost: { wood: 5, fish: 2 }, desc: '+2 stone each day', prod: { stone: 2 }, xp: 10 },
  hut: { name: 'Driftwood Hut', icon: '🏠', cost: { wood: 5 }, desc: 'A home for your crew', score: 2, xp: 10 },
  wall: { name: 'Tide Wall', icon: '🧱', cost: { wood: 5, stone: 2 }, desc: 'Two walls slow the tide', wall: true, xp: 14 },
  market: { name: 'Floating Market', icon: '🛖', cost: { wood: 6, fish: 4 }, desc: '+2 coins each day', prod: { coins: 2 }, xp: 15, unlock: 2 },
  lighthouse: { name: 'Lighthouse', icon: '🗼', cost: { wood: 8, stone: 4 }, desc: 'Boost nearby production', boost: true, xp: 20, unlock: 3 },
  shrine: { name: 'Sea Shrine', icon: '🔮', cost: { stone: 5, coins: 3 }, desc: 'Earn a tide charm each day', prod: { charms: 1 }, xp: 22, unlock: 4 },
};

const EVENTS = [
  {
    name: 'Drift Trader',
    icon: '🧭',
    text: 'A trader has anchored beyond the reef. Their cargo is rare, but every deal has a cost.',
    choices: [
      { label: 'Swap 3 fish for 5 wood', disabled: (s) => s.resources.fish < 3, run: (s) => ({ ...s, resources: { ...s.resources, fish: s.resources.fish - 3, wood: s.resources.wood + 5 } }) },
      { label: 'Pay 3 coins for 4 stone', disabled: (s) => s.resources.coins < 3, run: (s) => ({ ...s, resources: { ...s.resources, coins: s.resources.coins - 3, stone: s.resources.stone + 4 } }) },
    ],
  },
  {
    name: 'Moonlit Shoal',
    icon: '🐠',
    text: 'A glowing shoal circles your island. Your crew can gather before it vanishes.',
    choices: [
      { label: 'Harvest fish · +6', run: (s) => ({ ...s, resources: { ...s.resources, fish: s.resources.fish + 6 } }) },
      { label: 'Collect driftwood · +5', run: (s) => ({ ...s, resources: { ...s.resources, wood: s.resources.wood + 5 } }) },
    ],
  },
  {
    name: 'Storm Front',
    icon: '⛈️',
    text: 'A storm rolls in. Reinforce your coast or take advantage of the chaos.',
    choices: [
      { label: 'Brace · spend 3 wood for protection', disabled: (s) => s.resources.wood < 3, run: (s) => ({ ...s, resources: { ...s.resources, wood: s.resources.wood - 3 }, protection: s.protection + 1 }) },
      { label: 'Ride it out · +4 fish', run: (s) => ({ ...s, resources: { ...s.resources, fish: s.resources.fish + 4 } }) },
    ],
  },
  {
    name: 'Old Relic',
    icon: '✨',
    text: 'Something ancient glows beneath the shallows. Your crew has two ideas.',
    choices: [
      { label: 'Study · +4 stone and +12 XP', run: (s) => ({ ...s, resources: { ...s.resources, stone: s.resources.stone + 4 }, xp: s.xp + 12 }) },
      { label: 'Sell · +7 coins', run: (s) => ({ ...s, resources: { ...s.resources, coins: s.resources.coins + 7 } }) },
    ],
  },
  {
    name: 'Whale Song',
    icon: '🐋',
    text: 'A giant whale sings beside your island. The sound seems to calm the sea.',
    choices: [
      { label: 'Follow the song · lower the tide', run: (s) => ({ ...s, tide: Math.max(0, s.tide - 1), resources: { ...s.resources, charms: s.resources.charms + 1 } }) },
      { label: 'Gift 2 fish · gain protection', disabled: (s) => s.resources.fish < 2, run: (s) => ({ ...s, resources: { ...s.resources, fish: s.resources.fish - 2 }, protection: s.protection + 2 }) },
    ],
  },
];

const QUESTS = [
  { id: 'build3', title: 'Shape the settlement', desc: 'Build 3 structures', target: 3, reward: '8 coins + 30 XP', test: (s) => Object.keys(s.buildings).length >= 3, claim: (s) => ({ ...s, resources: { ...s.resources, coins: s.resources.coins + 8 }, xp: s.xp + 30 }) },
  { id: 'grove', title: 'A green future', desc: 'Build 2 Palm Groves', target: 2, reward: '5 wood + 20 XP', test: (s) => Object.values(s.buildings).filter((b) => b.type === 'grove').length >= 2, claim: (s) => ({ ...s, resources: { ...s.resources, wood: s.resources.wood + 5 }, xp: s.xp + 20 }) },
  { id: 'survive', title: 'Hold the line', desc: 'Reach day 5', target: 5, reward: '6 stone + 35 XP', test: (s) => s.day >= 5, claim: (s) => ({ ...s, resources: { ...s.resources, stone: s.resources.stone + 6 }, xp: s.xp + 35 }) },
];

const HEXES = [];
for (let q = -3; q <= 3; q += 1) {
  for (let r = -3; r <= 3; r += 1) {
    if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= 3) HEXES.push({ q, r });
  }
}

const freshIsland = () => ({
  day: 1,
  tide: 0,
  resources: { wood: 12, fish: 8, stone: 5, coins: 4, charms: 0 },
  buildings: {},
  protection: 0,
  score: 0,
  xp: 0,
  level: 1,
  event: null,
  gameOver: false,
  log: ['Your crew reaches a forgotten island. The first tide is calm.'],
});

const readStored = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

const loadIsland = () => {
  const saved = readStored('tidefall-v2', null);
  if (!saved || typeof saved !== 'object') return freshIsland();
  const initial = freshIsland();
  return {
    ...initial,
    ...saved,
    resources: { ...initial.resources, ...saved.resources },
    buildings: saved.buildings || {},
    event: EVENTS.find((event) => event.name === saved.event?.name) || null,
  };
};

const xpFor = (level) => 80 + (level - 1) * 45;
const reefPoints = (fish) => fish === '🪼' ? -3 : fish === '🦈' ? 5 : fish === '🐡' ? 3 : 2;
const hexKey = (q, r) => `${q},${r}`;
const shortDate = () => new Date().toLocaleDateString();

function App() {
  const [screen, setScreen] = useState('home');
  const [selectedMode, setSelectedMode] = useState(MODES[0]);
  const [player, setPlayer] = useState(() => localStorage.getItem('tidefall-player') || 'Player');
  const [scores, setScores] = useState(() => readStored('tidefall-scores', []));
  const [theme, setTheme] = useState(() => localStorage.getItem('tidefall-theme') === 'dark' ? 'dark' : 'light');
  const [genreFilter, setGenreFilter] = useState('All games');
  const [notice, setNotice] = useState('');
  const [game, setGame] = useState(loadIsland);
  const [claimed, setClaimed] = useState(() => game.claimed || []);
  const [buildingPick, setBuildingPick] = useState('grove');
  const [rushTime, setRushTime] = useState(30);
  const [rushScore, setRushScore] = useState(0);
  const [rushStatus, setRushStatus] = useState('ready');
  const [rushRecorded, setRushRecorded] = useState(false);
  const [memory, setMemory] = useState([]);
  const [memoryOpen, setMemoryOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [memoryTurns, setMemoryTurns] = useState(0);
  const [dialog, setDialog] = useState(null);
  const noticeTimer = useRef(null);

  const filteredModes = useMemo(
    () => genreFilter === 'All games' ? MODES : MODES.filter((mode) => mode.genre === genreFilter),
    [genreFilter],
  );
  const leaderboard = useMemo(
    () => [...scores].sort((a, b) => b.score - a.score).slice(0, 10),
    [scores],
  );
  const buildings = Object.values(game.buildings);
  const builtCount = buildings.length;
  const production = useMemo(() => {
    const result = { wood: 0, fish: 0, stone: 0, coins: 0, charms: 0 };
    buildings.forEach((building) => {
      Object.entries(BUILDINGS[building.type]?.prod || {}).forEach(([key, amount]) => {
        result[key] += amount;
      });
    });
    const lights = buildings.filter((building) => building.type === 'lighthouse').length;
    for (let index = 0; index < lights; index += 1) {
      Object.keys(result).forEach((key) => {
        if (key !== 'charms') result[key] += 1;
      });
    }
    return result;
  }, [game.buildings]);
  const levelProgress = Math.min(100, (game.xp / xpFor(game.level)) * 100);

  useEffect(() => {
    localStorage.setItem('tidefall-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('tidefall-v2', JSON.stringify({ ...game, claimed }));
  }, [game, claimed]);

  useEffect(() => {
    if (rushStatus !== 'playing' || screen !== 'game') return undefined;
    const timer = window.setInterval(() => {
      setRushTime((remaining) => {
        if (remaining <= 1) {
          setRushStatus('done');
          return 0;
        }
        return remaining - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [rushStatus, screen]);

  useEffect(() => {
    if (rushStatus === 'done' && !rushRecorded) {
      setRushRecorded(true);
      recordScore('Reef Rush', rushScore);
    }
  }, [rushStatus, rushRecorded, rushScore]);

  useEffect(() => {
    if (memoryOpen.length !== 2) return undefined;
    if (memory[memoryOpen[0]] === memory[memoryOpen[1]]) {
      setMatched((current) => [...current, ...memoryOpen]);
      setMemoryOpen([]);
      return undefined;
    }
    const timeout = window.setTimeout(() => setMemoryOpen([]), 700);
    return () => window.clearTimeout(timeout);
  }, [memoryOpen, memory]);

  useEffect(() => {
    if (game.xp < xpFor(game.level)) return;
    setGame((current) => {
      if (current.xp < xpFor(current.level)) return current;
      const nextLevel = current.level + 1;
      return {
        ...current,
        level: nextLevel,
        xp: current.xp - xpFor(current.level),
        log: [`Island level ${nextLevel} reached. New structures unlocked.`, ...current.log].slice(0, 5),
      };
    });
  }, [game.xp, game.level]);

  useEffect(() => () => window.clearTimeout(noticeTimer.current), []);

  function showNotice(message) {
    setNotice(message);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(''), 2800);
  }

  function recordScore(mode, score) {
    const entry = {
      player: player.trim() || 'Player',
      mode,
      score,
      date: shortDate(),
    };
    const next = [...scores, entry].sort((a, b) => b.score - a.score).slice(0, 50);
    setScores(next);
    localStorage.setItem('tidefall-scores', JSON.stringify(next));
  }

  function openMode(mode) {
    setSelectedMode(mode);
    setScreen('detail');
  }

  function beginGame(mode = selectedMode) {
    setSelectedMode(mode);
    setScreen('game');
    if (mode.id === 'survival') {
      setGame(freshIsland());
      setClaimed([]);
    } else if (mode.id === 'rush') {
      setRushTime(30);
      setRushScore(0);
      setRushRecorded(false);
      setRushStatus('playing');
    } else {
      const symbols = ['🐚', '🪸', '🐟', '🦀', '🐙', '🌊'];
      setMemory([...symbols, ...symbols].sort(() => Math.random() - 0.5));
      setMemoryOpen([]);
      setMatched([]);
      setMemoryTurns(0);
    }
  }

  function returnHome() {
    setScreen('home');
    setRushStatus('ready');
  }

  function startRushAgain() {
    setRushTime(30);
    setRushScore(0);
    setRushRecorded(false);
    setRushStatus('playing');
  }

  function catchFish(fish) {
    if (rushStatus !== 'playing') return;
    const points = reefPoints(fish);
    setRushScore((current) => Math.max(0, current + points));
  }

  function pickMemoryCard(index) {
    if (matched.includes(index) || memoryOpen.includes(index) || memoryOpen.length === 2) return;
    setMemoryOpen((current) => [...current, index]);
    if (memoryOpen.length === 1) setMemoryTurns((current) => current + 1);
  }

  function isFlooded(tile, tide = game.tide, protection = game.protection) {
    return tile.r + 3 <= tide - protection;
  }

  function buildOnTile(tile) {
    if (game.gameOver || game.event) return;
    const key = hexKey(tile.q, tile.r);
    if (game.buildings[key]) {
      showNotice('That island tile is already occupied.');
      return;
    }
    if (isFlooded(tile)) {
      showNotice('The tide has covered this tile.');
      return;
    }
    const structure = BUILDINGS[buildingPick];
    if (structure.coast && Math.max(Math.abs(tile.q), Math.abs(tile.r), Math.abs(tile.q + tile.r)) < 2) {
      showNotice('Fishing Piers need a shoreline tile.');
      return;
    }
    if (structure.unlock && game.level < structure.unlock) {
      showNotice(`Reach island level ${structure.unlock} to unlock ${structure.name}.`);
      return;
    }
    const shortage = Object.entries(structure.cost).find(([resource, amount]) => game.resources[resource] < amount);
    if (shortage) {
      showNotice(`Not enough ${shortage[0]} for this structure.`);
      return;
    }
    setGame((current) => {
      const resources = { ...current.resources };
      Object.entries(structure.cost).forEach(([resource, amount]) => {
        resources[resource] -= amount;
      });
      return {
        ...current,
        resources,
        buildings: { ...current.buildings, [key]: { type: buildingPick, q: tile.q, r: tile.r } },
        score: current.score + (structure.score || 1),
        xp: current.xp + structure.xp,
        log: [`${structure.name} established on ${key}.`, ...current.log].slice(0, 5),
      };
    });
    showNotice(`${structure.name} built · +${structure.xp} XP`);
  }

  function endIslandDay() {
    if (game.gameOver || game.event) return;
    setGame((current) => {
      const next = {
        ...current,
        day: current.day + 1,
        tide: current.tide + 1,
        resources: { ...current.resources },
      };
      Object.entries(production).forEach(([resource, amount]) => {
        next.resources[resource] = (next.resources[resource] || 0) + amount;
      });
      const walls = buildings.filter((building) => building.type === 'wall').length;
      if (walls >= 2 && next.day % 3 === 0) next.tide = Math.max(0, next.tide - 1);
      const lost = Object.keys(next.buildings).filter((key) => {
        const building = next.buildings[key];
        return building.r + 3 <= next.tide - next.protection;
      });
      lost.forEach((key) => {
        delete next.buildings[key];
        next.score = Math.max(0, next.score - 1);
      });
      if (next.day % 3 === 0) {
        next.resources.coins += 2;
        next.xp += 8;
      }
      next.event = EVENTS[Math.floor(Math.random() * EVENTS.length)];
      if (builtCount > 0 && Object.keys(next.buildings).length === 0 && next.tide >= 4) {
        next.gameOver = true;
        next.event = null;
      }
      next.log = [lost.length ? `Day ${next.day}: the tide took ${lost.length} structure(s).` : `Day ${next.day}: resources gathered. The tide rises to ${next.tide}.`, ...next.log].slice(0, 5);
      return next;
    });
  }

  function resolveEvent(choice) {
    setGame((current) => ({
      ...choice.run(current),
      event: null,
      log: [choice.label, ...current.log].slice(0, 5),
    }));
    showNotice('Choice resolved. Every decision shapes your island.');
  }

  function claimQuest(quest) {
    if (claimed.includes(quest.id) || !quest.test(game)) return;
    setClaimed((current) => [...current, quest.id]);
    setGame((current) => quest.claim(current));
    showNotice(`${quest.title} complete · reward collected.`);
  }

  function resetIsland() {
    setDialog({
      title: 'Start a new island?',
      message: 'Your current island run will be reset. Your saved high scores will stay.',
      confirm: () => {
        setGame(freshIsland());
        setClaimed([]);
        setDialog(null);
        showNotice('A new island awaits.');
      },
    });
  }

  function renderHeader() {
    const navItems = [
      ['home', 'Home'],
      ['explore', 'Explore'],
      ['leaderboard', 'Leaderboard'],
      ['profile', 'My profile'],
    ];
    return (
      <header className="site-header">
        <button className="brand" onClick={returnHome} aria-label="Tidefall home">
          <span className="brand-mark">✦</span>
          <span className="brand-copy"><strong>tidefall</strong><small>ARCADE</small></span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(([id, label]) => (
            <button key={id} className={screen === id || (id === 'explore' && screen === 'detail') ? 'active' : ''} onClick={() => setScreen(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="header-tools">
          <button className="icon-button theme-toggle" onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
            {theme === 'light' ? '☾' : '☀'}
          </button>
          <button className="profile-chip" onClick={() => setScreen('profile')} aria-label="Open player profile">
            <span>{(player.trim() || 'P').slice(0, 1).toUpperCase()}</span>
            <b>{player.trim() || 'Player'}</b>
          </button>
        </div>
      </header>
    );
  }

  function renderGameCard(mode, featured = false) {
    return (
      <article className={`game-card ${mode.color} ${featured ? 'featured' : ''}`} key={mode.id}>
        <button className="game-card-art" onClick={() => openMode(mode)} aria-label={`View ${mode.name}`}>
          <span className="art-orbit orbit-one" />
          <span className="art-orbit orbit-two" />
          <span className="game-emoji" aria-hidden="true">{mode.icon}</span>
          <span className="genre-pill">{mode.genre}</span>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </button>
        <div className="game-card-content">
          <div className="card-meta"><span>{mode.difficulty}</span><span>{mode.duration}</span></div>
          <h3>{mode.name}</h3>
          <p>{mode.description}</p>
          <button className="text-link" onClick={() => openMode(mode)}>Explore game <span>→</span></button>
        </div>
      </article>
    );
  }

  function renderHome() {
    const topScore = leaderboard[0];
    return (
      <>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><i /> YOUR NEXT LITTLE ESCAPE</span>
            <h1>Find your fun<br />below the <em>surface.</em></h1>
            <p>A pocket-sized world of island strategy, quick reflexes, and clever little puzzles. Pick a game. Make a splash.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => setScreen('explore')}>Explore the arcade <span>↗</span></button>
              <button className="button button-quiet" onClick={() => openMode(MODES[0])}>How it works <span>↓</span></button>
            </div>
            <div className="hero-proof"><span className="avatar-stack"><i>🐚</i><i>🐠</i><i>🪸</i></span><span><b>A small world, big replay energy.</b><br />No downloads. Just dive in.</span></div>
          </div>
          <div className="hero-art" aria-label="Illustration of an island surrounded by ocean" role="img">
            <div className="sun-disc" />
            <div className="hero-cloud cloud-a" />
            <div className="hero-cloud cloud-b" />
            <div className="hero-island">
              <span className="island-palm palm-a">🌴</span>
              <span className="island-palm palm-b">🌴</span>
              <span className="island-house">🏡</span>
              <span className="island-rock">🪨</span>
            </div>
            <div className="wave wave-one" />
            <div className="wave wave-two" />
            <div className="float-note note-a"><span>🌊</span> Keep an eye on the tide</div>
            <div className="float-note note-b"><span>✦</span> Play at your own pace</div>
            <span className="art-fish fish-a">🐟</span>
            <span className="art-fish fish-b">🐠</span>
          </div>
          <div className="hero-foot"><span>✦ THREE WORLDS TO EXPLORE</span><span>SCROLL TO DISCOVER ↓</span></div>
        </section>

        <section className="section-block games-section">
          <div className="section-heading">
            <div><span className="eyebrow">A LITTLE SOMETHING FOR EVERY MOOD</span><h2>Choose your kind of <em>play.</em></h2></div>
            <button className="text-link" onClick={() => setScreen('explore')}>See all games <span>→</span></button>
          </div>
          <div className="games-grid">{MODES.map((mode) => renderGameCard(mode, mode.id === 'survival'))}</div>
        </section>

        <section className="play-banner">
          <div><span className="eyebrow">YOUR ISLAND IS WAITING</span><h2>One more turn?<br /><em>Always.</em></h2><p>Build your island one clever decision at a time.</p><button className="button button-light" onClick={() => openMode(MODES[0])}>Meet Island Survival <span>→</span></button></div>
          <div className="banner-art"><div className="banner-moon">☾</div><div className="banner-island">🏝️</div><span className="banner-star star-a">✦</span><span className="banner-star star-b">✧</span><span className="banner-caption">A QUIETER KIND OF ADVENTURE</span></div>
        </section>

        <section className="section-block home-score">
          <div className="section-heading">
            <div><span className="eyebrow">YOUR LOCAL SCOREBOARD</span><h2>Little wins, <em>kept close.</em></h2></div>
            <button className="text-link" onClick={() => setScreen('leaderboard')}>Full leaderboard <span>→</span></button>
          </div>
          <div className="score-preview">
            <div className="score-feature"><div className="score-trophy">🏆</div><div><span>PERSONAL BEST</span><strong>{topScore ? topScore.score : '—'}</strong><small>{topScore ? `${topScore.mode} · ${topScore.player}` : 'Play a round to set your first record'}</small></div></div>
            <div className="score-list">
              {leaderboard.length ? leaderboard.slice(0, 3).map((score, index) => (
                <div className="score-line" key={`${score.mode}-${score.date}-${index}`}><span className="score-rank">0{index + 1}</span><b>{score.player}</b><span>{score.mode}</span><strong>{score.score}</strong></div>
              )) : <p className="empty-state">Your first score is one game away.</p>}
            </div>
          </div>
        </section>
      </>
    );
  }

  function renderExplore() {
    const genres = ['All games', 'Strategy', 'Arcade', 'Puzzle'];
    return (
      <section className="page-section">
        <div className="page-intro"><span className="eyebrow">THE ARCADE</span><h1>Pick a world.<br /><em>Make it yours.</em></h1><p>Three small adventures, each with its own rhythm. There’s no wrong place to start.</p></div>
        <div className="filter-row" role="group" aria-label="Filter games by genre">
          {genres.map((genre) => <button key={genre} className={genreFilter === genre ? 'filter-chip selected' : 'filter-chip'} onClick={() => setGenreFilter(genre)}>{genre}</button>)}
          <span className="filter-count">{filteredModes.length} {filteredModes.length === 1 ? 'game' : 'games'}</span>
        </div>
        <div className="games-grid explore-grid">{filteredModes.map((mode) => renderGameCard(mode))}</div>
        <div className="explore-note"><span>✦</span><p><b>Made for a little break.</b> Your scores stay in this browser on this device.</p></div>
      </section>
    );
  }

  function renderDetail() {
    return (
      <section className="page-section detail-page">
        <button className="back-link" onClick={() => setScreen('explore')}>← Back to all games</button>
        <div className={`detail-hero ${selectedMode.color}`}>
          <div className="detail-copy"><span className="genre-pill">{selectedMode.genre}</span><span className="eyebrow">A TIDEFALL ARCADE ORIGINAL</span><h1>{selectedMode.name}<br /><em>starts here.</em></h1><p>{selectedMode.description}</p><div className="detail-stats"><span><small>PACE</small><b>{selectedMode.duration}</b></span><span><small>FEEL</small><b>{selectedMode.difficulty}</b></span><span><small>BEST FOR</small><b>{selectedMode.best}</b></span></div><button className="button button-primary" onClick={() => beginGame(selectedMode)}>Play this game <span>→</span></button></div>
          <div className="detail-art" aria-hidden="true"><div className="detail-glow" /><span>{selectedMode.icon}</span><i className="detail-spark spark-one">✦</i><i className="detail-spark spark-two">✧</i></div>
        </div>
        <div className="detail-lower">
          <div className="how-card"><span className="eyebrow">THE QUICK GUIDE</span><h2>Easy to start.<br /><em>Fun to master.</em></h2><ol>{selectedMode.guide.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol></div>
          <aside className="detail-aside"><div className="tip-card"><span>✦</span><small>GOOD TO KNOW</small><p>{selectedMode.best}</p></div><div className="tip-card alt"><span>◷</span><small>YOUR PROGRESS</small><p>Your scores are saved locally in this browser. No account needed.</p></div></aside>
        </div>
      </section>
    );
  }

  function renderLeaderboard() {
    return (
      <section className="page-section">
        <div className="page-intro"><span className="eyebrow">THE LOCAL LEADERBOARD</span><h1>Every score tells<br /><em>a little story.</em></h1><p>Just your records, saved on this device. Chase a new personal best whenever you like.</p></div>
        <div className="leaderboard-card">
          <div className="leaderboard-head"><div><span className="eyebrow">PLAYER RECORDS</span><h2>Top scores</h2></div><span className="local-badge"><i /> SAVED ON THIS DEVICE</span></div>
          {leaderboard.length ? <div className="leaderboard-table"><div className="leaderboard-row table-labels"><span>RANK</span><span>PLAYER</span><span>GAME</span><span>DATE</span><span>SCORE</span></div>{leaderboard.map((score, index) => <div className="leaderboard-row" key={`${score.mode}-${score.date}-${index}`}><span className={`table-rank rank-${index + 1}`}>{index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${index + 1}`}</span><b>{score.player}</b><span>{score.mode}</span><span>{score.date}</span><strong>{score.score}</strong></div>)}</div> : <div className="leaderboard-empty"><div>🫧</div><h3>No scores on the board yet.</h3><p>Play any game and your first record will show up here.</p><button className="button button-primary" onClick={() => setScreen('explore')}>Find a game <span>→</span></button></div>}
          <p className="privacy-note">Scores stay in your browser’s local storage; they aren’t uploaded or shared.</p>
        </div>
      </section>
    );
  }

  function renderProfile() {
    const bestScore = leaderboard[0];
    const scoreCount = scores.length;
    return (
      <section className="page-section profile-page">
        <div className="page-intro"><span className="eyebrow">YOUR CORNER OF THE OCEAN</span><h1>Hi there, <em>{player.trim() || 'Player'}.</em></h1><p>Your little home for player details, progress, and preferences.</p></div>
        <div className="profile-layout">
          <div className="profile-card">
            <div className="profile-avatar">{(player.trim() || 'P').slice(0, 1).toUpperCase()}</div><span className="eyebrow">PLAYER PROFILE</span>
            <label htmlFor="player-name">What should we call you?</label><input id="player-name" value={player} maxLength={18} onChange={(event) => { setPlayer(event.target.value); localStorage.setItem('tidefall-player', event.target.value); }} />
            <small>Only saved in this browser. No sign-in required.</small>
            <div className="profile-preference"><span><b>Color theme</b><small>Choose the look that feels right</small></span><button className="theme-choice" onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}>{theme === 'light' ? '☀ Light' : '☾ Dark'} <span>↔</span></button></div>
          </div>
          <div className="profile-stats">
            <div className="stat-card"><span>GAMES PLAYED</span><strong>{scoreCount}</strong><small>saved rounds</small></div>
            <div className="stat-card"><span>PERSONAL BEST</span><strong>{bestScore ? bestScore.score : '—'}</strong><small>{bestScore ? bestScore.mode : 'No score yet'}</small></div>
            <div className="profile-history"><div className="history-head"><span className="eyebrow">RECENT SCORES</span><button className="text-link" onClick={() => setScreen('leaderboard')}>View all →</button></div>{scores.length ? [...scores].slice(-4).reverse().map((score, index) => <div className="history-row" key={`${score.date}-${score.mode}-${index}`}><span className="history-icon">{MODES.find((mode) => mode.name === score.mode)?.icon || '✦'}</span><b>{score.mode}</b><span>{score.date}</span><strong>{score.score}</strong></div>) : <p className="empty-state">Your first high score is just around the corner.</p>}</div>
          </div>
        </div>
      </section>
    );
  }

  function renderRushGame() {
    const fish = ['🐠', '🐟', '🦈', '🪼', '🐡', '🦀', '🐬', '🐙'];
    return (
      <div className="play-page">
        <button className="back-link" onClick={() => setDialog({ title: 'Leave this round?', message: 'Your current round score won’t be saved if you leave now.', confirm: () => { setDialog(null); returnHome(); } })}>← Leave game</button>
        <section className="play-card rush-play">
          <div className="play-topline"><span className="genre-pill">ARCADE · QUICK REFLEXES</span><span className={`game-state ${rushStatus}`}>{rushStatus === 'playing' ? '● ROUND LIVE' : rushStatus === 'paused' ? 'Ⅱ PAUSED' : rushStatus === 'done' ? '✓ ROUND COMPLETE' : 'READY WHEN YOU ARE'}</span></div>
          <div className="play-title-row"><div><span className="eyebrow">REEF RUSH</span><h1>Catch a little <em>momentum.</em></h1><p>Tap the sea creatures to catch them. Watch out for the jellyfish.</p></div><div className="score-counters"><div><small>TIME LEFT</small><strong className={rushTime < 8 ? 'urgent' : ''}>{String(rushTime).padStart(2, '0')}<small>s</small></strong></div><div><small>YOUR SCORE</small><strong>{rushScore}</strong></div></div></div>
          {rushStatus === 'done' ? <div className="round-result"><div>🌟</div><h2>That was a splash.</h2><p>You scored <b>{rushScore}</b> points. It’s saved to your local leaderboard.</p><button className="button button-primary" onClick={startRushAgain}>Play another round <span>↻</span></button><button className="button button-quiet" onClick={returnHome}>Back to the arcade</button></div> : <><div className={`reef-playfield ${rushStatus !== 'playing' ? 'is-paused' : ''}`}><div className="reef-decoration decor-a">🪸</div><div className="reef-decoration decor-b">🫧</div><div className="reef-targets">{fish.map((creature, index) => <button key={`${creature}-${index}`} className={`reef-target target-${index}`} onClick={() => catchFish(creature)} disabled={rushStatus !== 'playing'} aria-label={`Catch ${creature}, ${creature === '🪼' ? 'minus 3 points' : creature === '🦈' ? '5 points' : creature === '🐡' ? '3 points' : '2 points'}`}>{creature}<small>{creature === '🪼' ? '−3' : creature === '🦈' ? '+5' : creature === '🐡' ? '+3' : '+2'}</small></button>)}</div>{rushStatus === 'ready' && <div className="pause-overlay"><span>Ready to dive in?</span><button className="button button-primary" onClick={() => setRushStatus('playing')}>Start round <span>→</span></button></div>}{rushStatus === 'paused' && <div className="pause-overlay"><span>Take your time.</span><button className="button button-primary" onClick={() => setRushStatus('playing')}>Resume round <span>→</span></button></div>}</div><div className="play-controls"><span>🐠 +2 &nbsp; 🐡 +3 &nbsp; 🦈 +5 &nbsp; 🪼 −3</span><button className="subtle-button" onClick={() => setRushStatus((current) => current === 'playing' ? 'paused' : 'playing')} disabled={rushStatus === 'done'}>{rushStatus === 'playing' ? 'Ⅱ Pause' : '▶ Resume'}</button></div></>}
        </section>
      </div>
    );
  }

  function renderMemoryGame() {
    const finished = matched.length === memory.length && memory.length > 0;
    return (
      <div className="play-page">
        <button className="back-link" onClick={() => setDialog({ title: 'Leave this puzzle?', message: 'Your progress on this board will be lost if you leave now.', confirm: () => { setDialog(null); returnHome(); } })}>← Leave game</button>
        <section className="play-card memory-play">
          <div className="play-topline"><span className="genre-pill">PUZZLE · EASY TO LEARN</span><span className="game-state">{finished ? '✓ PUZZLE COMPLETE' : '✦ FIND THE PAIRS'}</span></div>
          <div className="play-title-row"><div><span className="eyebrow">LIGHTHOUSE MEMORY</span><h1>Find your way <em>back.</em></h1><p>Turn over two tidepool tiles. Keep the matches in mind.</p></div><div className="score-counters"><div><small>TURNS</small><strong>{String(memoryTurns).padStart(2, '0')}</strong></div><div><small>MATCHES</small><strong>{matched.length / 2}<small>/ 6</small></strong></div></div></div>
          {finished ? <div className="round-result"><div>🗼</div><h2>Every light found.</h2><p>You finished in <b>{memoryTurns} turns</b>. That’s a score of {Math.max(0, 100 - memoryTurns * 5)}.</p><button className="button button-primary" onClick={() => { recordScore('Lighthouse Memory', Math.max(0, 100 - memoryTurns * 5)); setScreen('leaderboard'); }}>Save score & finish <span>→</span></button></div> : <div className="memory-board">{memory.map((symbol, index) => <button key={index} className={`memory-tile ${matched.includes(index) ? 'matched' : ''} ${memoryOpen.includes(index) ? 'revealed' : ''}`} onClick={() => pickMemoryCard(index)} aria-label={matched.includes(index) || memoryOpen.includes(index) ? `Tile ${index + 1}: ${symbol}` : `Reveal tile ${index + 1}`} aria-pressed={matched.includes(index) || memoryOpen.includes(index)}>{matched.includes(index) || memoryOpen.includes(index) ? symbol : <span>✦</span>}</button>)}</div>}
          <div className="play-controls"><span>Take a breath between turns. There’s no timer.</span><button className="subtle-button" onClick={() => beginGame(MODES[2])}>↻ New board</button></div>
        </section>
      </div>
    );
  }

  function renderSurvivalGame() {
    const resources = [['wood', '🪵', 'Wood'], ['fish', '🐟', 'Fish'], ['stone', '🪨', 'Stone'], ['coins', '🪙', 'Coins']];
    const unlocked = (id) => !BUILDINGS[id].unlock || game.level >= BUILDINGS[id].unlock;
    const gameScore = game.score + game.day * 10 + game.level * 25;
    return (
      <div className="island-page">
        <div className="island-toolbar"><button className="back-link" onClick={() => setDialog({ title: 'Leave your island?', message: 'Your current island is saved in this browser. You can continue it another time.', confirm: () => { setDialog(null); returnHome(); } })}>← Arcade</button><div className="island-brand"><span>✦</span> ISLAND SURVIVAL</div><button className="subtle-button" onClick={resetIsland}>↻ New island</button></div>
        <div className="island-dashboard">
          <section className="island-main">
            <div className="island-heading"><div><span className="eyebrow">DAY {game.day} · ISLAND LEVEL {game.level}</span><h1>Build your <em>sanctuary.</em></h1><p>Make the most of every hex. The tide won’t wait.</p></div><div className="island-score"><span>LEGACY SCORE</span><strong>{game.score}</strong></div></div>
            <div className="resource-cards"><div className="resource-card tide-resource"><span>🌊</span><div><small>RISING TIDE</small><b>{game.tide} <i>/ 6</i></b><div className="tide-track"><i style={{ width: `${Math.min(100, game.tide / 6 * 100)}%` }} /></div></div></div>{resources.map(([key, icon, label]) => <div className="resource-card" key={key}><span>{icon}</span><div><small>{label.toUpperCase()}</small><b>{game.resources[key]} <i>{production[key] >= 0 ? '+' : ''}{production[key]}/d</i></b></div></div>)}</div>
            <div className="island-map-card"><div className="map-card-head"><div><span className="eyebrow">YOUR FRONTIER</span><h2>The Last Sea</h2></div><span className="map-legend">⌖ Select a tile to build</span></div><div className="island-map"><div className="map-sun" /><div className="hex-grid">{HEXES.map((tile) => {
              const key = hexKey(tile.q, tile.r);
              const building = game.buildings[key];
              const flooded = isFlooded(tile);
              const col = 2 * tile.q + tile.r + 7;
              return <button key={key} className={`hex-tile ${flooded ? 'flooded' : ''} ${building ? 'built' : ''}`} style={{ gridColumn: col, gridRow: tile.r + 4 }} onClick={() => buildOnTile(tile)} disabled={flooded || Boolean(building) || game.gameOver} aria-label={`${building ? BUILDINGS[building.type].name : flooded ? 'Flooded tile' : 'Open island tile'} at ${key}`}>{building ? BUILDINGS[building.type].icon : flooded ? '🌊' : '✦'}</button>;
            })}</div><div className="map-weather">☀ CALM SEAS <i>·</i> WIND NW</div></div><div className="map-footer"><span>🏗 {builtCount} structures</span><span>🛡 {game.protection} tide protection</span><span>⭐ Level {game.level} · {game.xp}/{xpFor(game.level)} XP</span></div></div>
            <div className="builder-card"><div className="builder-head"><div><span className="eyebrow">BUILD YOUR ISLAND</span><h2>Choose a structure</h2></div><span>Tap a card, then choose a tile</span></div><div className="building-list">{Object.entries(BUILDINGS).map(([id, building]) => <button key={id} className={`building-option ${buildingPick === id ? 'selected' : ''} ${!unlocked(id) ? 'locked' : ''}`} onClick={() => { setBuildingPick(id); if (!unlocked(id)) showNotice(`Reach level ${building.unlock} to unlock this.`); }} aria-pressed={buildingPick === id}><span className="building-emoji">{building.icon}</span><span className="building-description"><b>{building.name}{!unlocked(id) && <i>LV {building.unlock}</i>}</b><small>{building.desc}</small><span className="building-cost">{Object.entries(building.cost).map(([resource, amount]) => `${({ wood: '🪵', fish: '🐟', stone: '🪨', coins: '🪙' })[resource]} ${amount}`).join('  ')}</span></span></button>)}</div></div>
          </section>
          <aside className="island-side">
            <div className="island-level-card"><div className="level-circle">{game.level}</div><div><small>ISLAND KEEPER</small><h3>Level {game.level}</h3><span>{game.xp} / {xpFor(game.level)} XP</span></div><div className="xp-line"><i style={{ width: `${levelProgress}%` }} /></div></div>
            <div className="island-action-card"><span className="eyebrow">{game.gameOver ? 'RUN COMPLETE' : 'DAILY CYCLE'}</span><h3>{game.gameOver ? 'The ocean reclaimed your island.' : `Day ${game.day} · Planning`}</h3><p>{game.gameOver ? `Your legacy score is ${gameScore}. Start another island and try a new strategy.` : 'Gather resources, build defenses, then see what the dusk brings.'}</p><button className="button button-primary full-button" onClick={() => game.gameOver ? (recordScore('Island Survival', gameScore), setScreen('leaderboard')) : endIslandDay()} disabled={Boolean(game.event) && !game.gameOver}>{game.gameOver ? 'Save run score' : 'End day & collect'} <span>→</span></button>{game.gameOver && <button className="subtle-button full-button" onClick={() => { setGame(freshIsland()); setClaimed([]); }}>Start a new island</button>}</div>
            <div className="quest-card"><div className="side-card-head"><div><span className="eyebrow">SMALL WINS</span><h3>Island missions</h3></div><span>{QUESTS.filter((quest) => quest.test(game)).length}/{QUESTS.length}</span></div>{QUESTS.map((quest) => { const done = quest.test(game); const wasClaimed = claimed.includes(quest.id); const value = quest.id === 'build3' ? Math.min(3, builtCount) : quest.id === 'grove' ? Math.min(2, buildings.filter((building) => building.type === 'grove').length) : Math.min(5, game.day); return <div className="quest-line" key={quest.id}><div className="quest-line-head"><span className={wasClaimed ? 'quest-check claimed' : done ? 'quest-check done' : 'quest-check'}>{wasClaimed ? '✓' : done ? '✦' : '○'}</span><span><b>{quest.title}</b><small>{quest.desc}</small></span>{done && !wasClaimed && <button onClick={() => claimQuest(quest)}>Claim</button>}</div><div className="quest-progress"><i style={{ width: `${value / quest.target * 100}%` }} /></div><small className="quest-reward">{quest.reward}{wasClaimed ? ' · claimed' : ''}</small></div>; })}</div>
            <div className="encounter-card"><div className="side-card-head"><div><span className="eyebrow">DUSK ENCOUNTER</span><h3>{game.event ? game.event.name : 'The horizon is quiet'}</h3></div><span>{game.event ? 'CHOICE' : 'WAITING'}</span></div>{game.event ? <><div className="encounter-icon">{game.event.icon}</div><p>{game.event.text}</p><div className="choice-list">{game.event.choices.map((choice) => <button key={choice.label} onClick={() => resolveEvent(choice)} disabled={choice.disabled?.(game)}>{choice.label}<span>→</span></button>)}</div></> : <p>End the day to reveal a new encounter. Every choice shapes your island.</p>}</div>
            <div className="chronicle-card"><div className="side-card-head"><div><span className="eyebrow">RECENT NOTES</span><h3>Island chronicle</h3></div></div>{game.log.map((line, index) => <p key={`${line}-${index}`}><i />{line}</p>)}</div>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className={`app theme-${theme}`}>
      <div className="site-shell">
        {renderHeader()}
        <main>
          {screen === 'home' && renderHome()}
          {screen === 'explore' && renderExplore()}
          {screen === 'detail' && renderDetail()}
          {screen === 'leaderboard' && renderLeaderboard()}
          {screen === 'profile' && renderProfile()}
          {screen === 'game' && selectedMode.id === 'rush' && renderRushGame()}
          {screen === 'game' && selectedMode.id === 'memory' && renderMemoryGame()}
          {screen === 'game' && selectedMode.id === 'survival' && renderSurvivalGame()}
        </main>
        {screen !== 'game' && <footer className="site-footer"><button className="brand footer-brand" onClick={returnHome}><span className="brand-mark">✦</span><span className="brand-copy"><strong>tidefall</strong><small>ARCADE</small></span></button><span>Little adventures for the in-between moments.</span><span>© TIDEFALL ARCADE</span></footer>}
      </div>
      {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification">×</button></div>}
      {dialog && <div className="dialog-backdrop" role="presentation"><section className="dialog-card" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><span className="eyebrow">A QUICK CHECK-IN</span><h2 id="dialog-title">{dialog.title}</h2><p>{dialog.message}</p><div className="dialog-actions"><button className="button button-quiet" onClick={() => setDialog(null)}>Stay here</button><button className="button button-primary" onClick={dialog.confirm}>Continue <span>→</span></button></div></section></div>}
    </div>
  );
}

export default App;

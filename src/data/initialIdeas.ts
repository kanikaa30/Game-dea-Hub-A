import { GameIdea } from '../types';

const today = new Date();

const daysAgo = (amount: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() - amount);
  return date.toISOString();
};

export const initialIdeas: GameIdea[] = [
  {
    id: 'echo-rift-odyssey',
    title: 'Echo Rift Odyssey',
    summary: 'A cooperative puzzle adventure where players manipulate sound waves to reshape surreal environments.',
    genre: 'Puzzle Adventure',
    difficulty: 'Moderate',
    gameplay: 'Players explore floating archipelagos of fragmented memories, tuning sound frequencies to activate ancient mechanisms and reveal hidden pathways.',
    uniqueFeatures: [
      'Dynamic sound-based puzzles that respond to real-time player input',
      'Drop-in/drop-out online co-op with asymmetrical roles',
      'Reactive soundtrack that evolves with puzzle states'
    ],
    audience: 'Players who enjoy narrative-rich cooperative puzzle experiences and immersive audio design.',
    artStyle: 'Dreamlike watercolor environments with volumetric lighting and holographic UI elements.',
    inspiration: ['The Witness', 'Journey', 'Sound Shapes'],
    platforms: ['PC', 'PlayStation', 'Xbox'],
    tags: ['Co-op', 'Audio Mechanics', 'Exploration'],
    createdAt: daysAgo(6)
  },
  {
    id: 'nebula-nomads',
    title: 'Nebula Nomads',
    summary: 'A roguelite space trader where players chart shifting constellations while balancing diplomacy and daring heists.',
    genre: 'Space Roguelite',
    difficulty: 'Hardcore',
    gameplay: 'Each run generates a living star map, tasking players with negotiating with alien factions, orchestrating stealth raids, and expanding their caravan fleet.',
    uniqueFeatures: [
      'Procedurally evolving star systems influenced by player decisions',
      'Modular flagship customization with crew synergy bonuses',
      'Turn-based heist planning blended with real-time execution'
    ],
    audience: 'Strategy fans who love emergent storytelling and high stakes decision-making.',
    artStyle: 'Synthwave-inspired cosmic vistas with neon UI and parallax constellations.',
    inspiration: ['FTL', 'Into the Breach', 'Cowboy Bebop'],
    platforms: ['PC'],
    tags: ['Strategy', 'Roguelite', 'Sci-Fi'],
    createdAt: daysAgo(12)
  },
  {
    id: 'verdant-threads',
    title: 'Verdant Threads',
    summary: 'A community sim where players weave living tapestries that reshape the ecosystem of a suspended sky archipelago.',
    genre: 'Creative Sandbox',
    difficulty: 'Casual',
    gameplay: 'Players cultivate bioluminescent flora, craft habitats for windborne creatures, and collaborate to unlock floating biomes through shared artistry.',
    uniqueFeatures: [
      'Persistent online hub where community art influences the environment',
      'AI-assisted pattern editor that animates player designs into wildlife behaviors',
      'Seasonal events with cooperative world goals'
    ],
    audience: 'Cozy gamers who enjoy creative expression, gentle progression, and social collaboration.',
    artStyle: 'Soft pastel palettes with intricate textile-inspired textures and gliding camera shots.',
    inspiration: ['Animal Crossing', 'Sky: Children of the Light', 'Sable'],
    platforms: ['Nintendo Switch', 'PC'],
    tags: ['Cozy', 'Creative', 'Multiplayer'],
    createdAt: daysAgo(3)
  },
  {
    id: 'quantum-canteen',
    title: 'Quantum Canteen',
    summary: 'A time-bending cooking sim where chefs juggle parallel timelines to serve paradox-proof cuisine.',
    genre: 'Simulation',
    difficulty: 'Moderate',
    gameplay: 'Players orchestrate a kitchen that operates across branching timelines, freezing, rewinding, and splicing events to perfect multi-course meals.',
    uniqueFeatures: [
      'Timeline editor that lets players splice moments to chain complex recipes',
      'Narrative arcs with eccentric time-traveling patrons',
      'Competitive leaderboard with daily paradox challenges'
    ],
    audience: 'Fans of fast-paced management games with quirky storytelling twists.',
    artStyle: 'Retro-futuristic diners blended with glitch-art time distortions.',
    inspiration: ['Overcooked', 'Cook, Serve, Delicious!', 'Loki'],
    platforms: ['PC', 'PlayStation'],
    tags: ['Time Manipulation', 'Management', 'Solo/Co-op'],
    createdAt: daysAgo(9)
  },
  {
    id: 'luminous-lagoon',
    title: 'Luminous Lagoon',
    summary: 'An underwater exploration RPG where players befriend bioluminescent creatures to restore balance to a coral megastructure.',
    genre: 'Exploration RPG',
    difficulty: 'Casual',
    gameplay: 'Dive through layered reef districts, unlock creature bonds through rhythm-based interactions, and rejuvenate habitats via environmental puzzles.',
    uniqueFeatures: [
      'Bond-building minigames that unlock traversal abilities',
      'Dynamic day-night cycles affecting creature behaviors',
      'Narrative quests tied to ecological restoration'
    ],
    audience: 'Players seeking a relaxing yet purposeful exploration experience with light RPG elements.',
    artStyle: 'Glowing underwater landscapes with painterly particle effects.',
    inspiration: ['ABZÛ', 'Subnautica', 'Ori and the Blind Forest'],
    platforms: ['PC', 'Xbox', 'PlayStation'],
    tags: ['Exploration', 'Narrative', 'Relaxing'],
    createdAt: daysAgo(15)
  },
  {
    id: 'mythic-melody-tactics',
    title: 'Mythic Melody Tactics',
    summary: 'A tactical RPG where combat abilities are orchestrated through musical compositions tied to ancient mythic instruments.',
    genre: 'Tactical RPG',
    difficulty: 'Hardcore',
    gameplay: 'Compose battle symphonies that deploy units, trigger battlefield transformations, and chain harmonies for finishers.',
    uniqueFeatures: [
      'Adaptive soundtrack that reflects strategic choices',
      'Instrument crafting system that unlocks advanced note patterns',
      'Seasonal competitive leagues featuring rotating mythic relics'
    ],
    audience: 'Players who love deep tactical layers and musical experimentation.',
    artStyle: 'High-fantasy meets modern concert aesthetics with animated score sheets.',
    inspiration: ['Fire Emblem', 'Crypt of the NecroDancer', 'Octopath Traveler'],
    platforms: ['PC', 'PlayStation', 'Switch'],
    tags: ['Strategy', 'Music', 'Competitive'],
    createdAt: daysAgo(21)
  }
];

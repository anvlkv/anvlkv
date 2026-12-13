// Curated profile content — the single source of truth on the page.
// Authored from docs/INVENTORY.md; do not enumerate here, only what signals.

export interface ProfileLink {
  label: string;
  url: string;
}

export interface Lens {
  id: string;
  label: string;
  /** Blog tags that make an entry relevant to this frame. */
  tags: string[];
}

export type Provenance = 'agent' | 'ai' | 'hand';

/** How a project was produced — shown as a small tag so the disclosure is true. */
export const PROVENANCE_LABEL: Record<Provenance, string> = {
  agent: 'agent-coded',
  ai: 'AI-assisted',
  hand: 'by hand',
};

/** A project he owns, with an optional provenance label. */
export interface Item {
  name: string;
  url: string;
  note: string;
  provenance?: Provenance;
}

export interface Direction {
  id: string;
  title: string;
  /** The lane's owned projects — each renders as a card. */
  projects: Item[];
  /** Per-lens framing line — swaps when the perspective changes. */
  summary: Record<string, string>;
}

export interface Quote {
  text: string;
  source: string;
}

export interface Profile {
  name: string;
  login: string;
  bio: string;
  /** Per-lens line for the hero — a quote, not first-person copy. */
  quotes: Record<string, Quote>;
  /** A personal line under the quote, replacing the old provenance note. */
  aside: string;
  tagline: string;
  links: ProfileLink[];
}

export const lenses: Lens[] = [
  { id: 'hiring', label: 'Teams', tags: ['team', 'teams', 'collaboration', 'process', 'testing', 'ci'] },
  { id: 'audio', label: 'Audio', tags: ['audio', 'dsp'] },
  { id: 'rust', label: 'Rust', tags: ['rust'] },
  { id: 'product', label: 'Product', tags: ['product', 'design', 'ux', 'accessibility'] },
];

export const profile: Profile = {
  name: 'anvlkv',
  login: 'anvlkv',
  bio: 'Software from idea to shared code — by hand and by agent.',
  quotes: {
    hiring: { text: '“Happiness is only real when shared.”', source: 'Christopher McCandless' },
    audio: { text: '“Where words fail, music speaks.”', source: 'Hans Christian Andersen' },
    rust: { text: '“Simplicity is prerequisite for reliability.”', source: 'Edsger W. Dijkstra' },
    product: { text: '“The best interface is no interface.”', source: 'Golden Krishna' },
  },
  aside: 'An ever-evolving prototype — fitted, never finished.',
  tagline: "If it's not changing, it's dead.™",
  links: [
    { label: 'GitHub', url: 'https://github.com/anvlkv' },
    { label: 'crates.io', url: 'https://crates.io/users/anvlkv' },
  ],
};

export const directions: Direction[] = [
  {
    id: 'audio',
    title: 'Audio / DSP',
    projects: [
      { name: 'hey-listen', url: 'https://github.com/anvlkv/hey-listen', note: 'Tauri 2 · Solid · Rust · Astro', provenance: 'agent' },
      { name: 'insta-fun', url: 'https://github.com/anvlkv/insta-fun', note: 'audible WAV snapshot tests', provenance: 'ai' },
    ],
    summary: {
      hiring: 'An audio workbench, tested end to end and shipped with CI.',
      audio: 'Analysis and DSP tooling, plus snapshot-tested audio units.',
      rust: 'A Rust core with a Tauri/Solid interface.',
      product: 'A workbench people actually run.',
    },
  },
  {
    id: 'rust',
    title: 'Rust (systems)',
    projects: [
      { name: 'acknowledgements', url: 'https://github.com/anvlkv/acknowledgements', note: 'credits the people behind your deps', provenance: 'hand' },
      { name: 'u-num-it', url: 'https://github.com/anvlkv/u-num-it', note: 'typenum proc-macro', provenance: 'ai' },
    ],
    summary: {
      hiring: 'Two published crates, each CI-tested.',
      audio: 'Crates the audio work is built on.',
      rust: 'Proc macros and a CLI.',
      product: 'Tools other developers install.',
    },
  },
  {
    id: 'crossplatform',
    title: 'Cross-platform + UX',
    projects: [
      { name: 'blockly-games-offline', url: 'https://github.com/anvlkv/blockly-games-offline', note: 'Tauri wrapper', provenance: 'hand' },
      { name: 'red-siren', url: 'https://github.com/anvlkv/red-siren', note: 'Crux core, native shells', provenance: 'hand' },
      { name: 'ya-ya', url: 'https://github.com/anvlkv/ya-ya', note: 'Firefox extension', provenance: 'hand' },
      { name: '1-new-message', url: 'https://github.com/anvlkv/1-new-message', note: 'VS Code extension', provenance: 'hand' },
      { name: 'MechanicalMonk', url: 'https://github.com/anvlkv/MechanicalMonk', note: 'watchOS app', provenance: 'hand' },
    ],
    summary: {
      hiring: 'Desktop, editor, browser, watch — shipped surfaces.',
      audio: 'red-siren: a cross-platform chime on Crux.',
      rust: 'A Crux core with Android and iOS shells.',
      product: 'Offline-first, accessibility-first apps.',
    },
  },
];

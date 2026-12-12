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

/** An upstream repo he contributed to — named, not detailed. */
export interface Ref {
  name: string;
  url: string;
}

export interface Direction {
  id: string;
  title: string;
  anchor: Item;
  own: Item[];
  contributed: Ref[];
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
  bio: 'Enthusiast, experimenter, and open-source believer.',
  quotes: {
    hiring: { text: '“Happiness is only real when shared.”', source: 'Christopher McCandless' },
    audio: { text: '“Where words fail, music speaks.”', source: 'Hans Christian Andersen' },
    rust: { text: '“Simplicity is prerequisite for reliability.”', source: 'Edsger W. Dijkstra' },
    product: { text: '“The best interface is no interface.”', source: 'Golden Krishna' },
  },
  aside: 'Happiest when something small works exactly as it should.',
  tagline: 'Still exploring, still building.',
  links: [
    { label: 'GitHub', url: 'https://github.com/anvlkv' },
    { label: 'crates.io', url: 'https://crates.io/users/anvlkv' },
  ],
};

export const directions: Direction[] = [
  {
    id: 'audio',
    title: 'Audio / DSP',
    anchor: { name: 'hey-listen', url: 'https://github.com/anvlkv/hey-listen', note: 'Tauri 2 · Solid · Rust · Astro', provenance: 'agent' },
    own: [],
    contributed: [
      { name: 'libpd', url: 'https://github.com/libpd/libpd' },
      { name: 'libpd-rs', url: 'https://github.com/alisomay/libpd-rs' },
      { name: 'cpal', url: 'https://github.com/RustAudio/cpal' },
    ],
    summary: {
      hiring: 'An audio workbench, tested end to end and shipped with CI.',
      audio: 'Analysis and DSP tooling, plus fixes inside libpd.',
      rust: 'A Rust core with a Tauri/Solid interface.',
      product: 'A workbench people actually run.',
    },
  },
  {
    id: 'rust',
    title: 'Rust (systems)',
    anchor: { name: 'insta-fun', url: 'https://github.com/anvlkv/insta-fun', note: 'audible WAV snapshot tests', provenance: 'ai' },
    own: [
      { name: 'u-num-it', url: 'https://github.com/anvlkv/u-num-it', note: 'typenum proc-macro', provenance: 'ai' },
      { name: 'acknowledgements', url: 'https://github.com/anvlkv/acknowledgements', note: 'credits the people behind your deps', provenance: 'hand' },
    ],
    contributed: [
      { name: 'bevy_life', url: 'https://github.com/ManevilleF/bevy_life' },
      { name: 'crux', url: 'https://github.com/redbadger/crux' },
    ],
    summary: {
      hiring: 'Three published crates, each CI-tested.',
      audio: 'Snapshot tests for FunDSP audio units.',
      rust: 'Proc macros, snapshot tests, and a CLI.',
      product: 'Tools other developers install.',
    },
  },
  {
    id: 'crossplatform',
    title: 'Cross-platform + UX',
    anchor: { name: 'blockly-games-offline', url: 'https://github.com/anvlkv/blockly-games-offline', note: 'Tauri wrapper', provenance: 'hand' },
    own: [
      { name: 'red-siren', url: 'https://github.com/anvlkv/red-siren', note: 'Crux core, native shells', provenance: 'hand' },
      { name: 'ya-ya', url: 'https://github.com/anvlkv/ya-ya', note: 'Firefox extension', provenance: 'hand' },
      { name: '1-new-message', url: 'https://github.com/anvlkv/1-new-message', note: 'VS Code extension', provenance: 'hand' },
      { name: 'MechanicalMonk', url: 'https://github.com/anvlkv/MechanicalMonk', note: 'watchOS app', provenance: 'hand' },
    ],
    contributed: [],
    summary: {
      hiring: 'Desktop, editor, browser, watch — shipped surfaces.',
      audio: 'red-siren: a cross-platform chime on Crux.',
      rust: 'A Crux core with Android and iOS shells.',
      product: 'Offline-first, accessibility-first apps.',
    },
  },
  {
    id: 'opensource',
    title: 'Open source',
    anchor: { name: '29 PRs · 22 repos', url: 'https://github.com/anvlkv', note: '2016–2026' },
    own: [],
    contributed: [
      { name: 'DefinitelyTyped', url: 'https://github.com/DefinitelyTyped/DefinitelyTyped' },
      { name: 'getzola/themes', url: 'https://github.com/getzola/themes' },
      { name: 'leptos-rs/book', url: 'https://github.com/leptos-rs/book' },
    ],
    summary: {
      hiring: 'Merged PRs in libpd, crux, bevy_life.',
      audio: 'libpd and cpal, upstream.',
      rust: 'bevy_life, crux, leptos.',
      product: 'Improves the tools others build on.',
    },
  },
];

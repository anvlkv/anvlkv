// Curated profile content — the single source of truth on the page.
// Authored from docs/INVENTORY.md; do not enumerate here, only what signals.

export interface ProfileLink {
  label: string;
  url: string;
}

export interface Lens {
  id: string;
  label: string;
  /** The question a visitor in this lens is really asking. */
  question: string;
}

export interface SupportItem {
  name: string;
  url: string;
  note: string;
}

export interface Direction {
  id: string;
  title: string;
  summary: string;
  anchor: SupportItem;
  support: SupportItem[];
  /** One line per lens id, re-framing this direction for that audience. */
  lensCopy: Record<string, string>;
}

export interface Profile {
  name: string;
  login: string;
  bio: string;
  identity: string;
  disclosure: string;
  about: string;
  links: ProfileLink[];
}

export const lenses: Lens[] = [
  { id: 'hiring', label: 'Hiring / team', question: 'Can they ship and maintain?' },
  { id: 'audio', label: 'Audio peer', question: 'Do they know audio?' },
  { id: 'rust', label: 'Rust engineer', question: 'Idiomatic, published Rust?' },
  { id: 'product', label: 'Product / UX', question: 'Do people use what they make?' },
];

export const profile: Profile = {
  name: 'anvlkv',
  login: 'anvlkv',
  bio: 'Full-stack developer / UX engineer',
  identity: 'I direct software from idea to working, shared code — with AI agents and by hand.',
  disclosure: 'I build with AI agents, with AI assistance, and by hand — and I say which is which.',
  about: 'I ship small, tested things across more domains than I should, and archive my experiments without shame.',
  links: [
    { label: 'GitHub', url: 'https://github.com/anvlkv' },
    { label: 'crates.io', url: 'https://crates.io/users/anvlkv' },
  ],
};

export const directions: Direction[] = [
  {
    id: 'audio',
    title: 'Audio / DSP',
    summary: 'An audio analysis workbench, plus work inside libpd.',
    anchor: { name: 'hey-listen', url: 'https://github.com/anvlkv/hey-listen', note: 'Tauri 2 · Solid · Rust · Astro' },
    support: [
      { name: 'libpd', url: 'https://github.com/libpd/libpd', note: 'input-buffer + Android verbosity' },
      { name: 'libpd-rs', url: 'https://github.com/alisomay/libpd-rs', note: 'build docs' },
      { name: 'cpal', url: 'https://github.com/RustAudio/cpal', note: 'AudioWorklet draft' },
    ],
    lensCopy: {
      hiring: 'Ships a 141k-LOC workbench with 135 test files and CI.',
      audio: 'Worked inside libpd and libpd-rs; knows the audio stack end to end.',
      rust: 'Rust core with a Tauri/Solid UI, typed and tested.',
      product: 'A real tool people run, not a demo.',
    },
  },
  {
    id: 'rust',
    title: 'Rust (systems)',
    summary: 'Published Rust crates and upstream ecosystem work.',
    anchor: { name: 'crates.io', url: 'https://crates.io/users/anvlkv', note: 'insta-fun · u-num-it · acknowledgements' },
    support: [
      { name: 'insta-fun', url: 'https://github.com/anvlkv/insta-fun', note: 'SVG + WAV snapshot testing' },
      { name: 'u-num-it', url: 'https://github.com/anvlkv/u-num-it', note: 'typenum proc-macro' },
      { name: 'acknowledgements', url: 'https://github.com/anvlkv/acknowledgements', note: 'CLI → ACKNOWLEDGEMENTS.md' },
      { name: 'bevy_life', url: 'https://github.com/ManevilleF/bevy_life', note: 'Bevy 0.20 bump' },
      { name: 'crux', url: 'https://github.com/redbadger/crux', note: 'typegen extensions' },
    ],
    lensCopy: {
      hiring: 'Three crates on crates.io, each CI-tested.',
      audio: 'Snapshot testing for FunDSP audio units.',
      rust: 'Proc macros, snapshot testing, a CLI — idiomatic and published.',
      product: 'Tools other developers install.',
    },
  },
  {
    id: 'crossplatform',
    title: 'Cross-platform + UX',
    summary: 'Tauri, Solid and Astro apps that run everywhere.',
    anchor: { name: 'blockly-games-offline', url: 'https://github.com/anvlkv/blockly-games-offline', note: 'Tauri wrapper' },
    support: [
      { name: 'red-siren', url: 'https://github.com/anvlkv/red-siren', note: 'Crux core, native shells' },
      { name: 'ya-ya', url: 'https://github.com/anvlkv/ya-ya', note: 'Firefox extension' },
      { name: '1-new-message', url: 'https://github.com/anvlkv/1-new-message', note: 'VS Code extension' },
      { name: 'MechanicalMonk', url: 'https://github.com/anvlkv/MechanicalMonk', note: 'watchOS app' },
    ],
    lensCopy: {
      hiring: 'Desktop, editor, browser, watch — real shipped surfaces.',
      audio: 'red-siren: a cross-platform chime on Crux.',
      rust: 'Crux Rust core with Android/iOS shells.',
      product: 'Offline-first, accessibility-first, human-centered.',
    },
  },
  {
    id: 'opensource',
    title: 'Open-source citizenship',
    summary: 'A decade of upstream contributions.',
    anchor: { name: '29 PRs · 22 repos', url: 'https://github.com/anvlkv', note: '2016–2026' },
    support: [
      { name: 'DefinitelyTyped', url: 'https://github.com/DefinitelyTyped/DefinitelyTyped', note: '2018' },
      { name: 'getzola/themes', url: 'https://github.com/getzola/themes', note: 'polymathic theme' },
      { name: 'leptos-rs/book', url: 'https://github.com/leptos-rs/book', note: '2024' },
    ],
    lensCopy: {
      hiring: 'Merged PRs in libpd, crux, bevy_life, leptos — maintains upstream.',
      audio: 'libpd, cpal, pd-else — audio upstream.',
      rust: 'Bevy, crux, leptos — the Rust ecosystem.',
      product: 'Improves the tools other makers build on.',
    },
  },
];

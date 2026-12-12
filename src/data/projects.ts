// Projects a blog entry may refer to. Ids are stable slugs used in frontmatter
// (`projects: [hey-listen]`); nothing here is enumerated on the page unless an
// entry names it.
export interface Project {
  id: string;
  name: string;
  url: string;
}

export const projects: Project[] = [
  { id: 'hey-listen', name: 'hey-listen', url: 'https://github.com/anvlkv/hey-listen' },
  { id: 'insta-fun', name: 'insta-fun', url: 'https://github.com/anvlkv/insta-fun' },
  { id: 'u-num-it', name: 'u-num-it', url: 'https://github.com/anvlkv/u-num-it' },
  { id: 'acknowledgements', name: 'acknowledgements', url: 'https://github.com/anvlkv/acknowledgements' },
  { id: 'tauri-solid-stack-tmpl', name: 'tauri-solid-stack-tmpl', url: 'https://github.com/anvlkv/tauri-solid-stack-tmpl' },
  { id: 'blockly-games-offline', name: 'blockly-games-offline', url: 'https://github.com/anvlkv/blockly-games-offline' },
  { id: 'red-siren', name: 'red-siren', url: 'https://github.com/anvlkv/red-siren' },
  { id: 'ya-ya', name: 'ya-ya', url: 'https://github.com/anvlkv/ya-ya' },
  { id: '1-new-message', name: '1-new-message', url: 'https://github.com/anvlkv/1-new-message' },
  { id: 'mechanicalmonk', name: 'MechanicalMonk', url: 'https://github.com/anvlkv/MechanicalMonk' },
  { id: 'polymathic', name: 'polymathic', url: 'https://github.com/anvlkv/polymathic' },
  { id: 'karma-hue-reporter', name: 'karma-hue-reporter', url: 'https://github.com/anvlkv/karma-hue-reporter' },
  { id: 'anvlkv', name: 'this site', url: 'https://github.com/anvlkv/anvlkv' },
];

const byId = new Map(projects.map((project) => [project.id, project]));

/** Fails the build on a typo instead of rendering a silent dead reference. */
export function resolveProjects(ids: string[]): Project[] {
  return ids.map((id) => {
    const project = byId.get(id);
    if (!project) {
      throw new Error(
        `Unknown project id "${id}" in blog frontmatter. Known ids: ${[...byId.keys()].join(', ')}`,
      );
    }
    return project;
  });
}

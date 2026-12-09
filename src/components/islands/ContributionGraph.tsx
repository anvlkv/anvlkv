import { createSignal, For } from 'solid-js';
import type { ContributionDay } from '../../data/profile';

interface Props {
  days: ContributionDay[];
}

const LEVEL_CLASS = ['lvl-0', 'lvl-1', 'lvl-2', 'lvl-3', 'lvl-4'] as const;

/**
 * Contribution heatmap island. Each cell reports its counts on hover, so the
 * component is hydrated with `client:visible` only when it scrolls into view.
 */
export default function ContributionGraph(props: Props) {
  const [hovered, setHovered] = createSignal<ContributionDay | null>(null);

  return (
    <div class="contrib-graph">
      <div class="contrib-grid">
        <For each={props.days}>
          {(day) => (
            <div
              class={`contrib-cell ${LEVEL_CLASS[day.level]}`}
              title={`${day.count} contributions on ${day.date}`}
              onMouseEnter={() => setHovered(day)}
              onMouseLeave={() => setHovered(null)}
            />
          )}
        </For>
      </div>
      <p class="contrib-readout">
        {hovered()
          ? `${hovered()!.count} contributions on ${hovered()!.date}`
          : 'Hover a square for details'}
      </p>
    </div>
  );
}

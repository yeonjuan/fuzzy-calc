import { getPlugins } from "../core/engine";

interface Props {
  onSelectExample: (example: string) => void;
}

export function FeatureList({ onSelectExample }: Props) {
  const plugins = getPlugins();

  return (
    <section aria-label="Supported features" className="flex flex-col gap-4">
      <h2 className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
        Supported features
      </h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {plugins.map((p) => (
          <li
            key={p.id}
            className="bg-white border border-zinc-200 rounded-lg p-4 shadow-sm dark:bg-zinc-900 dark:border-zinc-800 flex flex-col gap-2 min-w-0"
          >
            <h3 className="font-semibold text-sm text-zinc-800 dark:text-zinc-100">{p.name}</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{p.meta.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {p.meta.examples.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => onSelectExample(ex)}
                  title="Try this example"
                  className="font-mono text-xs max-w-full truncate bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                >
                  {ex}
                </button>
              ))}
            </div>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">→ {p.meta.output}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

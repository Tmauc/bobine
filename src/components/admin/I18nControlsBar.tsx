interface I18nControlsBarProps {
  readonly totalCount: number;
  readonly staleCount: number;
  readonly namespaces: readonly { readonly name: string; readonly count: number }[];
  readonly namespace: string;
  readonly staleOnly: boolean;
  readonly filter: string;
  readonly status: { readonly text: string; readonly error: boolean } | null;
  readonly onNamespace: (ns: string) => void;
  readonly onToggleStale: () => void;
  readonly onFilter: (value: string) => void;
}

function pillClass(active: boolean): string {
  const colors = active
    ? "border-[var(--app-ink)] bg-[var(--app-ink)] text-[var(--app-surface)]"
    : "border-[var(--app-line)] bg-[var(--app-bg)] text-[var(--app-muted)] hover:text-[var(--app-ink)]";
  return `min-h-8 cursor-pointer rounded-full border px-3 font-mono text-[11px] transition-colors ${colors}`;
}

export function I18nControlsBar(props: I18nControlsBarProps) {
  return (
    <div className="space-y-3 rounded-xl border border-[var(--app-line-strong)] bg-[var(--app-surface)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <input
            type="search"
            aria-label="Search translation keys and copy"
            value={props.filter}
            onChange={(e) => {
              props.onFilter(e.target.value);
            }}
            placeholder="Search key or copy (e.g. hero., privacy.)..."
            className="min-h-10 w-full max-w-sm rounded-lg border border-[var(--app-line-strong)] bg-[var(--app-bg)] px-3 text-xs focus:border-[var(--app-ink)]"
          />
          {props.staleCount > 0 ? (
            <button
              type="button"
              aria-pressed={props.staleOnly}
              onClick={props.onToggleStale}
              className={`min-h-10 cursor-pointer rounded-lg border px-3 font-mono text-xs ${
                props.staleOnly
                  ? "border-[var(--color-app-danger)] bg-[var(--color-app-danger)] text-white"
                  : "border-[var(--app-line-strong)] bg-[var(--app-surface)] text-[var(--color-app-danger)]"
              }`}
            >
              Stale ({props.staleCount})
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--app-line)] pt-3">
        {[{ name: "all", count: props.totalCount }, ...props.namespaces].map((ns) => (
          <button
            key={ns.name}
            type="button"
            aria-pressed={props.namespace === ns.name}
            onClick={() => {
              props.onNamespace(ns.name);
            }}
            className={pillClass(props.namespace === ns.name)}
          >
            {ns.name} ({ns.count})
          </button>
        ))}
      </div>

      <p
        role="status"
        aria-live="polite"
        className={
          props.status
            ? `rounded-lg px-3 py-2 font-mono text-xs ${
                props.status.error
                  ? "border border-[#f8b4b4] bg-[var(--color-app-danger-bg)] text-[var(--color-app-danger)]"
                  : "border border-[var(--app-line)] bg-[var(--app-bg)] text-[var(--app-ink)]"
              }`
            : "sr-only"
        }
      >
        {props.status?.text ?? ""}
      </p>
    </div>
  );
}

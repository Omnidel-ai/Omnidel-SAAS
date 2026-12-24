import type { ModuleId } from "@/types/catalog";

const times = (n: number) => Array.from({ length: n }, (_, k) => k);

/** A small drawing of what each module does: a pipeline, before and after, shelves, a shop on a phone, money in and out. */
export function ModuleArt({ id }: { id: ModuleId }) {
  if (id === "omnimart")
    return (
      <div className="od-art od-art--lanes" data-show="pop" aria-hidden="true">
        {[4, 3, 2, 1].map((n) => (
          <span key={n}>
            {times(n).map((k) => (
              <i key={k} />
            ))}
          </span>
        ))}
      </div>
    );
  if (id === "omnistudio")
    return (
      <div className="od-art od-art--split" data-split aria-hidden="true">
        <span>After</span>
        <span>Before</span>
        <b />
      </div>
    );
  if (id === "inventory")
    return (
      <div className="od-art od-art--shelves" data-show="pop" aria-hidden="true">
        {[5, 4, 1].map((n) => (
          <span key={n}>
            {times(6).map((k) => (
              <i key={k} data-full={k < n || undefined} />
            ))}
          </span>
        ))}
      </div>
    );
  if (id === "storefront")
    return (
      <div className="od-art od-art--shop" data-show="pop" aria-hidden="true">
        <span>
          {times(5).map((k) => (
            <i key={k} />
          ))}
        </span>
      </div>
    );
  return (
    <div className="od-art od-art--money" data-show="grow" aria-hidden="true">
      {[[52, 30], [66, 44], [58, 28], [80, 40], [94, 46]].map(([a, b]) => (
        <span key={a}>
          <i style={{ height: `${a}%` }} />
          <i style={{ height: `${b}%` }} />
        </span>
      ))}
    </div>
  );
}

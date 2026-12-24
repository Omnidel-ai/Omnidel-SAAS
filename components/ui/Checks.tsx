import { Icon } from "./Icon";

/** A list of what is included, each line with a tick. */
export function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="od-checks">
      {items.map((t) => (
        <li key={t}>
          <Icon name="check" />
          {t}
        </li>
      ))}
    </ul>
  );
}

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { Tone } from "@/types/ui";
import { classes } from "@/lib/format";
import { Panel } from "./Panel";

/** One part of a page, with the space above it that every part has. */
export function Section({ className, ...rest }: ComponentProps<"section">) {
  return <section {...rest} className={classes("od-wrap od-section", className)} />;
}

/** A page's headline. Each line slides up from behind its own edge when the page opens. */
export function Headline({ lines }: { lines: readonly string[] }) {
  return (
    <h1 className="od-h1">
      {lines.map((l, i) => (
        <span key={l} className="od-line" style={{ "--i": i } as CSSProperties}>
          <span>{l} </span>
        </span>
      ))}
    </h1>
  );
}

/** The large title of a section or a panel. */
export function Title({ center, children }: { center?: boolean; children: ReactNode }) {
  return <h2 className={classes("od-h2x", center && "od-center")}>{children}</h2>;
}

export function PageHead({ title, lead, children }: { title: string; lead: string; children?: ReactNode }) {
  return (
    <section className="od-wrap od-pagehead">
      <Headline lines={[title]} />
      <p className="od-lead">{lead}</p>
      {children}
    </section>
  );
}

export function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="od-head">
      <Title>{title}</Title>
      {lead ? <p className="od-lead">{lead}</p> : null}
    </div>
  );
}

/** The last panel before the footer on every page except home. The children are its buttons. */
export function ClosingStrip({ title, tone, children }: { title: string; tone: Tone; children: ReactNode }) {
  return (
    <section className="od-wrap od-last">
      <Panel className="od-strip" tone={tone} data-show="wipe">
        <h2>{title}</h2>
        <Row>{children}</Row>
      </Panel>
    </section>
  );
}

/** Things side by side that move to a new line when there is no room. */
export function Row({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={classes("od-row", className)} />;
}

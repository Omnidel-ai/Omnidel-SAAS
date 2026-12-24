"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui";
import { classes } from "@/lib/format";

/**
 * One screen of sign-up: a question, one thing to answer, and what comes after it. The field gets the focus at once, inside the
 * tap that opened the screen, so a phone keeps its keyboard up from one question to the next. Without a field the title gets it.
 */
export function Screen({ part, title, text, onSubmit, children }: { part?: string; title: string; text?: string; onSubmit?: () => void; children: ReactNode }) {
  const form = useRef<HTMLFormElement>(null);
  useLayoutEffect(() => {
    const field = form.current?.querySelector<HTMLElement>("[data-field]") ?? form.current?.querySelector("h1");
    field?.focus({ preventScroll: true });
  }, []);
  return (
    <form ref={form} className="od-ask" noValidate onSubmit={(e) => { e.preventDefault(); onSubmit?.(); }}>
      {part ? <p className="od-ask__part">{part}</p> : null}
      <h1 tabIndex={-1} id="ask-title">
        {title}
      </h1>
      {text ? <p className="od-ask__text">{text}</p> : null}
      {children}
    </form>
  );
}

/** Answers that are tapped. The chosen one has a tick. Short answers are coloured tags; answers with a second line are rows. */
export function Choices({ options, value, onPick }: { options: readonly { id: string; name: string; about?: string }[]; value: string; onPick: (id: string) => void }) {
  const rows = options.some((o) => o.about);
  return (
    <div className={classes("od-ask__choices", rows ? "od-ask__choices--rows" : "od-tints")} role="group" aria-labelledby="ask-title">
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onPick(o.id)}>
          {rows || o.id === value ? (
            <i className="od-ring" aria-hidden="true">
              <Icon name="check" size={18} />
            </i>
          ) : null}
          <span>
            <b>{o.name}</b>
            {o.about}
          </span>
        </button>
      ))}
    </div>
  );
}

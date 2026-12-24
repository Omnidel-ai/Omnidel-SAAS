"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { Button } from "@/components/ui";
import { actions } from "@/content/company";
import { Brand } from "./Brand";
import { NavLinks } from "./NavLinks";

/** Two lines that turn into a cross while the menu is open, and back (styles/layout.css). */
function Lines() {
  return (
    <svg className="od-menu__lines" viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <path d="M4 8h16" />
      <path d="M4 16h16" />
    </svg>
  );
}

/**
 * The menu on phones: a button in the header that opens a sheet over the page. It is a real dialog, so the page behind it
 * rests, the focus stays inside, and Escape or the phone's Back gesture closes it. Its first row is the same as the header,
 * at the same place, so the header seems to stay while the sheet rolls out from under it.
 */
export function Menu() {
  const sheet = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => sheet.current?.close();
  const onLink = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("a")) close(); };

  // A phone that is turned gets the wide header, which has no menu.
  useEffect(() => {
    const turned = () => { if (!opener.current?.offsetWidth) close(); };
    window.addEventListener("resize", turned);
    return () => window.removeEventListener("resize", turned);
  }, []);

  return (
    <>
      <button ref={opener} type="button" className="od-menu__button" aria-label="Open the menu" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}>
        <Lines />
      </button>
      <dialog ref={sheet} className="od-menu" aria-label="Menu" onClick={onLink}>
        <div className="od-wrap od-nav__bar">
          <Brand />
          <div className="od-nav__end">
            <Button size="small" {...actions.start} />
            <button type="button" className="od-menu__button" aria-label="Close the menu" onClick={close}>
              <Lines />
            </button>
          </div>
        </div>
        <nav className="od-menu__links" aria-label="Pages">
          <NavLinks />
        </nav>
        <div className="od-menu__end">
          <Button variant="light" {...actions.demo} />
          <Button {...actions.start} />
        </div>
      </dialog>
    </>
  );
}

import { Button } from "@/components/ui";
import { actions } from "@/content/company";
import { Brand } from "./Brand";
import { Menu } from "./Menu";
import { NavLinks } from "./NavLinks";

/** On phones the pages are in the Menu, so the header is one slim row. */
export function Header() {
  return (
    <header className="od-nav">
      <div className="od-wrap od-nav__bar">
        <Brand />
        <nav className="od-nav__links" aria-label="Main">
          <NavLinks />
        </nav>
        <div className="od-nav__end">
          <a className="od-nav__demo" {...actions.demo} />
          <Button size="small" {...actions.start} />
          <Menu />
        </div>
      </div>
    </header>
  );
}

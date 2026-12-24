import { Button, Checks, Panel, Phone, Picture, StatusPill, Title } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { MODULE_TONE, statusOf } from "@/content/modules";
import type { Module } from "@/types/catalog";
import { ModuleArt } from "./ModuleArt";

/** The module that is ready today, with its real screens. */
export function MainModule({ module }: { module: Module }) {
  return (
    <Panel as="article" className="od-pulse" tone="green">
      <div className="od-pulse__text">
        <StatusPill>{statusOf(module)}</StatusPill>
        <Title>{module.name}</Title>
        <p>{module.for}</p>
        <Checks items={module.features} />
        <Button variant="light" href={ROUTES.pricing}>
          Choose {module.name}
        </Button>
      </div>
      <div className="od-pulse__screens">
        <Picture data-sx="-70" src="/screens/omnidel-board.webp" alt="The OmniPulse board for Flat 4B, New Town" width={1920} height={912} />
        <div data-par="90">
          <Phone src="/screens/omnipulse-phone.webp" alt="OmniPulse on a phone" />
        </div>
      </div>
    </Panel>
  );
}

/** A module that is coming, with a small drawing of what it does. */
export function ModuleCard({ module }: { module: Module }) {
  return (
    <Panel as="article" className="od-module" tone={MODULE_TONE[module.id]}>
      <ModuleArt id={module.id} />
      <StatusPill>{statusOf(module)}</StatusPill>
      <h2>{module.name}</h2>
      <p>{module.for}</p>
      <Checks items={module.features} />
    </Panel>
  );
}

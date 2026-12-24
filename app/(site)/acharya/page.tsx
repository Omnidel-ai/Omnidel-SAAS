import type { Metadata } from "next";
import { Button, ClosingStrip } from "@/components/ui";
import { acharyaPage } from "@/content/acharyas";
import { actions } from "@/content/company";
import { AcharyaApp } from "@/features/acharya/AcharyaApp";
import { AcharyaHelp } from "@/features/acharya/AcharyaHelp";
import { AcharyaHero } from "@/features/acharya/AcharyaHero";
import { AcharyaListen } from "@/features/acharya/AcharyaListen";
import { Roster } from "@/features/acharya/Roster";

export const metadata: Metadata = {
  title: "Acharyas",
  description: "Meet Acharya Ji: an AI mentor that knows your company, helps with everyday work and speaks your crew’s language.",
};

export default function AcharyaPage() {
  return (
    <>
      <AcharyaHero />
      <AcharyaListen />
      <AcharyaHelp />
      <Roster />
      <AcharyaApp />
      <ClosingStrip title={acharyaPage.closing} tone="leaf">
        <Button {...actions.plans} />
        <Button variant="light" {...actions.demo} />
      </ClosingStrip>
    </>
  );
}

import type { Metadata } from "next";
import { Button, ClosingStrip, PageHead } from "@/components/ui";
import { actions } from "@/content/company";
import { howPage } from "@/content/how-it-works";
import { AgentDemo } from "@/features/how-it-works/AgentDemo";
import { BeforeAfter } from "@/features/how-it-works/BeforeAfter";
import { Journey } from "@/features/how-it-works/Journey";

export const metadata: Metadata = { title: "How it works", description: "Say a task out loud, in any language. OmniPulse plans it, checks the photo proof, scores it and settles pay." };

export default function HowItWorksPage() {
  return (
    <>
      <PageHead title={howPage.title} lead={howPage.lead} />
      <AgentDemo />
      <Journey />
      <BeforeAfter />
      <ClosingStrip title={howPage.closing} tone="sun">
        <Button {...actions.tryAgent} />
        <Button variant="light" {...actions.demo} />
      </ClosingStrip>
    </>
  );
}

"use client";

import { useEffect } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button, PageHead } from "@/components/ui";
import { messages } from "@/content/company";

/** Shown when a page breaks. */
export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  const { title, lead, retry } = messages.failed;
  return (
    <SiteShell minimal>
      <div className="od-message">
        <PageHead title={title} lead={lead}>
          <Button onClick={reset}>{retry}</Button>
        </PageHead>
      </div>
    </SiteShell>
  );
}

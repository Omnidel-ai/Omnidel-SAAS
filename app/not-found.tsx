import { SiteShell } from "@/components/layout/SiteShell";
import { Button, PageHead } from "@/components/ui";
import { actions, messages } from "@/content/company";

export default function NotFound() {
  return (
    <SiteShell minimal>
      <div className="od-message">
        <PageHead {...messages.notFound}>
          <Button {...actions.home} />
        </PageHead>
      </div>
    </SiteShell>
  );
}

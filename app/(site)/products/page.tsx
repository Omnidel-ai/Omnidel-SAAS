import type { Metadata } from "next";
import { Button, ClosingStrip, PageHead } from "@/components/ui";
import { actions } from "@/content/company";
import { modules } from "@/content/modules";
import { productsPage } from "@/content/products";
import { MainModule, ModuleCard } from "@/features/products/ModuleCards";

export const metadata: Metadata = {
  title: "Products",
  description: "OmniPulse runs the crew’s day. OmniStudio makes images for your brand. OmniMart, Inventory, Storefront and OmniMoney are on the way.",
};

export default function ProductsPage() {
  const [main, ...rest] = modules;
  const more = [...rest].sort((a, b) => Number(a.soon) - Number(b.soon));
  return (
    <>
      <PageHead title={productsPage.title} lead={productsPage.lead} />
      <section className="od-wrap od-modules">
        <MainModule module={main} />
        <div className="od-modules__more od-rail">
          {more.map((m) => (
            <ModuleCard key={m.id} module={m} />
          ))}
        </div>
      </section>
      <ClosingStrip title={productsPage.closing} tone="pale">
        <Button {...actions.plans} />
        <Button variant="light" {...actions.acharyas} />
      </ClosingStrip>
    </>
  );
}

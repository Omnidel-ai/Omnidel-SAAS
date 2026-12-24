import Link from "next/link";
import { ROUTES } from "@/config/routes";
import { brand } from "@/content/company";

export function Brand() {
  return (
    <Link className="od-brand" href={ROUTES.home} aria-label={`${brand.name} home`}>
      {brand.name}
    </Link>
  );
}

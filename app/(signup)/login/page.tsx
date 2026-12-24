import { redirect } from "next/navigation";
import { ROUTES } from "@/config/routes";

/** The demo login flow is gone: signing up is one wizard at /register. */
export default function Page() {
  redirect(ROUTES.register);
}

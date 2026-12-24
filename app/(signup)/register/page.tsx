import type { Metadata } from "next";
import { Suspense } from "react";
import { SignUp } from "@/features/register/SignUp";

export const metadata: Metadata = { title: "Get your OmniDEL instance", robots: { index: false } };

export default function RegisterPage() {
  return (
    <Suspense>
      <SignUp />
    </Suspense>
  );
}

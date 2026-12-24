import type { Metadata, Viewport } from "next";
import "@fontsource-variable/google-sans/wght.css";
import "@/styles/index.css";
import { SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: { default: "OmniDEL.ai: your crew does the work, the agent does the rest", template: "%s · OmniDEL.ai" },
  description:
    "OmniPulse is an AI agent for work crews: speak a task in any language, and it plans the day, checks the photo proof, scores the work and settles the pay.",
  metadataBase: new URL(SITE_URL),
  openGraph: { title: "OmniDEL.ai", description: "Your crew does the work. The agent does the rest.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover", interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="od-skip" href="#main">
          Skip to content
        </a>
        <div className="od">{children}</div>
      </body>
    </html>
  );
}

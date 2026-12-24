import type { ReactNode } from "react";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { Footer } from "./Footer";
import { Header } from "./Header";

/**
 * The frame around every page: header, content, footer and motion. The layouts in app/ use it, so it stays in place while
 * people move between pages. `minimal` is for messages, such as a page that does not exist: no footer and no motion.
 */
export function SiteShell({ minimal, children }: { minimal?: boolean; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      {minimal ? null : (
        <>
          <Footer />
          <MotionRoot />
        </>
      )}
    </>
  );
}

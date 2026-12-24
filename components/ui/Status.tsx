import type { ReactNode } from "react";
import { TextButton } from "./TextButton";

/** What went wrong, in red. Screen readers say it at once. With `retry` it offers to try again. Shows nothing without a message. */
export function ErrorText({ children, retry }: { children: ReactNode; retry?: () => void }) {
  if (!children) return null;
  return (
    <div role="alert" className="od-small od-error">
      {children}{" "}
      {retry ? (
        <TextButton strong onClick={retry}>
          Try again
        </TextButton>
      ) : null}
    </div>
  );
}

/** While something is on its way. */
export function Loading({ children }: { children: ReactNode }) {
  return (
    <p className="od-small" aria-busy="true">
      {children}
    </p>
  );
}

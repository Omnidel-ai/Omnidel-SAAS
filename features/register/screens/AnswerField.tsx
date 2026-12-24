import type { ComponentProps, ReactNode } from "react";
import { Icon, Input } from "@/components/ui";

/** The field of a question. `good` turns it green with a tick: what is typed is right. */
export function AnswerField({ good, before, after, ...input }: ComponentProps<"input"> & { good: boolean; before?: ReactNode; after?: ReactNode }) {
  return (
    <div className="od-ask__field" data-good={good || undefined}>
      {before ? <span aria-hidden="true">{before}</span> : null}
      <Input data-field aria-labelledby="ask-title" enterKeyHint="next" {...input} />
      {after ? <span>{after}</span> : null}
      <Icon name="check" size={22} />
    </div>
  );
}

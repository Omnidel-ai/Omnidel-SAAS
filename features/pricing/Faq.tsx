"use client";

import { useState } from "react";
import { Icon } from "@/components/ui";
import { isPhone } from "@/config/screens";

/**
 * Questions with one answer open, right under its question. A mouse opens a question by pointing at it; touch and the
 * keyboard by pressing it. With a mouse every answer has the same height (styles/pricing.css), so the list keeps its
 * size and the question stays under the pointer.
 */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="od-faq">
      {items.map((x, i) => (
        <div key={x.q} data-open={open === i || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && !isPhone() && setOpen(i)}>
          <h3>
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`answer-${i}`}
              onClick={() => setOpen(isPhone() && open === i ? -1 : i)}
            >
              {x.q}
              <Icon name="plus" size={24} />
            </button>
          </h3>
          <div id={`answer-${i}`} className="od-faq__answer">
            <p>{x.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

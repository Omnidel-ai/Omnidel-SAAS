import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { classes } from "@/lib/format";

interface Look {
  /** `light` is the second choice next to a green button, or a button on a green panel. */
  variant?: "solid" | "light";
  size?: "small";
  /** As wide as its card. */
  block?: boolean;
  children: ReactNode;
}

type Props = Look & (({ href: string } & Pick<ComponentProps<"a">, "className">) | ({ href?: undefined } & Omit<ComponentProps<"button">, "children">));

/** Every main button on the site. With `href` it is a link, without it a button. */
export function Button({ variant = "solid", size, block, className, children, ...rest }: Props) {
  const look = classes("od-btn", variant === "light" && "od-btn--light", size === "small" && "od-btn--sm", block && "od-btn--block", className);
  if (rest.href === undefined)
    return (
      <button type="button" {...rest} className={look}>
        {children}
      </button>
    );
  const At = rest.href.startsWith("/") ? Link : "a";
  return (
    <At className={look} href={rest.href}>
      {children}
    </At>
  );
}

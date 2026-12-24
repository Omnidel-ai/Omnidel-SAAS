import type { ComponentProps } from "react";

/** The names of a picture and of its small version: `name.webp`, and `name-small.webp` for phones. */
const both = (src: string, small: number, full: number) => ({ src, srcSet: `${src.replace(/\.webp$/, "-small.webp")} ${small}w, ${src} ${full}w` });

/**
 * A picture from public/. They are already small webp files, so they are served as they are. `small` and `width` say how
 * wide the `-small` version and the full one are; `sizes` is how wide it is drawn. `first` is for the first screen: it loads at once.
 */
export function Picture({ alt, src, small, first, ...rest }: Omit<ComponentProps<"img">, "src"> & { src: string; alt: string; small?: number; first?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} loading={first ? undefined : "lazy"} decoding="async" {...(small ? both(src, small, Number(rest.width)) : { src })} {...rest} />;
}

/** A real screen of the app inside a phone. */
export function Phone({ src, alt, first }: { src: string; alt: string; first?: boolean }) {
  return (
    <div className="od-phone">
      <Picture src={src} alt={alt} small={640} width={1170} height={2532} sizes="(max-width: 760px) 200px, 250px" first={first} />
    </div>
  );
}

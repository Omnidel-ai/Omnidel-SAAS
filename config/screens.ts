/** The same screen widths as the @media lines in styles/. Read them only in the browser. */
const TABLET = 900;
const PHONE = 760;

export const isPhone = () => window.innerWidth <= PHONE;

/** A tablet or a phone. */
export const isSmall = () => window.innerWidth <= TABLET;

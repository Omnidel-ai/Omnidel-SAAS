/** The rules for what people type. The form and the server use the same ones. */
export const isMobile = (v: string) => /^[6-9]\d{9}$/.test(v);
export const isCode = (v: string) => /^\d{6}$/.test(v);
export const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);
export const isGstin = (v: string) => /^[0-9]{2}[A-Z0-9]{13}$/.test(v);

/** Longest address (the part before .omnidel.online) a customer can pick. */
export const ADDRESS_MAX = 30;
export const isAddress = (v: string) => new RegExp(`^[a-z0-9]{1,${ADDRESS_MAX}}$`).test(v);

export const digits = (v: string) => v.replace(/\D/g, "");

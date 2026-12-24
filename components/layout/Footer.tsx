import Link from "next/link";
import { brand, footer } from "@/content/company";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="od-footer">
      <div className="od-wrap">
        <div className="od-footer__grid">
          <div>
            <Brand />
            <p>{brand.tagline}</p>
          </div>
          {footer.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map(({ label, href }) => (
                  <li key={label}>{href ? <Link href={href}>{label}</Link> : label}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="od-footer__legal">
          {brand.legal}. {brand.trademark}
        </p>
      </div>
    </footer>
  );
}

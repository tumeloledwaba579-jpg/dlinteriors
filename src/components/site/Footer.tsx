import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin } from "lucide-react";
import { useContactInfo } from "@/hooks/use-contact-info";
import { useSiteContent } from "@/lib/site-content";

export function Footer() {
  const c = useContactInfo();
  const b = useSiteContent("site.branding");
  return (
    <footer className="border-t border-border bg-card mt-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl">{b.studioMark}</span>
            <span className="eyebrow">{b.studioName}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {b.footerAbout}
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Studio</p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/portfolio" className="hover:text-foreground text-muted-foreground">
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-foreground text-muted-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-foreground text-muted-foreground">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground text-muted-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Get in touch</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {c.email && <li>{c.email}</li>}
            {c.phone && <li>{c.phone}</li>}
            {c.address && <li>{c.address}</li>}
          </ul>
          <div className="mt-4 flex gap-3">
            {c.instagram && (
              <a
                href={c.instagram}
                aria-label="Instagram"
                className="text-muted-foreground hover:text-foreground"
              >
                <Instagram size={18} />
              </a>
            )}
            {c.pinterest && (
              <a
                href={c.pinterest}
                aria-label="Pinterest"
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-6 py-6 text-xs text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} {b.studioMark} {b.studioName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground">
              Terms of Use
            </Link>
            <p>{b.footerCredit}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

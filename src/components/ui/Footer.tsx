import { Globe, Mail } from "lucide-react";
import { site } from "@/data/site";
import { contact } from "@/data/contact";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-page py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg gradient-brand text-primary-foreground font-bold">
              C
            </span>
            <span className="font-display text-lg font-semibold text-white">
              {site.name}
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
            {site.fullName}. {site.description}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={contact.social.linkedin}
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 hover:border-accent-cyan hover:text-accent-cyan transition-colors"
            >
              <Globe size={16} />
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 hover:border-accent-cyan hover:text-accent-cyan transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div>
          <div className="font-display text-sm font-semibold text-white">
            Navigate
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="font-display text-sm font-semibold text-white">
            Contact
          </div>
          <ul className="mt-4 space-y-2 text-sm text-white/60">
            <li>{contact.address.line1}</li>
            <li>{contact.address.city}, {contact.address.country}</li>
            <li>
              <a href={contact.phoneHref} className="hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={contact.emailHref} className="hover:text-white">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <span>
            © {new Date().getFullYear()} {site.fullName}. All rights reserved.
          </span>
          <span>Engineered for reliability.</span>
        </div>
      </div>
    </footer>
  );
}

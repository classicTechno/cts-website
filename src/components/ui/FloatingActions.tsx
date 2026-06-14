import { MessageCircle, Phone, Mail } from "lucide-react";
import { contact } from "@/data/contact";

const actions = [
  {
    label: "WhatsApp",
    href: contact.whatsappHref,
    icon: MessageCircle,
    bg: "bg-[#25D366] hover:bg-[#1ebe57]",
    external: true,
  },
  {
    label: "Call us",
    href: contact.phoneHref,
    icon: Phone,
    bg: "bg-brand hover:opacity-90",
  },
  {
    label: "Email us",
    href: contact.emailHref,
    icon: Mail,
    bg: "bg-accent-cyan hover:opacity-90",
  },
];

export function FloatingActions() {
  return (
    <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-[70] flex flex-col items-end gap-3">
      {actions.map((a) => (
        <a
          key={a.label}
          href={a.href}
          target={a.external ? "_blank" : undefined}
          rel={a.external ? "noopener noreferrer" : undefined}
          aria-label={a.label}
          className="group flex items-center gap-3"
        >
          <span className="rounded-full bg-ink/85 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
            {a.label}
          </span>
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full text-white shadow-elegant transition-transform hover:scale-110 ${a.bg}`}
          >
            <a.icon size={20} />
          </span>
        </a>
      ))}
    </div>
  );
}

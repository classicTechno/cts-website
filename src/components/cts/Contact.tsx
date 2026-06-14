import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { contact } from "@/data/contact";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Plug in a real form handler (FormSubmit, EmailJS, custom backend, etc.).
    setStatus("sent");
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section bg-muted">
      <div className="container-page grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Contact
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Request a consultation.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us about your project. Our engineering team will respond within
            one business day.
          </p>

          <ul className="mt-8 space-y-5">
            <InfoRow icon={MapPin} title="Office">
              {contact.address.line1}
              <br />
              {contact.address.line2}
              <br />
              {contact.address.city}, {contact.address.country}
            </InfoRow>
            <InfoRow icon={Phone} title="Phone">
  <div className="space-y-1">
    {contact.phones.map((phone) => (
      <a
        key={phone.href}
        href={phone.href}
        className="block hover:text-brand"
      >
        {phone.label}
      </a>
    ))}
  </div>
</InfoRow>
            <InfoRow icon={Mail} title="Email">
              <a href={contact.emailHref} className="hover:text-brand">
                {contact.email}
              </a>
            </InfoRow>
            <InfoRow icon={Clock} title="Working Hours">
              {contact.hours}
            </InfoRow>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-elegant transition-transform hover:scale-[1.03]"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
<a
  href={contact.phones[0].href}
  className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-elegant transition-transform hover:scale-[1.03]"
>
  <Phone size={16} /> Call us
</a>
            <a
              href={contact.emailHref}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand"
            >
              <Mail size={16} /> Email us
            </a>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" name="name" required />
            <Field label="Company" name="company" />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" />
          </div>
          <div className="mt-4">
            <label className="block text-xs font-semibold text-foreground mb-2">
              Requirement
            </label>
            <select
              name="requirement"
              required
              defaultValue=""
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
            >
              <option value="" disabled>
                Select a solution area
              </option>
              <option>Video Surveillance</option>
              <option>Access Control</option>
              <option>Telecom Solutions</option>
              <option>Audio Visual Solutions</option>
              <option>Support / AMC</option>
              <option>Other</option>
            </select>
          </div>
          <div className="mt-4">
            <label className="block text-xs font-semibold text-foreground mb-2">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={5}
              maxLength={1000}
              className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.01]"
          >
            <Send size={16} />
            {status === "sent"
              ? "Request sent — we'll be in touch"
              : "Request Consultation"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
        <Icon size={18} />
      </span>
      <div className="text-sm">
        <div className="font-semibold text-foreground">{title}</div>
        <div className="text-muted-foreground">{children}</div>
      </div>
    </li>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-foreground mb-2">
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={200}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </div>
  );
}

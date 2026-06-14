import { clients } from "@/data/clients";

export function Clients() {
  // duplicated for seamless marquee loop
  const row = [...clients, ...clients];

  return (
    <section id="clients" className="section bg-muted">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Clients
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Organisations that rely on CTS every day.
          </h2>
        </div>
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-muted to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-muted to-transparent z-10" />

        <div className="flex w-max gap-4 animate-marquee">
          {row.map((c, i) => (
            <div
              key={`${c.name}-${i}`}
              className="flex h-20 w-48 shrink-0 items-center justify-center rounded-xl border border-border bg-card px-6"
            >
              {c.logo ? (
                <img
                  src={c.logo}
                  alt={c.name}
                  loading="lazy"
                  className="max-h-10 max-w-full object-contain opacity-70"
                />
              ) : (
                <span className="font-display text-base font-semibold tracking-tight text-muted-foreground">
                  {c.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

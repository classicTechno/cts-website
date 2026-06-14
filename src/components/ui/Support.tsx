import { motion } from "framer-motion";
import { supportServices } from "@/data/support";

export function Support() {
  return (
    <section id="support" className="section bg-ink relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, oklch(0.74 0.14 230 / 0.5) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent-cyan/20 blur-3xl" />

      <div className="container-page relative">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">
            Support
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
            Built for uptime. Backed by engineers.
          </h2>
          <p className="mt-4 text-white/70">
            From day-one installation through years of operation, CTS stands
            beside your team with disciplined, proactive support.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {supportServices.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-accent-cyan/40 hover:bg-white/10"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-brand text-primary-foreground shadow-elegant">
                <s.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

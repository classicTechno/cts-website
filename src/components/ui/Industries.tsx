import { motion } from "framer-motion";
import { industries } from "@/data/industries";

export function Industries() {
  return (
    <section id="industries" className="section bg-background">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Industries
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Trusted across regulated and high-stakes industries.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-brand hover:shadow-elegant"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:gradient-brand group-hover:text-primary-foreground">
                <ind.icon size={20} />
              </div>
              <div className="font-display text-base font-semibold text-foreground">
                {ind.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

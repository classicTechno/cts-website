import { motion } from "framer-motion";
import { Check } from "lucide-react";

const reasons = [
  "Experienced Team",
  "End-to-End Solutions",
  "Quality Products",
  "Customized Deployments",
  "Annual Maintenance Contracts",
  "Reliable Support",
  "Technical Expertise",
  "Long-Term Service Commitment",
];

export function About() {
  return (
    <section id="about" className="section bg-background">
      <div className="container-page grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-elegant">
            <img
              src="/images/backgrounds/hero.jpg"
              alt="Enterprise technology operations"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/30 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden sm:flex flex-col items-center justify-center h-32 w-32 rounded-2xl gradient-brand text-primary-foreground shadow-elegant">
            <span className="font-display text-3xl font-bold">15+</span>
            <span className="text-xs uppercase tracking-wider opacity-90">
              Years
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            About CTS
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Integrated security, communication and AV — engineered as one.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Communication & Technology Solutions (CTS) is a trusted provider of
            integrated surveillance, security, telecom and audio visual
            solutions. We help organizations implement reliable technology
            infrastructure that enhances security, communication, collaboration
            and operational efficiency.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our solutions serve corporate offices, manufacturing facilities,
            hospitals, educational institutions, banking organizations,
            government sectors and commercial establishments.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {reasons.map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full gradient-brand text-primary-foreground">
                  <Check size={14} />
                </span>
                <span className="text-sm font-medium text-foreground">{r}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

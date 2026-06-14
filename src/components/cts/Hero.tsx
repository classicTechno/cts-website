import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "100+", label: "Enterprise Clients" },
  { value: "24/7", label: "Support" },
  { value: "25+", label: "Years Experience" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" aria-hidden />

      <img
        src="/images/backgrounds/hero.jpg"
        alt=""
        aria-hidden="true"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-20" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Bottom Gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.04_260)] via-transparent to-transparent"
        aria-hidden
      />

      {/* Soft Glow */}
      <div
        className="absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
        aria-hidden
      />

      {/* Single Floating Card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-16 top-1/2 hidden xl:block"
      >
        <div className="rounded-2xl border border-white/10 bg-white/10 px-6 py-4 backdrop-blur-xl shadow-xl">
          <div className="text-xs uppercase tracking-wider text-white/60">
            Trusted Technology Partner
          </div>
          <div className="mt-1 text-2xl font-semibold text-white">
            25+ Years
          </div>
        </div>
      </motion.div>

      <div className="container-page relative z-10 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur">
            <ShieldCheck size={14} className="text-cyan-400" />
            25+ Years of Excellence
          </span>

          {/* Heading */}
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] max-w-4xl">
            Integrated Security &
            <br />
            Communication Solutions
            <br />
            <span className="gradient-text">
              For Modern Enterprises
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">
            Classic Techno Solutions (CTS) provides integrated CCTV
            surveillance, access control, telecom, networking and audio visual
            solutions backed by 25+ years of industry expertise.
          </p>

          {/* Trust Points */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm text-white/80">
            <span>✓ 500+ Projects</span>
            <span>✓ 100+ Clients</span>
            <span>✓ 24/7 Support</span>
            <span>✓ 25+ Years Experience</span>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-all hover:scale-105"
            >
              Explore Solutions
              <ArrowRight size={16} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10"
            >
              Talk to an Expert
            </a>
          </div>
        </motion.div>
        

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-[oklch(0.18_0.04_260)/0.6] px-5 py-5 text-center"
            >
              <div className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {item.value}
              </div>

              <div className="mt-1 text-[11px] uppercase tracking-wider text-white/60">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
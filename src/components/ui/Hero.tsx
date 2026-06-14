import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 gradient-hero" aria-hidden />
      <img
        src="/images/backgrounds/hero.jpg"
        alt=""
        aria-hidden="true"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
      />
      {/* Animated particle grid */}
      <div className="absolute inset-0 opacity-30" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, oklch(0.74 0.14 230 / 0.4) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.04_260)] via-transparent to-transparent"
        aria-hidden
      />

      <div className="container-page relative z-10 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
            <ShieldCheck size={14} className="text-accent-cyan" />
            Trusted by 100+ enterprises
          </span>

          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.05]">
            Smart Security, Communication &{" "}
            <span className="gradient-text">Collaboration Solutions</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">
            {site.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.03]"
            >
              Explore Solutions <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur"
        >
          {site.stats.map((s) => (
            <div
              key={s.label}
              className="bg-[oklch(0.18_0.04_260)/0.6] px-6 py-6 text-center"
            >
              <div className="font-display text-3xl font-semibold text-white">
                {s.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

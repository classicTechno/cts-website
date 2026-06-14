import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(t);
  }, [count]);

  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className="section relative overflow-hidden bg-background"
    >
      <div className="absolute inset-0 gradient-hero opacity-[0.04]" />
      <div className="container-page relative">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground">
            What our clients say.
          </h2>
        </div>

        <div className="mt-12 relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl border border-border bg-card/80 backdrop-blur p-8 sm:p-12 shadow-elegant"
            >
              <Quote
                size={48}
                className="text-brand/15 absolute top-6 right-6"
              />
              <blockquote className="font-display text-xl sm:text-2xl text-foreground leading-relaxed">
                "{current.quote}"
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-brand/20"
                />
                <div>
                  <div className="font-semibold text-foreground">
                    {current.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {current.role} · {current.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={() => setIndex((i) => (i - 1 + count) % count)}
              aria-label="Previous"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-brand hover:text-brand"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-8 gradient-brand" : "w-2 bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % count)}
              aria-label="Next"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-brand hover:text-brand"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

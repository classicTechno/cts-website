import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { products, type Product } from "@/data/products";

export function Products() {
  const [active, setActive] = useState<Product | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <section id="products" className="section bg-muted">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Our Solutions
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Four practice areas. One accountable partner.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every solution is designed, deployed and supported in-house — from
            surveillance to collaboration.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              id={`product-${p.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
              className="group scroll-mt-28 relative h-[420px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-elegant"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                width={1280}
                height={800}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

              <div className="relative z-10 flex h-full flex-col justify-end p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                  {p.tagline}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-md text-sm text-white/75 leading-relaxed">
                  {p.description}
                </p>
                <button
                  onClick={() => setActive(p)}
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white hover:text-brand"
                >
                  View More <ArrowRight size={14} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProductModal product={active} onClose={() => setActive(null)} />
    </section>
  );
}

function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl"
          >
            <div className="relative h-48 sm:h-64 overflow-hidden rounded-t-2xl">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-5 left-6 right-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                  {product.tagline}
                </span>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {product.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-muted-foreground leading-relaxed max-w-3xl">
                {product.description}
              </p>

              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {product.subcategories.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="group overflow-hidden rounded-xl border border-border bg-background transition-all hover:border-brand/40 hover:shadow-elegant"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            product.image;
                        }}
                      />
                    </div>
                    <div className="p-5">
                      <h4 className="font-display text-base font-semibold text-foreground">
                        {s.title}
                      </h4>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant"
                >
                  Request a quote <ArrowRight size={14} />
                </a>
                <button
                  onClick={onClose}
                  className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

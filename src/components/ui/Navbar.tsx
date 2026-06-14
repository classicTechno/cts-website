import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { site } from "@/data/site";
import { products } from "@/data/products";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 sm:top-5 z-50 px-3 sm:px-6">
      <div
        className={`mx-auto max-w-6xl rounded-full border border-white/60 bg-white/80 backdrop-blur-xl transition-all duration-300 ${
          scrolled ? "shadow-elegant" : "shadow-md"
        }`}
      >
        <div className="flex h-14 items-center justify-between pl-4 pr-2 sm:pl-6 sm:pr-3">
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg gradient-brand text-primary-foreground font-bold">
              C
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-foreground">
              {site.name}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {site.nav.map((n) =>
              n.href === "#products" ? (
                <div
                  key={n.href}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <a
                    href={n.href}
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-brand"
                  >
                    {n.label}
                    <ChevronDown size={14} />
                  </a>
                  <AnimatePresence>
                    {productsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full -translate-x-1/2 pt-4"
                      >
                        <div className="w-[720px] rounded-2xl border border-border bg-card p-5 shadow-elegant">
                          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                            {products.map((p) => (
                              <div key={p.id}>
                                <a
                                  href={`#product-${p.id}`}
                                  onClick={() => setProductsOpen(false)}
                                  className="font-display text-sm font-semibold text-foreground hover:text-brand"
                                >
                                  {p.title}
                                </a>
                                <ul className="mt-2 space-y-1.5">
                                  {p.subcategories.map((s) => (
                                    <li key={s.id}>
                                      <a
                                        href={`#product-${p.id}`}
                                        onClick={() => setProductsOpen(false)}
                                        className="text-xs text-muted-foreground hover:text-brand transition-colors"
                                      >
                                        {s.title}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={n.href}
                  href={n.href}
                  className="text-sm font-medium text-foreground/80 transition-colors hover:text-brand"
                >
                  {n.label}
                </a>
              ),
            )}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center rounded-full gradient-brand px-5 py-2 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.03]"
          >
            Get in touch
          </a>

          <button
            aria-label="Toggle menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-border/60"
            >
              <nav className="flex flex-col py-3 px-4">
                {site.nav.map((n) =>
                  n.href === "#products" ? (
                    <div key={n.href}>
                      <button
                        onClick={() => setMobileProductsOpen((v) => !v)}
                        className="flex w-full items-center justify-between py-3 text-sm font-medium text-foreground"
                      >
                        {n.label}
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileProductsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden pl-3 pb-2"
                          >
                            {products.map((p) => (
                              <div key={p.id} className="mt-2">
                                <a
                                  href={`#product-${p.id}`}
                                  onClick={() => setOpen(false)}
                                  className="block text-xs font-semibold uppercase tracking-wider text-brand"
                                >
                                  {p.title}
                                </a>
                                <ul className="mt-1.5 space-y-1.5">
                                  {p.subcategories.map((s) => (
                                    <li key={s.id}>
                                      <a
                                        href={`#product-${p.id}`}
                                        onClick={() => setOpen(false)}
                                        className="block py-1 text-sm text-muted-foreground"
                                      >
                                        {s.title}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      key={n.href}
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="py-3 text-sm font-medium text-foreground border-b border-border/40 last:border-0"
                    >
                      {n.label}
                    </a>
                  ),
                )}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-3 inline-flex items-center justify-center rounded-full gradient-brand px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Get in touch
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

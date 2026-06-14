import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X, Menu, ShieldCheck, ArrowRight, Check, Building2, Factory, HeartPulse, GraduationCap, Landmark, Hotel, ShoppingBag, Home as Home$1, Shield, Quote, ChevronLeft, ChevronRight, Wrench, FileCheck, Headphones, Lightbulb, ArrowUpCircle, MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import { s as site, c as contact } from "./router-C20AqnP9.js";
import "@tanstack/react-query";
import "@tanstack/react-router";
const products = [
  {
    id: "video-surveillance",
    title: "Video Surveillance",
    tagline: "See everything. Miss nothing.",
    description: "Advanced surveillance systems providing real-time monitoring, intelligent analytics and complete security visibility.",
    image: "/images/products/surveillance.jpg",
    subcategories: [
      {
        id: "ip-surveillance",
        title: "IP Surveillance Video",
        image: "/images/products/sub-ip-surveillance.jpg",
        description: "Network-based surveillance solutions delivering HD and 4K video quality, centralized management, remote monitoring and intelligent analytics."
      },
      {
        id: "hd-cvi",
        title: "HD-CVI",
        image: "/images/products/sub-hdcvi.jpg",
        description: "High-definition surveillance over coaxial infrastructure enabling cost-effective upgrades with superior image quality."
      },
      {
        id: "wifi-ptz",
        title: "WiFi PTZ Cameras",
        image: "/images/products/sub-ptz.jpg",
        description: "Wireless pan-tilt-zoom cameras providing remote viewing, intelligent tracking and wide-area monitoring."
      }
    ]
  },
  {
    id: "access-control",
    title: "Access Control",
    tagline: "Smart, secure, contactless.",
    description: "Intelligent access management solutions designed to protect facilities and streamline workforce management.",
    image: "/images/products/access-control.jpg",
    subcategories: [
      {
        id: "face-recognition",
        title: "Face Recognition",
        image: "/images/products/sub-face.jpg",
        description: "AI-powered facial authentication solutions enabling secure, contactless and efficient access control and attendance."
      },
      {
        id: "fingerprint",
        title: "Fingerprint Systems",
        image: "/images/products/sub-fingerprint.jpg",
        description: "Biometric attendance and access control systems delivering accurate identification and workforce management."
      },
      {
        id: "rfid",
        title: "RFID Systems",
        image: "/images/products/sub-rfid.jpg",
        description: "Smart card and RFID-based solutions for secure access management, attendance and visitor control."
      }
    ]
  },
  {
    id: "telecom",
    title: "Telecom Solutions",
    tagline: "Connect every conversation.",
    description: "Reliable communication technologies that improve connectivity and collaboration across your organization.",
    image: "/images/products/telecom.jpg",
    subcategories: [
      {
        id: "ip-communication",
        title: "IP Based Communication",
        image: "/images/products/sub-voip.jpg",
        description: "Advanced IP telephony and VoIP infrastructure providing scalable and efficient PRI based business communication."
      },
      {
        id: "digital-kts",
        title: "Digital KTS",
        image: "/images/products/sub-kts.jpg",
        description: "Digital key telephone systems supporting seamless PRI internal and external communication."
      },
      {
        id: "intercoms",
        title: "Building Intercoms",
        image: "/images/products/sub-intercom.jpg",
        description: "Audio and video intercom systems designed for residential, commercial and industrial applications."
      }
    ]
  },
  {
    id: "audio-visual",
    title: "Audio Visual Solutions",
    tagline: "Collaboration, reimagined.",
    description: "Professional collaboration technologies designed for modern workplaces, boardrooms and institutions.",
    image: "/images/products/av.jpg",
    subcategories: [
      {
        id: "video-conferencing",
        title: "Video Conferencing",
        image: "/images/products/sub-vc.jpg",
        description: "Professional conferencing usb studio bars solutions enabling seamless communication and collaboration."
      },
      {
        id: "boardroom",
        title: "Board Room Solutions",
        image: "/images/products/sub-boardroom.jpg",
        description: "Integrated boardroom technologies including displays, automation, audio systems and collaboration tools."
      },
      {
        id: "projectors",
        title: "Projectors",
        image: "/images/products/sub-projector.jpg",
        description: "High-performance projection solutions for corporate, educational and training environments."
      },
      {
        id: "conference-phones",
        title: "Conferencing Phones",
        image: "/images/products/sub-confphone.jpg",
        description: "Enterprise-grade conferencing three & four dimensional devices delivering crystal-clear communication."
      },
      {
        id: "interactive-panels",
        title: "Interactive Panels",
        image: "/images/products/sub-panel.jpg",
        description: "Touch-enabled collaboration displays designed for meetings, presentations, training and education."
      }
    ]
  }
];
function Navbar() {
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
  return /* @__PURE__ */ jsx("header", { className: "fixed inset-x-0 top-3 sm:top-5 z-50 px-3 sm:px-6", children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: `mx-auto max-w-6xl rounded-full border border-white/60 bg-white/80 backdrop-blur-xl transition-all duration-300 ${scrolled ? "shadow-elegant" : "shadow-md"}`,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "flex h-14 items-center justify-between pl-4 pr-2 sm:pl-6 sm:pr-3", children: [
          /* @__PURE__ */ jsxs("a", { href: "#home", className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "inline-flex h-8 w-8 items-center justify-center rounded-lg gradient-brand text-primary-foreground font-bold", children: "C" }),
            /* @__PURE__ */ jsx("span", { className: "font-display text-base font-semibold tracking-tight text-foreground", children: site.name })
          ] }),
          /* @__PURE__ */ jsx("nav", { className: "hidden lg:flex items-center gap-7", children: site.nav.map(
            (n) => n.href === "#products" ? /* @__PURE__ */ jsxs(
              "div",
              {
                className: "relative",
                onMouseEnter: () => setProductsOpen(true),
                onMouseLeave: () => setProductsOpen(false),
                children: [
                  /* @__PURE__ */ jsxs(
                    "a",
                    {
                      href: n.href,
                      className: "inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-brand",
                      children: [
                        n.label,
                        /* @__PURE__ */ jsx(ChevronDown, { size: 14 })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx(AnimatePresence, { children: productsOpen && /* @__PURE__ */ jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 8 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: 8 },
                      transition: { duration: 0.18 },
                      className: "absolute left-1/2 top-full -translate-x-1/2 pt-4",
                      children: /* @__PURE__ */ jsx("div", { className: "w-[720px] rounded-2xl border border-border bg-card p-5 shadow-elegant", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-x-6 gap-y-4", children: products.map((p) => /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsx(
                          "a",
                          {
                            href: `#product-${p.id}`,
                            onClick: () => setProductsOpen(false),
                            className: "font-display text-sm font-semibold text-foreground hover:text-brand",
                            children: p.title
                          }
                        ),
                        /* @__PURE__ */ jsx("ul", { className: "mt-2 space-y-1.5", children: p.subcategories.map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                          "a",
                          {
                            href: `#product-${p.id}`,
                            onClick: () => setProductsOpen(false),
                            className: "text-xs text-muted-foreground hover:text-brand transition-colors",
                            children: s.title
                          }
                        ) }, s.id)) })
                      ] }, p.id)) }) })
                    }
                  ) })
                ]
              },
              n.href
            ) : /* @__PURE__ */ jsx(
              "a",
              {
                href: n.href,
                className: "text-sm font-medium text-foreground/80 transition-colors hover:text-brand",
                children: n.label
              },
              n.href
            )
          ) }),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#contact",
              className: "hidden md:inline-flex items-center rounded-full gradient-brand px-5 py-2 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.03]",
              children: "Get in touch"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              "aria-label": "Toggle menu",
              className: "lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground",
              onClick: () => setOpen((v) => !v),
              children: open ? /* @__PURE__ */ jsx(X, { size: 20 }) : /* @__PURE__ */ jsx(Menu, { size: 20 })
            }
          )
        ] }),
        /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            className: "lg:hidden overflow-hidden border-t border-border/60",
            children: /* @__PURE__ */ jsxs("nav", { className: "flex flex-col py-3 px-4", children: [
              site.nav.map(
                (n) => n.href === "#products" ? /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs(
                    "button",
                    {
                      onClick: () => setMobileProductsOpen((v) => !v),
                      className: "flex w-full items-center justify-between py-3 text-sm font-medium text-foreground",
                      children: [
                        n.label,
                        /* @__PURE__ */ jsx(
                          ChevronDown,
                          {
                            size: 16,
                            className: `transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx(AnimatePresence, { children: mobileProductsOpen && /* @__PURE__ */ jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, height: 0 },
                      animate: { opacity: 1, height: "auto" },
                      exit: { opacity: 0, height: 0 },
                      className: "overflow-hidden pl-3 pb-2",
                      children: products.map((p) => /* @__PURE__ */ jsxs("div", { className: "mt-2", children: [
                        /* @__PURE__ */ jsx(
                          "a",
                          {
                            href: `#product-${p.id}`,
                            onClick: () => setOpen(false),
                            className: "block text-xs font-semibold uppercase tracking-wider text-brand",
                            children: p.title
                          }
                        ),
                        /* @__PURE__ */ jsx("ul", { className: "mt-1.5 space-y-1.5", children: p.subcategories.map((s) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
                          "a",
                          {
                            href: `#product-${p.id}`,
                            onClick: () => setOpen(false),
                            className: "block py-1 text-sm text-muted-foreground",
                            children: s.title
                          }
                        ) }, s.id)) })
                      ] }, p.id))
                    }
                  ) })
                ] }, n.href) : /* @__PURE__ */ jsx(
                  "a",
                  {
                    href: n.href,
                    onClick: () => setOpen(false),
                    className: "py-3 text-sm font-medium text-foreground border-b border-border/40 last:border-0",
                    children: n.label
                  },
                  n.href
                )
              ),
              /* @__PURE__ */ jsx(
                "a",
                {
                  href: "#contact",
                  onClick: () => setOpen(false),
                  className: "mt-3 inline-flex items-center justify-center rounded-full gradient-brand px-5 py-3 text-sm font-semibold text-primary-foreground",
                  children: "Get in touch"
                }
              )
            ] })
          }
        ) })
      ]
    }
  ) });
}
const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "100+", label: "Enterprise Clients" },
  { value: "24/7", label: "Support" },
  { value: "25+", label: "Years Experience" }
];
function Hero() {
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "home",
      className: "relative min-h-[88vh] flex items-center overflow-hidden",
      children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 gradient-hero", "aria-hidden": true }),
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/images/backgrounds/hero.jpg",
            alt: "",
            "aria-hidden": "true",
            width: 1920,
            height: 1280,
            className: "absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-20", "aria-hidden": true, children: /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)",
              backgroundSize: "32px 32px"
            }
          }
        ) }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute inset-0 bg-gradient-to-t from-[oklch(0.16_0.04_260)] via-transparent to-transparent",
            "aria-hidden": true
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]",
            "aria-hidden": true
          }
        ),
        /* @__PURE__ */ jsx(
          motion.div,
          {
            animate: { y: [0, -10, 0] },
            transition: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            },
            className: "absolute right-16 top-1/2 hidden xl:block",
            children: /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-white/10 bg-white/10 px-6 py-4 backdrop-blur-xl shadow-xl", children: [
              /* @__PURE__ */ jsx("div", { className: "text-xs uppercase tracking-wider text-white/60", children: "Trusted Technology Partner" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1 text-2xl font-semibold text-white", children: "25+ Years" })
            ] })
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "container-page relative z-10 pt-24 pb-16", children: [
          /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7 },
              className: "max-w-4xl",
              children: [
                /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 backdrop-blur", children: [
                  /* @__PURE__ */ jsx(ShieldCheck, { size: 14, className: "text-cyan-400" }),
                  "25+ Years of Excellence"
                ] }),
                /* @__PURE__ */ jsxs("h1", { className: "mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] max-w-4xl", children: [
                  "Integrated Security &",
                  /* @__PURE__ */ jsx("br", {}),
                  "Communication Solutions",
                  /* @__PURE__ */ jsx("br", {}),
                  /* @__PURE__ */ jsx("span", { className: "gradient-text", children: "For Modern Enterprises" })
                ] }),
                /* @__PURE__ */ jsx("p", { className: "mt-6 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed", children: "Classic Techno Solutions (CTS) provides integrated CCTV surveillance, access control, telecom, networking and audio visual solutions backed by 25+ years of industry expertise." }),
                /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap gap-6 text-sm text-white/80", children: [
                  /* @__PURE__ */ jsx("span", { children: "✓ 500+ Projects" }),
                  /* @__PURE__ */ jsx("span", { children: "✓ 100+ Clients" }),
                  /* @__PURE__ */ jsx("span", { children: "✓ 24/7 Support" }),
                  /* @__PURE__ */ jsx("span", { children: "✓ 25+ Years Experience" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-4", children: [
                  /* @__PURE__ */ jsxs(
                    "a",
                    {
                      href: "#products",
                      className: "inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-all hover:scale-105",
                      children: [
                        "Explore Solutions",
                        /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "a",
                    {
                      href: "#contact",
                      className: "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/10",
                      children: "Talk to an Expert"
                    }
                  )
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 0.3 },
              className: "mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur",
              children: stats.map((item) => /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "bg-[oklch(0.18_0.04_260)/0.6] px-5 py-5 text-center",
                  children: [
                    /* @__PURE__ */ jsx("div", { className: "font-display text-2xl sm:text-3xl font-semibold text-white", children: item.value }),
                    /* @__PURE__ */ jsx("div", { className: "mt-1 text-[11px] uppercase tracking-wider text-white/60", children: item.label })
                  ]
                },
                item.label
              ))
            }
          )
        ] })
      ]
    }
  );
}
const reasons = [
  "25+ Years of Industry Experience",
  "Authorized Brand Partnerships",
  "End-to-End Technology Solutions",
  "Customized Deployments",
  "Quality Products & Services",
  "Annual Maintenance Contracts",
  "Technical Expertise",
  "Reliable After-Sales Support"
];
function About() {
  return /* @__PURE__ */ jsx("section", { id: "about", className: "section bg-background", children: /* @__PURE__ */ jsxs("div", { className: "container-page grid lg:grid-cols-12 gap-12 items-center", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: -30 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.7 },
        className: "lg:col-span-5 relative",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "relative aspect-[4/5] overflow-hidden rounded-2xl shadow-elegant", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: "/images/backgrounds/hero.jpg",
                alt: "CTS Technology Solutions",
                className: "h-full w-full object-cover"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-brand/30 via-transparent to-transparent" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "absolute -bottom-6 -right-6 hidden sm:flex flex-col items-center justify-center h-32 w-32 rounded-2xl gradient-brand text-primary-foreground shadow-elegant", children: [
            /* @__PURE__ */ jsx("span", { className: "font-display text-3xl font-bold", children: "25+" }),
            /* @__PURE__ */ jsx("span", { className: "text-xs uppercase tracking-wider opacity-90", children: "Years" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-100px" },
        transition: { duration: 0.6 },
        className: "lg:col-span-7",
        children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-brand", children: "About CTS" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground", children: "25+ Years of Excellence in Security, Communication & Technology Solutions" }),
          /* @__PURE__ */ jsxs("p", { className: "mt-5 text-muted-foreground leading-relaxed", children: [
            /* @__PURE__ */ jsx("strong", { children: "Classic Techno Solutions (CTS)" }),
            " is a trusted provider of integrated technology, surveillance, security, communication, and infrastructure solutions with over",
            " ",
            /* @__PURE__ */ jsx("strong", { children: "25+ years of industry experience" }),
            ". Since our inception, we have been committed to delivering reliable, innovative, and cost-effective solutions that help organizations enhance security, improve communication, and streamline operations."
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: [
            "Over the years, we have built strong partnerships with leading global brands and are proud to be associated with renowned companies such as ",
            /* @__PURE__ */ jsx("strong", { children: "Panasonic" }),
            ",",
            /* @__PURE__ */ jsx("strong", { children: "Blue Star" }),
            ",",
            /* @__PURE__ */ jsx("strong", { children: "Polycom" }),
            ",",
            /* @__PURE__ */ jsx("strong", { children: "Honeywell" }),
            ", and",
            " ",
            " ",
            /* @__PURE__ */ jsx("strong", { children: "CP Plus" }),
            "serving as dealer and solution provider for their products and services."
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: "Our expertise spans a wide range of solutions including CCTV Surveillance Systems, Access Control & Security Solutions, Telecom & Communication Infrastructure, Audio Visual & Conference Room Solutions, Public Address Systems, Networking & IT Infrastructure, and Building Management & Integrated Technology Solutions." }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: "We serve diverse industries including corporate offices, manufacturing facilities, healthcare institutions, educational campuses, banking organizations, government establishments, hospitality businesses, and commercial enterprises." }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: "At CTS, our focus is on understanding client requirements and delivering customized solutions backed by quality products, technical expertise, and dependable after-sales support. Our commitment to excellence, customer satisfaction, and long-term partnerships has earned us the trust of clients across various sectors." }),
          /* @__PURE__ */ jsxs("p", { className: "mt-4 text-muted-foreground leading-relaxed", children: [
            "With ",
            /* @__PURE__ */ jsx("strong", { children: "25+ years of experience" }),
            ", CTS continues to empower organizations with technology solutions that drive security, connectivity, collaboration, and operational efficiency."
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-8 grid sm:grid-cols-2 gap-3", children: reasons.map((reason, index) => /* @__PURE__ */ jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 10 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: true },
              transition: { duration: 0.4, delay: index * 0.05 },
              className: "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3",
              children: [
                /* @__PURE__ */ jsx("span", { className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full gradient-brand text-primary-foreground", children: /* @__PURE__ */ jsx(Check, { size: 14 }) }),
                /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-foreground", children: reason })
              ]
            },
            reason
          )) })
        ]
      }
    )
  ] }) });
}
function Products() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);
  return /* @__PURE__ */ jsxs("section", { id: "products", className: "section bg-muted", children: [
    /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-brand", children: "Our Solutions" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground", children: "Every solution is designed, deployed and supported in-house — from surveillance to collaboration." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid md:grid-cols-2 gap-6", children: products.map((p, i) => /* @__PURE__ */ jsxs(
        motion.article,
        {
          id: `product-${p.id}`,
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-80px" },
          transition: { duration: 0.55, delay: i % 2 * 0.1 },
          className: "group scroll-mt-28 relative h-[420px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-elegant",
          children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: p.image,
                alt: p.title,
                loading: "lazy",
                width: 1280,
                height: 800,
                className: "absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10 flex h-full flex-col justify-end p-7", children: [
              /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan", children: p.tagline }),
              /* @__PURE__ */ jsx("h3", { className: "mt-2 font-display text-2xl sm:text-3xl font-semibold text-white", children: p.title }),
              /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-md text-sm text-white/75 leading-relaxed", children: p.description }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => setActive(p),
                  className: "mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white hover:text-brand",
                  children: [
                    "View More ",
                    /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
                  ]
                }
              )
            ] })
          ]
        },
        p.id
      )) })
    ] }),
    /* @__PURE__ */ jsx(ProductModal, { product: active, onClose: () => setActive(null) })
  ] });
}
function ProductModal({
  product,
  onClose
}) {
  return /* @__PURE__ */ jsx(AnimatePresence, { children: product && /* @__PURE__ */ jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 z-[60] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm",
      onClick: onClose,
      children: /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: 30, scale: 0.97 },
          transition: { duration: 0.3 },
          onClick: (e) => e.stopPropagation(),
          className: "relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "relative h-48 sm:h-64 overflow-hidden rounded-t-2xl", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: product.image,
                  alt: product.title,
                  className: "h-full w-full object-cover"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: onClose,
                  "aria-label": "Close",
                  className: "absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25",
                  children: /* @__PURE__ */ jsx(X, { size: 18 })
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "absolute bottom-5 left-6 right-6", children: [
                /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan", children: product.tagline }),
                /* @__PURE__ */ jsx("h3", { className: "mt-1 font-display text-2xl sm:text-3xl font-semibold text-white", children: product.title })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-6 sm:p-8", children: [
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground leading-relaxed max-w-3xl", children: product.description }),
              /* @__PURE__ */ jsx("div", { className: "mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: product.subcategories.map((s, i) => /* @__PURE__ */ jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.4, delay: i * 0.06 },
                  className: "group overflow-hidden rounded-xl border border-border bg-background transition-all hover:border-brand/40 hover:shadow-elegant",
                  children: [
                    /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] overflow-hidden bg-muted", children: /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: s.image,
                        alt: s.title,
                        loading: "lazy",
                        className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
                        onError: (e) => {
                          e.currentTarget.src = product.image;
                        }
                      }
                    ) }),
                    /* @__PURE__ */ jsxs("div", { className: "p-5", children: [
                      /* @__PURE__ */ jsx("h4", { className: "font-display text-base font-semibold text-foreground", children: s.title }),
                      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground leading-relaxed", children: s.description })
                    ] })
                  ]
                },
                s.id
              )) }),
              /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
                /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: "#contact",
                    onClick: onClose,
                    className: "inline-flex items-center gap-2 rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-elegant",
                    children: [
                      "Request a quote ",
                      /* @__PURE__ */ jsx(ArrowRight, { size: 14 })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: onClose,
                    className: "inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted",
                    children: "Close"
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  ) });
}
const industries = [
  { name: "Corporate Offices", icon: Building2 },
  { name: "Manufacturing", icon: Factory },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Education", icon: GraduationCap },
  { name: "Banking & Finance", icon: Landmark },
  { name: "Hospitality", icon: Hotel },
  { name: "Retail", icon: ShoppingBag },
  { name: "Residential Communities", icon: Home$1 },
  { name: "Government Organizations", icon: Shield }
];
function Industries() {
  return /* @__PURE__ */ jsx("section", { id: "industries", className: "section bg-background", children: /* @__PURE__ */ jsxs("div", { className: "container-page", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-brand", children: "Industries" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground", children: "Trusted across regulated and high-stakes industries." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4", children: industries.map((ind, i) => /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { duration: 0.4, delay: i * 0.05 },
        className: "group flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-brand hover:shadow-elegant",
        children: [
          /* @__PURE__ */ jsx("div", { className: "inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:gradient-brand group-hover:text-primary-foreground", children: /* @__PURE__ */ jsx(ind.icon, { size: 20 }) }),
          /* @__PURE__ */ jsx("div", { className: "font-display text-base font-semibold text-foreground", children: ind.name })
        ]
      },
      ind.name
    )) })
  ] }) });
}
const clients = [
  { name: "Mittal Builders" },
  { name: "Mittal Tower Commercials" },
  { name: "Mittal Court Commercials" },
  { name: "Mittal Ayurvedic College" },
  { name: "Gauridat Mittal School & Jr.College" },
  { name: "Mittal Hospital & Imaging Centre" },
  { name: "MPSP College" },
  { name: "Bombay Integrated Security (BIS) Pvt ltd" },
  { name: "Uttar Bhartiya Sangh (UBS)" },
  { name: "IISM Training Centre" },
  { name: "MPSP College" },
  { name: "Hindi Balvidhya Mandir School" },
  { name: "Richmond Residencies" },
  { name: "Convest & Manjula Bandani Jain Hospital" },
  { name: "Jain Vardhamaan Sanghrakh" },
  { name: "LIC Housing Finanace Ltd" },
  { name: "Kathiwada Leisures" },
  { name: "Associated Auto Parts" },
  { name: "Lodha Group" },
  { name: "Raheja Imperia" },
  { name: "Rasquinha Transcore Industries" }
];
function Clients() {
  const row = [...clients, ...clients];
  return /* @__PURE__ */ jsxs("section", { id: "clients", className: "section bg-muted", children: [
    /* @__PURE__ */ jsx("div", { className: "container-page", children: /* @__PURE__ */ jsxs("div", { className: "text-center max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-brand", children: "Clients" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground", children: "Organisations that rely on CTS every day." })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "relative mt-12 overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-muted to-transparent z-10" }),
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-muted to-transparent z-10" }),
      /* @__PURE__ */ jsx("div", { className: "flex w-max gap-4 animate-marquee", children: row.map((c, i) => /* @__PURE__ */ jsx(
        "div",
        {
          className: "flex h-20 w-48 shrink-0 items-center justify-center rounded-xl border border-border bg-card px-6",
          children: c.logo ? /* @__PURE__ */ jsx(
            "img",
            {
              src: c.logo,
              alt: c.name,
              loading: "lazy",
              className: "max-h-10 max-w-full object-contain opacity-70"
            }
          ) : /* @__PURE__ */ jsx("span", { className: "font-display text-base font-semibold tracking-tight text-muted-foreground", children: c.name })
        },
        `${c.name}-${i}`
      )) })
    ] })
  ] });
}
const testimonials = [
  {
    quote: "CTS deployed our enterprise IP surveillance across three sites with zero downtime. The clarity, analytics and remote access have transformed our security operations.",
    name: "Rahul Mehta",
    role: "Head of Security",
    company: "Nimbus Bank",
    avatar: "/images/testimonials/person1.jpg"
  },
  {
    quote: "Our face-recognition access control rollout was seamless. Staff entry is faster, audit trails are precise, and CTS support has been outstanding.",
    name: "Sarah Whitman",
    role: "Operations Director",
    company: "Helios Energy",
    avatar: "/images/testimonials/person2.jpg"
  },
  {
    quote: "From IP telephony to building intercoms, CTS unified our communication stack. Crystal-clear calls, modern dashboards and reliable uptime.",
    name: "Daniel Park",
    role: "IT Manager",
    company: "Vertex Health",
    avatar: "/images/testimonials/person3.jpg"
  },
  {
    quote: "The boardroom AV installation is world-class. Interactive panels, conferencing and automation work flawlessly — our hybrid meetings have never been better.",
    name: "Aisha Khan",
    role: "Head of Workplace",
    company: "Atlas Industries",
    avatar: "/images/testimonials/person1.jpg"
  }
];
function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 6e3);
    return () => clearInterval(t);
  }, [count]);
  const current = testimonials[index];
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "testimonials",
      className: "section relative overflow-hidden bg-background",
      children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 gradient-hero opacity-[0.04]" }),
        /* @__PURE__ */ jsxs("div", { className: "container-page relative", children: [
          /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-brand", children: "Testimonials" }),
            /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground", children: "What our clients say." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-12 relative max-w-4xl mx-auto", children: [
            /* @__PURE__ */ jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxs(
              motion.figure,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -20 },
                transition: { duration: 0.5 },
                className: "relative rounded-3xl border border-border bg-card/80 backdrop-blur p-8 sm:p-12 shadow-elegant",
                children: [
                  /* @__PURE__ */ jsx(
                    Quote,
                    {
                      size: 48,
                      className: "text-brand/15 absolute top-6 right-6"
                    }
                  ),
                  /* @__PURE__ */ jsxs("blockquote", { className: "font-display text-xl sm:text-2xl text-foreground leading-relaxed", children: [
                    '"',
                    current.quote,
                    '"'
                  ] }),
                  /* @__PURE__ */ jsxs("figcaption", { className: "mt-8 flex items-center gap-4", children: [
                    /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: current.avatar,
                        alt: current.name,
                        width: 56,
                        height: 56,
                        className: "h-14 w-14 rounded-full object-cover ring-2 ring-brand/20"
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("div", { className: "font-semibold text-foreground", children: current.name }),
                      /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
                        current.role,
                        " · ",
                        current.company
                      ] })
                    ] })
                  ] })
                ]
              },
              current.name
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setIndex((i) => (i - 1 + count) % count),
                  "aria-label": "Previous",
                  className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-brand hover:text-brand",
                  children: /* @__PURE__ */ jsx(ChevronLeft, { size: 18 })
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: testimonials.map((_, i) => /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setIndex(i),
                  "aria-label": `Go to testimonial ${i + 1}`,
                  className: `h-2 rounded-full transition-all ${i === index ? "w-8 gradient-brand" : "w-2 bg-border"}`
                },
                i
              )) }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setIndex((i) => (i + 1) % count),
                  "aria-label": "Next",
                  className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground hover:border-brand hover:text-brand",
                  children: /* @__PURE__ */ jsx(ChevronRight, { size: 18 })
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  );
}
const supportServices = [
  {
    icon: Wrench,
    title: "Installation Support",
    description: "Certified engineers deploy and commission your systems with precision and minimal disruption."
  },
  {
    icon: FileCheck,
    title: "AMC Services",
    description: "Annual maintenance contracts that keep your infrastructure performing at peak reliability."
  },
  {
    icon: Headphones,
    title: "Remote Assistance",
    description: "Secure remote diagnostics and rapid resolution from our technical operations center."
  },
  {
    icon: Lightbulb,
    title: "Technical Consultation",
    description: "Advisory and design services from engineers who understand enterprise environments."
  },
  {
    icon: ArrowUpCircle,
    title: "System Upgrades",
    description: "Future-ready upgrades and migrations that extend the life and value of your investment."
  },
  {
    icon: ShieldCheck,
    title: "24/7 Technical Support",
    description: "Round-the-clock helpdesk and on-site response — because critical systems never sleep."
  }
];
function Support() {
  return /* @__PURE__ */ jsxs("section", { id: "support", className: "section bg-ink relative overflow-hidden", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0 opacity-20",
        "aria-hidden": true,
        style: {
          backgroundImage: "radial-gradient(circle at 1px 1px, oklch(0.74 0.14 230 / 0.5) 1px, transparent 0)",
          backgroundSize: "28px 28px"
        }
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand/20 blur-3xl" }),
    /* @__PURE__ */ jsx("div", { className: "absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent-cyan/20 blur-3xl" }),
    /* @__PURE__ */ jsxs("div", { className: "container-page relative", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan", children: "Support" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-white/70", children: "From day-one installation through years of operation, CTS stands beside your team with disciplined, proactive support." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: supportServices.map((s, i) => /* @__PURE__ */ jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.5, delay: i * 0.06 },
          className: "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-accent-cyan/40 hover:bg-white/10",
          children: [
            /* @__PURE__ */ jsx("div", { className: "inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-brand text-primary-foreground shadow-elegant", children: /* @__PURE__ */ jsx(s.icon, { size: 20 }) }),
            /* @__PURE__ */ jsx("h3", { className: "mt-5 font-display text-lg font-semibold text-white", children: s.title }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-white/65 leading-relaxed", children: s.description })
          ]
        },
        s.title
      )) })
    ] })
  ] });
}
function Contact() {
  const [status, setStatus] = useState("idle");
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
    e.target.reset();
    setTimeout(() => setStatus("idle"), 4e3);
  };
  return /* @__PURE__ */ jsx("section", { id: "contact", className: "section bg-muted", children: /* @__PURE__ */ jsxs("div", { className: "container-page grid lg:grid-cols-2 gap-12", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.6 },
        children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-brand", children: "Contact" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-3 font-display text-3xl sm:text-4xl font-semibold text-foreground", children: "Request a consultation." }),
          /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground", children: "Tell us about your project. Our engineering team will respond within one business day." }),
          /* @__PURE__ */ jsxs("ul", { className: "mt-8 space-y-5", children: [
            /* @__PURE__ */ jsxs(InfoRow, { icon: MapPin, title: "Office", children: [
              contact.address.line1,
              /* @__PURE__ */ jsx("br", {}),
              contact.address.line2,
              /* @__PURE__ */ jsx("br", {}),
              contact.address.city,
              ", ",
              contact.address.country
            ] }),
            /* @__PURE__ */ jsx(InfoRow, { icon: Phone, title: "Phone", children: /* @__PURE__ */ jsx("div", { className: "space-y-1", children: contact.phones.map((phone) => /* @__PURE__ */ jsx(
              "a",
              {
                href: phone.href,
                className: "block hover:text-brand",
                children: phone.label
              },
              phone.href
            )) }) }),
            /* @__PURE__ */ jsx(InfoRow, { icon: Mail, title: "Email", children: /* @__PURE__ */ jsx("a", { href: contact.emailHref, className: "hover:text-brand", children: contact.email }) }),
            /* @__PURE__ */ jsx(InfoRow, { icon: Clock, title: "Working Hours", children: contact.hours })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: contact.whatsappHref,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-elegant transition-transform hover:scale-[1.03]",
                children: [
                  /* @__PURE__ */ jsx(MessageCircle, { size: 16 }),
                  " WhatsApp"
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: contact.phones[0].href,
                className: "inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-elegant transition-transform hover:scale-[1.03]",
                children: [
                  /* @__PURE__ */ jsx(Phone, { size: 16 }),
                  " Call us"
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: contact.emailHref,
                className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand hover:text-brand",
                children: [
                  /* @__PURE__ */ jsx(Mail, { size: 16 }),
                  " Email us"
                ]
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.form,
      {
        onSubmit: handleSubmit,
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.6, delay: 0.1 },
        className: "rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsx(Field, { label: "Name", name: "name", required: true }),
            /* @__PURE__ */ jsx(Field, { label: "Company", name: "company" }),
            /* @__PURE__ */ jsx(Field, { label: "Email", name: "email", type: "email", required: true }),
            /* @__PURE__ */ jsx(Field, { label: "Phone", name: "phone" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4", children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-foreground mb-2", children: "Requirement" }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                name: "requirement",
                required: true,
                defaultValue: "",
                className: "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select a solution area" }),
                  /* @__PURE__ */ jsx("option", { children: "Video Surveillance" }),
                  /* @__PURE__ */ jsx("option", { children: "Access Control" }),
                  /* @__PURE__ */ jsx("option", { children: "Telecom Solutions" }),
                  /* @__PURE__ */ jsx("option", { children: "Audio Visual Solutions" }),
                  /* @__PURE__ */ jsx("option", { children: "Support / AMC" }),
                  /* @__PURE__ */ jsx("option", { children: "Other" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-4", children: [
            /* @__PURE__ */ jsx("label", { className: "block text-xs font-semibold text-foreground mb-2", children: "Message" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                name: "message",
                required: true,
                rows: 5,
                maxLength: 1e3,
                className: "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              type: "submit",
              className: "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:scale-[1.01]",
              children: [
                /* @__PURE__ */ jsx(Send, { size: 16 }),
                status === "sent" ? "Request sent — we'll be in touch" : "Request Consultation"
              ]
            }
          )
        ]
      }
    )
  ] }) });
}
function InfoRow({
  icon: Icon,
  title,
  children
}) {
  return /* @__PURE__ */ jsxs("li", { className: "flex gap-4", children: [
    /* @__PURE__ */ jsx("span", { className: "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand", children: /* @__PURE__ */ jsx(Icon, { size: 18 }) }),
    /* @__PURE__ */ jsxs("div", { className: "text-sm", children: [
      /* @__PURE__ */ jsx("div", { className: "font-semibold text-foreground", children: title }),
      /* @__PURE__ */ jsx("div", { className: "text-muted-foreground", children })
    ] })
  ] });
}
function Field({
  label,
  name,
  type = "text",
  required
}) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("label", { className: "block text-xs font-semibold text-foreground mb-2", children: [
      label,
      required && /* @__PURE__ */ jsx("span", { className: "text-brand", children: " *" })
    ] }),
    /* @__PURE__ */ jsx(
      "input",
      {
        name,
        type,
        required,
        maxLength: 200,
        className: "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
      }
    )
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "bg-ink text-white/80", children: [
    /* @__PURE__ */ jsxs("div", { className: "container-page py-14 grid md:grid-cols-4 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-lg gradient-brand text-primary-foreground font-bold", children: "C" }),
          /* @__PURE__ */ jsx("span", { className: "font-display text-lg font-semibold text-white", children: site.name })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "mt-4 max-w-md text-sm leading-relaxed text-white/60", children: [
          site.fullName,
          ". ",
          site.description
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 flex gap-3", children: /* @__PURE__ */ jsx(
          "a",
          {
            href: `mailto:${contact.email}`,
            "aria-label": "Email",
            className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 hover:border-accent-cyan hover:text-accent-cyan transition-colors",
            children: /* @__PURE__ */ jsx(Mail, { size: 16 })
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-display text-sm font-semibold text-white", children: "Navigate" }),
        /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-2 text-sm", children: site.nav.map((n) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "a",
          {
            href: n.href,
            className: "text-white/60 hover:text-white transition-colors",
            children: n.label
          }
        ) }, n.href)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-display text-sm font-semibold text-white", children: "Contact" }),
        /* @__PURE__ */ jsxs("ul", { className: "mt-4 space-y-2 text-sm text-white/60", children: [
          /* @__PURE__ */ jsx("li", { children: contact.address.line1 }),
          /* @__PURE__ */ jsxs("li", { children: [
            contact.address.city,
            ", ",
            contact.address.country
          ] }),
          contact.phones.map((phone) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: phone.href, className: "hover:text-white", children: phone.label }) }, phone.href)),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: contact.emailHref, className: "hover:text-white", children: contact.email }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxs("div", { className: "container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " ",
        site.fullName,
        ". All rights reserved."
      ] }),
      /* @__PURE__ */ jsx("span", { children: "Engineered for reliability." })
    ] }) })
  ] });
}
const actions = [
  {
    label: "WhatsApp",
    href: contact.whatsappHref,
    icon: MessageCircle,
    bg: "bg-[#25D366] hover:bg-[#1ebe57]",
    external: true
  },
  {
    label: "Call us",
    href: contact.phones[0].href,
    icon: Phone,
    bg: "bg-brand hover:opacity-90"
  },
  {
    label: "Email us",
    href: contact.emailHref,
    icon: Mail,
    bg: "bg-accent-cyan hover:opacity-90"
  }
];
function FloatingActions() {
  return /* @__PURE__ */ jsx("div", { className: "fixed right-4 sm:right-6 bottom-4 sm:bottom-6 z-[70] flex flex-col items-end gap-3", children: actions.map((a) => /* @__PURE__ */ jsxs(
    "a",
    {
      href: a.href,
      target: a.external ? "_blank" : void 0,
      rel: a.external ? "noopener noreferrer" : void 0,
      "aria-label": a.label,
      className: "group flex items-center gap-3",
      children: [
        /* @__PURE__ */ jsx("span", { className: "rounded-full bg-ink/85 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity", children: a.label }),
        /* @__PURE__ */ jsx(
          "span",
          {
            className: `inline-flex h-12 w-12 items-center justify-center rounded-full text-white shadow-elegant transition-transform hover:scale-110 ${a.bg}`,
            children: /* @__PURE__ */ jsx(a.icon, { size: 20 })
          }
        )
      ]
    },
    a.label
  )) });
}
function Home() {
  return /* @__PURE__ */ jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(About, {}),
    /* @__PURE__ */ jsx(Products, {}),
    /* @__PURE__ */ jsx(Industries, {}),
    /* @__PURE__ */ jsx(Clients, {}),
    /* @__PURE__ */ jsx(Testimonials, {}),
    /* @__PURE__ */ jsx(Support, {}),
    /* @__PURE__ */ jsx(Contact, {}),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(FloatingActions, {})
  ] });
}
export {
  Home as component
};

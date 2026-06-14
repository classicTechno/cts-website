import { motion } from "framer-motion";
import { Check } from "lucide-react";

const reasons = [
  "25+ Years of Industry Experience",
  "Authorized Brand Partnerships",
  "End-to-End Technology Solutions",
  "Customized Deployments",
  "Quality Products & Services",
  "Annual Maintenance Contracts",
  "Technical Expertise",
  "Reliable After-Sales Support",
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
              alt="CTS Technology Solutions"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/30 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-6 -right-6 hidden sm:flex flex-col items-center justify-center h-32 w-32 rounded-2xl gradient-brand text-primary-foreground shadow-elegant">
            <span className="font-display text-3xl font-bold">25+</span>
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
            25+ Years of Excellence in Security, Communication & Technology
            Solutions
          </h2>

          <p className="mt-5 text-muted-foreground leading-relaxed">
            <strong>Classic Techno Solutions (CTS)</strong> is a trusted
            provider of integrated technology, surveillance, security,
            communication, and infrastructure solutions with over{" "}
            <strong>25+ years of industry experience</strong>. Since our
            inception, we have been committed to delivering reliable,
            innovative, and cost-effective solutions that help organizations
            enhance security, improve communication, and streamline operations.
          </p>

          <p className="mt-4 text-muted-foreground leading-relaxed">
            Over the years, we have built strong partnerships with leading
            global brands and are proud to be associated with renowned
            companies such as <strong>Panasonic</strong>,
            <strong>Blue Star</strong>,<strong>Polycom</strong>,<strong>Honeywell</strong>, and{" "} <strong>CP Plus</strong> 
            serving as dealer and
            solution provider for their products and services.
          </p>

          <p className="mt-4 text-muted-foreground leading-relaxed">
            Our expertise spans a wide range of solutions including CCTV
            Surveillance Systems, Access Control & Security Solutions, Telecom
            & Communication Infrastructure, Audio Visual & Conference Room
            Solutions, Public Address Systems, Networking & IT Infrastructure,
            and Building Management & Integrated Technology Solutions.
          </p>

          <p className="mt-4 text-muted-foreground leading-relaxed">
            We serve diverse industries including corporate offices,
            manufacturing facilities, healthcare institutions, educational
            campuses, banking organizations, government establishments,
            hospitality businesses, and commercial enterprises.
          </p>

          <p className="mt-4 text-muted-foreground leading-relaxed">
            At CTS, our focus is on understanding client requirements and
            delivering customized solutions backed by quality products,
            technical expertise, and dependable after-sales support. Our
            commitment to excellence, customer satisfaction, and long-term
            partnerships has earned us the trust of clients across various
            sectors.
          </p>

          <p className="mt-4 text-muted-foreground leading-relaxed">
            With <strong>25+ years of experience</strong>, CTS continues to
            empower organizations with technology solutions that drive
            security, connectivity, collaboration, and operational efficiency.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full gradient-brand text-primary-foreground">
                  <Check size={14} />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {reason}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "CTS deployed our enterprise IP surveillance across three sites with zero downtime. The clarity, analytics and remote access have transformed our security operations.",
    name: "Rahul Mehta",
    role: "Head of Security",
    company: "Nimbus Bank",
    avatar: "/images/testimonials/person1.jpg",
  },
  {
    quote:
      "Our face-recognition access control rollout was seamless. Staff entry is faster, audit trails are precise, and CTS support has been outstanding.",
    name: "Sarah Whitman",
    role: "Operations Director",
    company: "Helios Energy",
    avatar: "/images/testimonials/person2.jpg",
  },
  {
    quote:
      "From IP telephony to building intercoms, CTS unified our communication stack. Crystal-clear calls, modern dashboards and reliable uptime.",
    name: "Daniel Park",
    role: "IT Manager",
    company: "Vertex Health",
    avatar: "/images/testimonials/person3.jpg",
  },
  {
    quote:
      "The boardroom AV installation is world-class. Interactive panels, conferencing and automation work flawlessly — our hybrid meetings have never been better.",
    name: "Aisha Khan",
    role: "Head of Workplace",
    company: "Atlas Industries",
    avatar: "/images/testimonials/person1.jpg",
  },
];

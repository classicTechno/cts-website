// Edit categories and subcategories here.
// Replace `image` with any file under /public/images/products/.
export type Subcategory = {
  id: string;
  title: string;
  image: string;
  description: string;
};

export type Product = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  subcategories: Subcategory[];
};

export const products: Product[] = [
  {
    id: "video-surveillance",
    title: "Video Surveillance",
    tagline: "See everything. Miss nothing.",
    description:
      "Advanced surveillance systems providing real-time monitoring, intelligent analytics and complete security visibility.",
    image: "/images/products/surveillance.jpg",
    subcategories: [
      {
        id: "ip-surveillance",
        title: "IP Surveillance Video",
        image: "/images/products/sub-ip-surveillance.jpg",
        description:
          "Network-based surveillance solutions delivering HD and 4K video quality, centralized management, remote monitoring and intelligent analytics.",
      },
      {
        id: "hd-cvi",
        title: "HD-CVI",
        image: "/images/products/sub-hdcvi.jpg",
        description:
          "High-definition surveillance over coaxial infrastructure enabling cost-effective upgrades with superior image quality.",
      },
      {
        id: "wifi-ptz",
        title: "WiFi PTZ Cameras",
        image: "/images/products/sub-ptz.jpg",
        description:
          "Wireless pan-tilt-zoom cameras providing remote viewing, intelligent tracking and wide-area monitoring.",
      },
    ],
  },
  {
    id: "access-control",
    title: "Access Control",
    tagline: "Smart, secure, contactless.",
    description:
      "Intelligent access management solutions designed to protect facilities and streamline workforce management.",
    image: "/images/products/access-control.jpg",
    subcategories: [
      {
        id: "face-recognition",
        title: "Face Recognition",
        image: "/images/products/sub-face.jpg",
        description:
          "AI-powered facial authentication solutions enabling secure, contactless and efficient access control and attendance.",
      },
      {
        id: "fingerprint",
        title: "Fingerprint Systems",
        image: "/images/products/sub-fingerprint.jpg",
        description:
          "Biometric attendance and access control systems delivering accurate identification and workforce management.",
      },
      {
        id: "rfid",
        title: "RFID Systems",
        image: "/images/products/sub-rfid.jpg",
        description:
          "Smart card and RFID-based solutions for secure access management, attendance and visitor control.",
      },
    ],
  },
  {
    id: "telecom",
    title: "Telecom Solutions",
    tagline: "Connect every conversation.",
    description:
      "Reliable communication technologies that improve connectivity and collaboration across your organization.",
    image: "/images/products/telecom.jpg",
    subcategories: [
      {
        id: "ip-communication",
        title: "IP Based Communication",
        image: "/images/products/sub-voip.jpg",
        description:
          "Advanced IP telephony and VoIP infrastructure providing scalable and efficient PRI based business communication.",
      },
      {
        id: "digital-kts",
        title: "Digital KTS",
        image: "/images/products/sub-kts.jpg",
        description:
          "Digital key telephone systems supporting seamless PRI internal and external communication.",
      },
      {
        id: "intercoms",
        title: "Building Intercoms",
        image: "/images/products/sub-intercom.jpg",
        description:
          "Audio and video intercom systems designed for residential, commercial and industrial applications.",
      },
    ],
  },
  {
    id: "audio-visual",
    title: "Audio Visual Solutions",
    tagline: "Collaboration, reimagined.",
    description:
      "Professional collaboration technologies designed for modern workplaces, boardrooms and institutions.",
    image: "/images/products/av.jpg",
    subcategories: [
      {
        id: "video-conferencing",
        title: "Video Conferencing",
        image: "/images/products/sub-vc.jpg",
        description:
          "Professional conferencing usb studio bars solutions enabling seamless communication and collaboration.",
      },
      {
        id: "boardroom",
        title: "Board Room Solutions",
        image: "/images/products/sub-boardroom.jpg",
        description:
          "Integrated boardroom technologies including displays, automation, audio systems and collaboration tools.",
      },
      {
        id: "projectors",
        title: "Projectors",
        image: "/images/products/sub-projector.jpg",
        description:
          "High-performance projection solutions for corporate, educational and training environments.",
      },
      {
        id: "conference-phones",
        title: "Conferencing Phones",
        image: "/images/products/sub-confphone.jpg",
        description:
          "Enterprise-grade conferencing three & four dimensional devices delivering crystal-clear communication.",
      },
      {
        id: "interactive-panels",
        title: "Interactive Panels",
        image: "/images/products/sub-panel.jpg",
        description:
          "Touch-enabled collaboration displays designed for meetings, presentations, training and education.",
      },
    ],
  },
];

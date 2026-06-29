export const COMPANY = {
  name: "Climb Unique Global Limited",
  tagline: "Nigeria's Trusted Logistics & Freight Partner",
  rc: "RC No: 7373467",
  address: "No. 17 Commercial Road, Apapa, Lagos, Nigeria",
  phones: ["08032309481", "08052240228", "08111156198"],
  whatsapp: "2348111156198",
  email: "climbuniqueltd@gmail.com",
  social: "climbuniqueltd",
  founded: "2022",
};

// Edit the Port Harcourt details below with the real address/phone when ready.
export const LOCATIONS = [
  {
    id: "lagos",
    city: "Lagos (Head Office)",
    address: "No. 17 Commercial Road, Apapa, Lagos, Nigeria",
    mapQuery: "17+Commercial+Road+Apapa+Lagos",
  },
  // {
  //   id: "port-harcourt",
  //   city: "Port Harcourt",
  //   address: "Port Harcourt, Rivers State, Nigeria", // TODO: replace with exact address
  //   mapQuery: "Port+Harcourt+Rivers+State+Nigeria",
  // },
];

export const SERVICES = [
  {
    id: "customs-clearing",
    title: "Custom Clearing",
    icon: "MapPin",
    color: "blue",
    short: "Fast-track, normal, and bond shipment clearing at all Nigerian ports of entry.",
    description:
      "We handle all import and export shipment clearing with speed and precision. Our licensed team processes PAAR, Form M, and all necessary documentation before your vessel arrives, eliminating delays and demurrage costs.",
    features: [
      "Duty processing & assessment",
      "NAFDAC & SON compliance advisory",
      "Export documentation",
      "Demurrage prevention",
      "Fast-track & bond shipments",
      "Pre-vessel documentation",
    ],
  },
  {
    id: "haulage",
    title: "Haulage & Transport",
    icon: "Truck",
    color: "cyan",
    short: "Dedicated fleet of 10 trucks with GIT insurance for safe, tracked containerized cargo transport.",
    description:
      "Our owned fleet of 10 trucks and trusted trucking partners move your containers safely from port to your warehouse door. Every vehicle is GPS-tracked, fully insured under GIT, and operated by rigorously trained drivers.",
    features: [
      "Container cargo operations",
      "Real-time GPS tracking",
      "GIT insurance coverage",
      "Certified driver program",
      "Journey management systems",
      "Waybill documentation",
    ],
  },
  {
    id: "ocean-freight",
    title: "Ocean Freight",
    icon: "Anchor",
    color: "blue",
    short: "Full sea freight solutions from pre-vessel documentation to port clearance.",
    description:
      "We manage the full lifecycle of your ocean freight shipment — from pre-arrival documentation through to customs clearing and final delivery. Our team coordinates with shipping lines and terminal operators to save you time and money.",
    features: [
      "FCL & LCL shipments",
      "Pre-arrival documentation",
      "Shipping line coordination",
      "Terminal handling",
      "Freight forwarding",
      "Cost optimization",
    ],
  },
  {
    id: "air-freight",
    title: "Air Freight",
    icon: "Plane",
    color: "cyan",
    short: "Swift air cargo handling and customs processing at MMIA and other airports.",
    description:
      "For time-sensitive cargo, our air freight service ensures rapid customs clearance and onward delivery. We handle all documentation and regulatory requirements for smooth, fast processing.",
    features: [
      "Airport customs clearance",
      "Express documentation",
      "MMIA coordination",
      "Temperature-sensitive cargo",
      "Regulatory compliance",
      "Last-mile delivery",
    ],
  },
  {
    id: "documentation",
    title: "Documentation & Compliance",
    icon: "FileText",
    color: "gold",
    short: "Expert handling of all import/export documentation and NCS compliance.",
    description:
      "Navigating Nigeria Customs Service requirements requires expertise. We handle every document — PAAR, Form M, Bill of Lading, SON/NAFDAC certifications — and keep your operations compliant with evolving regulations.",
    features: [
      "PAAR & Form M processing",
      "NCS compliance advisory",
      "Insurance facilitation",
      "Tariff classification (CCCN)",
      "Prohibited goods advisory",
      "Import/export licensing",
    ],
  },
  {
    id: "supply-chain",
    title: "Supply Chain Solutions",
    icon: "Package",
    color: "gold",
    short: "End-to-end logistics strategy for multinationals operating in Nigeria.",
    description:
      "From farm to refrigerator, factory to warehouse — we provide comprehensive supply chain support that protects global brands and optimizes the local delivery chain for multinationals and large enterprises in Nigeria.",
    features: [
      "Supply chain consulting",
      "Multi-modal coordination",
      "Dedicated fleet options",
      "Port-to-door solutions",
      "Rail & waterway movement",
      "Brand-protection logistics",
    ],
  },
];

export const TEAM = [
  {
    initials: "SW",
    name: "Sarah Y. Wotta",
    role: "Managing Director",
    experience: "15+ years in shipping & logistics",
    color: "#1A4FBB",
    bio: "With over 15 years in the industry, Sarah has worked with major players including Maersk Line and Medlog Logistics, bringing world-class operational standards to every client engagement. Her leadership drives Climb Unique's vision to be Nigeria's preferred haulage provider.",
    credentials: ["Maersk Line", "Medlog Logistics"],
  },
  {
    initials: "WJ",
    name: "Wotta John Omaji",
    role: "Transportation Manager",
    experience: "10+ years in port & cargo ops",
    color: "#0B7B99",
    bio: "John's decade of experience spans Kerildbert Logistics, Kaya Africa, and Lori Systems. His expertise in both port and cargo operations ensures seamless transportation management across all routes.",
    credentials: ["Masters & PGD — Business Administration", "B.Sc — Maths Statistics", "Kerildbert Logistics", "Lori Systems"],
  },

];

export const CLIENTS = [
  "CCLE Rubber FZE",
  "Bodo Moller Nigeria Ltd",
  "Maersk Line",
  "Xintra Solar FZE",
  "Rayzonance",
  "Top Kabod",
  "Wal-Kolinton Comms",
  "Waxtee Nigeria Ltd",
  "Essence Crop",
  "Rohren Biotech",
];

export const VALUES = [
  { title: "Safety", desc: "Zero-compromise approach to cargo and road safety across all operations." },
  { title: "Professionalism", desc: "Licensed, certified, and accountable at every step of the process." },
  { title: "Customer Satisfaction", desc: "Your cargo, your timeline, your peace of mind — always the priority." },
  { title: "Integrity", desc: "Transparent pricing, honest communication, and no hidden charges." },
  { title: "Innovation", desc: "Leveraging technology for real-time tracking and smarter logistics." },
  { title: "Teamwork", desc: "A unified team with diverse expertise working toward one goal." },
];

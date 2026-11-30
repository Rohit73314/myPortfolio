// Portfolio data for Rohit Singh

export const personalInfo = {
  name: "Rohit Singh",
  role: "Backend Developer",
  tagline: "Building scalable web applications with modern technologies",
  email: "singhrohit73314@gmail.com",
  phone: "+91 9667305448",
  location: "Delhi, India",
  linkedin: "https://www.linkedin.com/in/rohit-singh-913016229/",
  github: "https://github.com/Rohit73314",
  resumeUrl: "/RohitCv.pdf"
};

export const about = {
  description:
    "Passionate Backend Developer with 2+ years of experience specializing in PHP, Laravel, React, and Next.js. I build and optimize scalable web applications with a focus on performance, clean code, and seamless user experiences. My expertise spans API integration, backend optimization, and modern frontend development.",
  highlights: [
    "1.5+ years of professional development experience",
    "Specialized in Laravel, React, Next.js, and MySQL",
    "Built travel & hotel platforms handling 10K+ bookings",
    "Expert in CRM systems, API integration & performance optimization"
  ],
  stats: [
    { label: "Years Of Experience", value: "2+" },
    { label: "CRM Features Delivered", value: "20+" },,
    { label: "Performance Gain", value: "30%" },
    { label: "Client Satisfaction", value: "100%" }
  ]
};

export const experience = [
  {
    id: 1,
    company: "Nibble Software Technologies PVT LTD",
    position: "Jr. Backend Developer",
    duration: "April 2025 - Present",
    location: "Delhi, India",
    type: "Full-time",
    responsibilities: [
      "Designed and shipped multi-tenant CRM platforms (Travel, Aviation & Hotel) in Laravel + React/Next.js stack",
      "Integrated REST APIs (Tripjack, HyperGuest, Hotelbeds, Just Click Pay, SendGrid) and optimised backend logic, cutting load times by 40%",
      "Built AI-driven package generator and subscription billing flow for TravoByte (Razorpay + WhatsApp Cloud API)",
      "Collaborated with UI/UX and QA teams to deliver scalable features handling high traffic and concurrent bookings"
    ],
    technologies: ["Laravel", "Next.js", "PHP", "MySQL", "REST APIs", "Razorpay", "WhatsApp API"]
  },
  {
    id: 2,
    company: "Nibble Software Technologies PVT LTD",
    position: "Backend Developer - Trainee",
    duration: "Aug 2024 - Mar 2025",
    location: "Delhi, India",
    type: "Trainee",
    responsibilities: [
      "Assisted in designing and maintaining server-side logic using Laravel for CRM applications",
      "Contributed to feature enhancements, bug fixes, and backend performance optimisation",
      "Improved system stability through rigorous testing and code reviews",
      "Learned best practices in scalable backend architecture"
    ],
    technologies: ["Laravel", "PHP", "MySQL", "JS", "Git"]
  }
];

// Helper: Microlink screenshot proxy (no API key needed)
const shot = (url) =>
  `https://api.microlink.io/?url=${encodeURIComponent(
    url
  )}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800&waitUntil=load`;

export const projects = [
  {
    id: 1,
    title: "TravoByte",
    subtitle: "AI-Powered Multi-Tenant Travel CRM (SaaS)",
    description:
      "CRM 3.0 for travel agencies: AI query intake from WhatsApp and email, AI day-wise itinerary builder, WhatsApp team inbox, payment verification and trip operations in one dashboard.",
    longDescription:
      "TravoByte CRM 3.0 is a multi-tenant SaaS built for travel agencies. It captures queries from WhatsApp, email, Meta ads and Google Sheets, auto-assigns them by destination, builds day-wise itineraries with AI, runs a shared WhatsApp inbox with reminders and campaigns, verifies payments and runs trips with a calendar and duty slips. Every agency gets an isolated workspace with role-based access.",
    role:
      "Backend developer: built modules across AI query intake, itinerary builder, WhatsApp Cloud API inbox, payment verification and trip operations.",
    features: [
      "AI query intake from WhatsApp & email with destination-based auto-assignment",
      "AI day-wise itinerary builder with PDF import and branded PDF export",
      "WhatsApp Cloud API team inbox, templates, campaigns and auto reminders",
      "Payment proof verification (bulk) and PDF receipts",
      "Trip calendar, driver management and WhatsApp duty slips",
      "Multi-tenant data isolation, encrypted record IDs, role-based access",
      "Live sales, source, conversion and staff-performance reports"
    ],
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "REST APIs",
      "Razorpay",
      "WhatsApp Cloud API",
      "AI Integration"
    ],
    integrations: [
      "Flight APIs",
      "Hotel APIs",
      "Razorpay",
      "WhatsApp Cloud API",
      "AI / LLM"
    ],
    highlights: [
      { label: "WhatsApp Cloud API", icon: "whatsapp" },
      { label: "AI Itinerary Builder", icon: "ai" },
      { label: "Multi-Tenant SaaS", icon: "crm" }
    ],
    category: "SaaS / CRM",
    image: shot("https://www.travobyte.com/"),
    link: "https://www.travobyte.com/",
    altLink: "https://crm.travobyte.com/",
    github: "",
    status: "Live",
    impact: "Multi-tenant SaaS used by 90+ travel agencies"
  },
  {
    id: 2,
    title: "VisaDesk",
    subtitle: "AI-Powered Visa Processing CRM & B2B/B2C Portal",
    description:
      "End-to-end visa management platform combining a public visa checklist & application storefront, a B2C customer tracking portal, a B2B agent workspace with wallet billing, and an AI-assisted staff CRM.",
    longDescription:
      "VisaDesk streamlines the complete visa lifecycle across three portals: Public Site, B2B Agent Portal and Internal Staff CRM. Customers and agents can look up country-specific checklists, download application forms, bulk-upload documents with AI-assisted verification and combined passport detection, pay via Razorpay or agent wallets, and track application progress in real time.",
    role:
      "Sole backend developer: designing the multi-portal architecture, AI document verification flow, encrypted storage, payments and wallet ledger.",
    features: [
      "Dynamic Visa Checklist & Country Master with downloadable PDF application forms and B2B/B2C fee structures",
      "AI-powered document verification, bulk-upload auto-classification, combined passport front/back detection, and one-click staff approval",
      "Encrypted document storage (AES-256-GCM) with SHA-256 integrity checks and per-file AI privacy locks",
      "Multi-portal RBAC for Super Admin, Manager, Executive, Accountant, B2B Agents (KYC + Wallet), and B2C Customers",
      "Razorpay payment gateway & webhook integration, agent wallet ledger, and automated PDF invoicing",
      "Lead capture & scoring, follow-up tracking, embassy status monitoring, and automated email/messaging workflows"
    ],
    technologies: [
      "Laravel 12",
      "PHP 8.2",
      "MySQL",
      "Blade",
      "JavaScript",
      "Bootstrap",
      "REST APIs",
      "Razorpay",
      "AI Integration"
    ],
    integrations: [
      "Razorpay Payments & Webhooks",
      "AI Document Verification",
      "Embassy Monitor",
      "Email / Messaging"
    ],
    highlights: [
      { label: "AI Document Review", icon: "ai" },
      { label: "Razorpay & Wallets", icon: "razorpay" },
      { label: "B2B + B2C CRM", icon: "crm" }
    ],
    category: "SaaS / CRM",
    image: "", // TODO: add 2-3 screenshots (dummy data) or an architecture diagram
    link: "", // no public link yet: hide the "Visit" button when empty
    github: "",
    status: "In Development",
    impact:
      "Designed to automate visa checklist verification, AI document review and multi-portal B2B/B2C workflows"
  },
  {
    id: 3,
    title: "Brhamman",
    subtitle: "Multi-API Hotel Booking Platform",
    description:
      "Hotel booking platform aggregating Tripjack, HyperGuest and Hotelbeds plus an own-inventory engine. Agents can add their own properties and manage bookings end-to-end.",
    longDescription:
      "Brhamman pulls hotel inventory from Tripjack, HyperGuest and Hotelbeds and merges it with the agency's own inventory. Agents get a unified search, price comparison, hold & voucher flow, with role-based dashboards for managers and front-desk staff.",
    features: [
      "Tripjack, HyperGuest & Hotelbeds API integration",
      "Own hotel inventory module (rooms, rates, blackout dates)",
      "Unified search across all suppliers with price compare",
      "Agent management with mark-up, commission & wallet",
      "Booking, hold, voucher & cancellation workflow",
      "Role-based dashboards (Admin / Agent / Manager)"
    ],
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "REST APIs",
      "Tripjack API",
      "HyperGuest API",
      "Hotelbeds API"
    ],
    integrations: ["Tripjack", "HyperGuest", "Hotelbeds"],
    highlights: [
      { label: "Tripjack", icon: "plane" },
      { label: "HyperGuest", icon: "hotel" },
      { label: "Hotelbeds", icon: "bed" }
    ],
    category: "Hotel Booking",
    image: shot("https://www.brhamman.com/login"), // TODO: swap for a dashboard screenshot
    link: "https://www.brhamman.com/login",
    github: "",
    status: "Live",
    impact: "Unified hotel inventory across 3 major suppliers + own inventory"
  },
  {
    id: 4,
    title: "Punjab Aviation",
    subtitle: "Flight Inventory & Booking Platform",
    description:
      "Flight CRM with its own inventory engine, end-to-end booking flow and multi-staff workspace. Agents can hold seats, issue tickets and manage post-sales, all from a single dashboard.",
    longDescription:
      "Punjab Aviation goes beyond a regular CRM. The platform maintains its own flight inventory, supports a full booking flow (search → hold → pay → issue) and allows multiple staff roles to collaborate on every booking with audit trails.",
    features: [
      "Own flight inventory management (routes, fares, seats, fixed departure)",
      "Complete booking flow: search → hold → confirm → ticket",
      "Multi-staff workspace with role-based permissions",
      "Customer & lead management built-in",
      "Payment receipt, refund & cancellation tracking",
      "Inventory & sales reports with date filters"
    ],
    technologies: ["Laravel", "PHP", "MySQL", "REST APIs", "jQuery", "Bootstrap"],
    category: "CRM / Aviation",
    image: shot("https://www.punjabaviation.com/login"), // TODO: swap for a dashboard screenshot
    link: "https://www.punjabaviation.com/login",
    github: "",
    status: "Live",
    impact: "Powers an aviation business with its own inventory & booking engine"
  },
  {
    id: 5,
    title: "Karzanddolls",
    subtitle: "E-commerce: Diecast models, action figures, collectibles",
    description:
      "Rebuilt a collectibles e-commerce site (previously CodeIgniter) on Laravel and Next.js, with DTDC shipping, pre-orders and order tracking managed from the admin panel.",
    longDescription:
      "A complete platform rebuild focused on performance, user experience and scalability, with a Laravel backend and a fast Next.js storefront. Shipping is handled from the backend through the DTDC integration: creation, tracking and status updates.",
    role:
      "Rebuilt the backend in Laravel and the storefront in Next.js; implemented payments, pre-orders and DTDC shipping.",
    features: [
      "Product catalog with advanced filtering and search",
      "Wishlist and cart management",
      "Secure authentication and payment integration",
      "Order tracking and history",
      "Scalable Laravel admin panel",
      "Fast, responsive Next.js storefront",
      "Inventory and promotion management",
      "Backend-managed DTDC shipping (creation, tracking, status updates)",
      "Pre-order flow"
    ],
    technologies: [
      "Laravel",
      "Next.js",
      "MySQL",
      "REST APIs",
      "Payment Integration",
      "DTDC Shipping API"
    ],
    category: "E-commerce",
    image: shot("https://www.karzanddolls.com/"),
    link: "https://www.karzanddolls.com/",
    altLink: "https://www.karzanddolls.com/karzOffice/login",
    github: "",
    status: "Live"
  },
  {
    id: 6,
    title: "Nibble & Pixel",
    subtitle: "Creative Agency Website with Custom Laravel CMS",
    description:
      "Corporate website for a Delhi-based product photography & digital agency: a fast Next.js frontend backed by a custom Laravel admin panel that manages services, portfolio, blogs, careers and enquiries.",
    longDescription:
      "Nibble & Pixel serves 250+ brands with product photography, e-commerce development and performance marketing. The site pairs a fast, SEO-focused Next.js frontend with a custom Laravel CMS. The agency's team uses the admin panel to update service landing pages, category-wise portfolio galleries, blogs, job openings and client case studies without writing code. Every contact and WhatsApp enquiry is captured for follow-up.",
    features: [
      "Next.js frontend with optimised images and SEO meta / Open Graph tags",
      "Custom Laravel admin panel (secure login, password reset, CSRF protection)",
      "Dynamic service & photoshoot landing pages (product, model, jewellery, Amazon, etc.)",
      "Category-wise portfolio management (Fashion, Food, Electronics, Home Decor, Pharmacy...)",
      "Blog module with SEO-friendly URLs",
      "Careers section with job postings",
      "Client case studies, brand logos & testimonials managed from admin",
      "Contact & enquiry lead capture with WhatsApp click-to-chat",
      "Mega-menu navigation and mobile-first responsive design"
    ],
    technologies: ["Next.js", "React", "Laravel", "PHP", "MySQL", "REST APIs"],
    integrations: ["WhatsApp Click-to-Chat", "YouTube Embeds", "Google Reviews"],
    highlights: [
      { label: "Next.js + Laravel", icon: "code" },
      { label: "Custom CMS", icon: "crm" },
      { label: "SEO Optimised", icon: "search" }
    ],
    category: "Corporate Website / CMS",
    image: shot("https://www.nibbleandpixel.com/"),
    link: "https://www.nibbleandpixel.com/",
    altLink: "https://www.nibbleandpixel.com/nibblepixel_backend/login",
    github: "",
    status: "Live",
    impact:
      "Headless CMS for an agency serving 250+ brands: the team publishes services, portfolio & blogs without code changes"
  },
  {
    id: 7,
    title: "Fareease",
    subtitle: "B2C Flight, Hotel & Holiday Booking Site",
    description:
      "Consumer-facing travel website for Fareease offering flight search, hotel search, holiday packages and enquiry capture with a clean, conversion-focused funnel.",
    longDescription:
      "Fareease.in is a consumer travel storefront with flight search, hotel search, holiday packages, deal banners and enquiry forms, built for high-intent conversions and tightly integrated with the back-office CRM.",
    features: [
      "Flight search and hotel search with live booking",
      "Holiday & honeymoon package showcase",
      "Lead capture forms with CRM hand-off",
      "Responsive, fast-loading storefront"
    ],
    technologies: ["Next.js", "Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
    category: "Travel Website",
    image: shot("https://fareease.in/"),
    link: "https://fareease.in/",
    altLink: "https://crm.fareease.in/login",
    github: "",
    status: "Live"
  },
  {
    id: 8,
    title: "FFD Travels",
    subtitle: "Travel Agency Storefront & Enquiry Engine",
    description:
      "Marketing & booking enquiry site for FFD Travels: packages, destinations and lead capture pushed straight into the agency's CRM.",
    longDescription:
      "FFDTravels.com is the agency's public face. Visitors browse destinations & packages, request quotes and chat with the team, and all enquiries route into the agency's CRM for follow-up.",
    features: [
      "Curated destination & package pages",
      "Quote request & lead capture forms",
      "Newsletter & marketing opt-in",
      "Mobile-first responsive design",
      "CRM hand-off for every enquiry"
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    category: "Travel Website",
    image: shot("https://www.ffdtravels.com/"),
    link: "https://www.ffdtravels.com/",
    github: "",
    status: "Live"
  },
  {
    id: 9,
    title: "BirthdayMasti",
    subtitle: "E-commerce Cake Ordering Platform",
    description:
      "In-house cake e-commerce platform with multivendor management, secure payments and real-time order tracking.",
    longDescription:
      "Built from scratch, BirthdayMasti gives customers a seamless online cake ordering experience. The platform handles multivendor management, inventory, order tracking and payment processing with robust security measures.",
    role:
      "Developed the platform with Laravel and Next.js, including the payment flow and order management.",
    features: [
      "Product catalog with advanced filtering",
      "Shopping cart and wishlist functionality",
      "Secure payment gateway integration",
      "Real-time order tracking system",
      "Admin panel for inventory management",
      "Customer reviews and ratings",
      "Promotional offers and discount management",
      "Multivendor management"
    ],
    technologies: ["Laravel", "Next.js", "PHP", "JavaScript", "MySQL", "REST APIs"],
    category: "E-commerce",
    image: shot("https://birthdaymasti.com"),
    link: "https://birthdaymasti.com",
    altLink: "https://www.birthdaymasti.com/birthdaymastiadmin/admin/login",
    github: "",
    status: "Live"
  },
  // {
  //   id: 10,
  //   title: "Alumni Tracking System",
  //   subtitle: "Alumni Management Platform",
  //   description:
  //     "A system to manage alumni data and improve engagement, with profile management, event coordination and networking features.",
  //   features: [
  //     "Alumni profile management",
  //     "Event coordination and RSVP system",
  //     "Networking and messaging features",
  //     "Job board for alumni opportunities",
  //     "Analytics dashboard for engagement metrics"
  //   ],
  //   technologies: ["PHP", "Laravel", "MySQL", "Bootstrap"],
  //   category: "Web Application",
  //   image: "",
  //   link: "https://rohit73314.github.io/alumni-tracking-system/",
  //   github: "",
  //   status: "Completed"
  // }
];

export const skills = {
  backend: [
    { name: "Laravel", level: 90 },
    { name: "PHP", level: 88 },
    { name: "Node.js", level: 75 },
    { name: "Express.js", level: 72 },
    { name: "RESTful APIs", level: 85 },
    { name: "Authentication", level: 80 }
  ],
  frontend: [
    { name: "React.js", level: 85 },
    { name: "Next.js", level: 82 },
    { name: "JavaScript", level: 88 },
    // { name: "Tailwind CSS", level: 80 },
    { name: "Bootstrap", level: 80 }
  ],
  database: [
    { name: "MySQL", level: 90 },
    { name: "MongoDB", level: 75 },
    { name: "Firebase", level: 70 }
  ],
  tools: [
    { name: "Git", level: 85 },
    { name: "GitHub", level: 85 },
    { name: "AWS EC2", level: 70 },
    // { name: "Razorpay", level: 78 }
  ],
  other: [
    { name: "DSA", level: 75 },
    { name: "DBMS", level: 82 },
    { name: "OS", level: 78 },
    { name: "Problem Solving", level: 85 }
  ]
};

export const education = [
  {
    id: 1,
    degree: "Master of Computer Applications (MCA)",
    institution: "Ganga Institute of Technology and Management",
    duration: "Sep 2022 - July 2024",
    grade: "7.20 CGPA",
    location: "Delhi, India"
  },
  {
    id: 2,
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Ganga Institute of Technology and Management",
    duration: "Aug 2019 - July 2022",
    grade: "7.53 CGPA",
    location: "Delhi, India"
  }
];

export const achievements = [
  {
    id: 1,
    title: "National-Level Hackathon Participant",
    description:
      "Represented team and received positive feedback for innovative project presentation",
    year: "2023"
  },
  {
    id: 2,
    title: "Multi-Tenant CRM Architect",
    description:
      "Designed CRM platforms used by aviation, hotel and travel businesses with multi-staff workflows",
    year: "2024"
  },
  {
    id: 3,
    title: "Performance Optimization Expert",
    description: "Reduced application load times by 40% through backend & query optimisation",
    year: "2024"
  },
  {
    id: 4,
    title: "AI + Payments Integration",
    description:
      "Shipped Razorpay subscriptions, WhatsApp Cloud API and AI package generation in TravoByte",
    year: "2025"
  },
  {
  id: 5,
  title: "Rising Star Award",
  description:
    "Received the Rising Star Award during my Trainee tenure at Nibble Software for outstanding performance and contributions to development projects.",
  year: "2025"
}
];

export const testimonials = [
  {
    id: 1,
    name: "Tech Lead",
    position: "Senior Developer, Nibble Software",
    content:
      "Rohit is an exceptional developer with strong problem-solving skills. His ability to quickly adapt to new technologies and deliver high-quality code is impressive."
  },
  {
    id: 2,
    name: "Project Manager",
    position: "Manager, Nibble Software",
    content:
      "Working with Rohit has been a pleasure. He consistently delivers projects on time and his attention to detail in both frontend and backend development is commendable."
  }
];

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Car,
  Sparkles,
  ShieldCheck,
  Layers,
  PlusCircle,
  Droplets,
  CalendarCheck,
  MapPin,
  CheckCircle2,
  ZoomIn,
  Compass,
} from "lucide-react";

const BOOKING_URL =
  "https://app.urable.com/virtual-shop/CPXnFVeGVrZ6HqHFdh0d";
const INSTAGRAM_URL = "https://www.instagram.com/magnet_mobile_detailing/";

// --- Custom Brand & Social Icons ---
const MagnetLogo = ({ compact = false }: { compact?: boolean }) => (
  <a href="#home" className="flex items-center gap-3 group">
    <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-[#287BFF] to-[#1148A8] flex items-center justify-center shadow-lg shadow-[#287BFF]/25 group-hover:scale-105 transition-transform">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5 text-white"
        aria-hidden="true"
      >
        <path d="M6 4v9a6 6 0 0 0 12 0V4" />
        <line x1="6" y1="8" x2="9" y2="8" />
        <line x1="15" y1="8" x2="18" y2="8" />
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span
        className={`font-heading font-bold tracking-[0.18em] uppercase text-white ${
          compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
        }`}
      >
        MAGNET
      </span>
      <span className="text-[9px] tracking-[0.24em] text-[#A4ADBA] uppercase mt-0.5">
        MOBILE DETAILING
      </span>
    </div>
  </a>
);

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// --- Types ---
interface ServiceCategory {
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
}

interface GalleryPhoto {
  id: number;
  title: string;
  category: string;
  image: string;
}

interface FaqEntry {
  question: string;
  answer: string;
}

// --- Data ---
const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "Exterior Detailing",
    description:
      "Professional exterior vehicle cleaning and detailing for a refreshed, polished appearance.",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
    icon: Car,
  },
  {
    title: "Interior Detailing",
    description:
      "Detailed interior cleaning to refresh cabin surfaces and improve the overall driving experience.",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80",
    icon: Sparkles,
  },
  {
    title: "Full Detail",
    description: "Comprehensive interior and exterior vehicle care.",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
    icon: CalendarCheck,
  },
  {
    title: "Ceramic Coating",
    description:
      "Premium paint protection treatments designed to enhance gloss and make vehicle maintenance easier.",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80",
    icon: ShieldCheck,
  },
  {
    title: "Paint Correction",
    description:
      "Professional paint refinement focused on improving the appearance of paint imperfections.",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
    icon: Layers,
  },
  {
    title: "Premium Add-ons",
    description: "Additional vehicle care services where available.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    icon: PlusCircle,
  },
];

const GALLERY_CATEGORIES = [
  "All",
  "Exterior Detailing",
  "Interior Detailing",
  "Paint Enhancement",
  "Ceramic Coating",
  "Premium Vehicles",
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    title: "Gloss Exterior Care (Representative Automotive Imagery)",
    category: "Exterior Detailing",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Refined Cabin Finish (Representative Automotive Imagery)",
    category: "Interior Detailing",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Paint Refinement & Depth (Representative Automotive Imagery)",
    category: "Paint Enhancement",
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    title: "Water Droplet Beading (Representative Automotive Imagery)",
    category: "Ceramic Coating",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Performance Coupe Profile (Representative Automotive Imagery)",
    category: "Premium Vehicles",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    title: "Showroom Reflections (Representative Automotive Imagery)",
    category: "Exterior Detailing",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
  },
];

const VEHICLE_CATEGORIES = [
  {
    name: "Luxury Sedans",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "SUVs",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Sports Cars",
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Coupes",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Trucks",
    image:
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Everyday Vehicles",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=700&q=80",
  },
];

const INSTAGRAM_PREVIEW_TILES = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=600&q=80",
    label: "Exterior Shine Showcase",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80",
    label: "Surface Protection Detail",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80",
    label: "Cabin Care Showcase",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80",
    label: "Paint Refinement Detail",
  },
];

const FAQS: FaqEntry[] = [
  {
    question: "What is mobile car detailing?",
    answer:
      "Mobile car detailing brings professional vehicle care directly to your location rather than requiring you to visit a traditional walk-in shop, subject to service-area availability.",
  },
  {
    question: "Where does Magnet Mobile Detailing operate?",
    answer:
      "Magnet Mobile Detailing operates in New York. Check your specific location and appointment availability directly on our official booking platform.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can explore available services and schedule an appointment through our official online booking platform on Urable, or reach out via Instagram at @magnet_mobile_detailing.",
  },
  {
    question: "What detailing services are available?",
    answer:
      "Please view our official booking platform to see current confirmed services, packages, and add-ons available for your vehicle.",
  },
  {
    question: "Do you offer interior and exterior detailing?",
    answer:
      "Interior and exterior vehicle care options are highlighted across our service categories—confirm exact package availability on the official booking platform.",
  },
  {
    question: "Do you provide ceramic coating?",
    answer:
      "Ceramic coating options are part of our paint protection offerings. Please check the official booking platform or contact Magnet Mobile Detailing for current availability.",
  },
  {
    question: "Can I check availability for my location?",
    answer:
      "Yes—use the official online booking platform to check current appointment availability and service eligibility for your New York location.",
  },
  {
    question: "How do I reschedule an appointment?",
    answer:
      "For rescheduling policies or changes to an existing booking, please check your confirmation details on the official booking platform or contact Magnet Mobile Detailing directly.",
  },
];

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryCat, setActiveGalleryCat] = useState("All");
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredPhotos =
    activeGalleryCat === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeGalleryCat);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "Why Magnet", href: "#why-magnet" },
    { label: "Service Area", href: "#service-area" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-[#07090D] text-white selection:bg-[#287BFF] selection:text-white overflow-x-clip">
      {/* 1. Sticky Navigation Bar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#07090D]/85 backdrop-blur-md border-[#252D39] py-3.5 shadow-xl shadow-black/40"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between">
          <div className="hidden sm:block">
            <MagnetLogo />
          </div>
          <div className="sm:hidden">
            <MagnetLogo compact />
          </div>

          {/* Desktop Center Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.14em] text-[#A4ADBA] hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#287BFF] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Booking CTA */}
          <div className="hidden lg:block">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs font-semibold uppercase tracking-[0.14em] px-5 py-2.5 rounded-md transition-all shadow-lg shadow-[#287BFF]/25 hover:scale-[1.02]"
            >
              Book Now
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Booking & Hamburger */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 bg-[#287BFF] text-white text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded-md"
            >
              Book
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-[#48B8FF] transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#10141B]/95 backdrop-blur-md border-b border-[#252D39] overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-3.5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm uppercase tracking-[0.14em] text-[#A4ADBA] hover:text-white py-2 border-b border-[#252D39]/70"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-[#287BFF] text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 rounded-md"
                >
                  Book Now
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090D] via-[#07090D]/80 to-[#07090D]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-[#07090D]/50" />
        <div className="absolute -left-28 top-1/3 w-[420px] h-[420px] bg-[#287BFF]/15 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151A22]/90 border border-[#252D39] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#48B8FF]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A4ADBA]">
                New York • Professional Mobile Detailing
              </span>
            </div>

            <h1 className="font-heading font-bold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-white mb-6">
              Your Car.
              <br />
              Our Passion.
              <br />A Finish That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#287BFF] to-[#48B8FF]">
                Pulls You In.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#A4ADBA] max-w-xl leading-relaxed mb-9">
              Premium mobile car detailing brought directly to your location.
              Experience professional vehicle care without leaving your driveway.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all shadow-lg shadow-[#287BFF]/30 hover:scale-[1.02]"
              >
                Book Your Detail
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-[#151A22]/85 hover:bg-[#1D2430] border border-[#252D39] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all"
              >
                Explore Our Services
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A4ADBA]">
              <span>Professional Mobile Detailing</span>
              <span className="text-[#252D39]">•</span>
              <span>Convenient Booking</span>
              <span className="text-[#252D39]">•</span>
              <span className="text-[#48B8FF]">New York Service</span>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#trust"
          aria-label="Scroll down"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#A4ADBA] hover:text-white"
        >
          <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#48B8FF]" />
        </motion.a>
      </section>

      {/* 3. Trust / Brand Introduction */}
      <section
        id="trust"
        className="py-20 bg-[#10141B] border-y border-[#252D39]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              Mobile-First Care
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl md:text-5xl text-white mt-2 leading-tight">
              We Bring The Detailing Experience To You.
            </h2>
            <p className="text-[#A4ADBA] mt-4 text-sm sm:text-base leading-relaxed">
              At Magnet Mobile Detailing, we make professional automotive care
              convenient. From everyday vehicle cleaning to premium detailing
              treatments, our mobile-first approach makes taking care of your car
              easier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MapPin,
                title: "Mobile Convenience",
                text: "Service brought to your location in New York.",
              },
              {
                icon: Sparkles,
                title: "Professional Detailing",
                text: "Careful attention to surfaces inside and out.",
              },
              {
                icon: CalendarCheck,
                title: "Convenient Online Booking",
                text: "Schedule directly through our booking portal.",
              },
              {
                icon: ShieldCheck,
                title: "Customer-Focused Care",
                text: "Built around ease, clarity, and vehicle upkeep.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-6 rounded-xl bg-[#151A22] border border-[#252D39]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#287BFF]/10 border border-[#287BFF]/30 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-[#48B8FF]" />
                </div>
                <h3 className="font-heading font-bold text-base text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A4ADBA] mt-1.5 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="py-24 bg-[#07090D]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              Detailing Categories
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2 leading-tight">
              Detailing Without Compromise.
            </h2>
            <p className="text-[#A4ADBA] mt-3 text-sm sm:text-base">
              Every detail matters. Discover professional vehicle care designed to
              make your car look its best.
            </p>
            <p className="text-xs text-[#A4ADBA]/80 mt-2">
              * Service categories shown for overview—confirm exact active
              packages and options on the official booking platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICE_CATEGORIES.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.08 }}
                className="group bg-[#151A22] border border-[#252D39] rounded-xl overflow-hidden flex flex-col hover:border-[#287BFF]/70 transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151A22] via-[#151A22]/20 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-[#07090D]/85 border border-[#252D39] flex items-center justify-center">
                    <service.icon className="w-5 h-5 text-[#48B8FF]" />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-lg text-white group-hover:text-[#48B8FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#A4ADBA] mt-2.5 leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#252D39] flex items-center justify-between gap-3">
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium uppercase tracking-wider text-[#A4ADBA] hover:text-white transition-colors"
                    >
                      Explore Service
                    </a>
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-[11px] font-semibold uppercase tracking-wider px-4 py-2 rounded-md transition-colors"
                    >
                      Book Now
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Signature Ceramic Coating Section */}
      <section className="relative py-28 overflow-hidden border-y border-[#252D39]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#07090D]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090D] via-[#07090D]/75 to-transparent" />
        <div className="absolute right-10 bottom-10 w-80 h-80 bg-[#287BFF]/15 blur-[130px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              <Droplets className="w-4 h-4" />
              Signature Protection
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-3 leading-tight">
              Make Every Reflection Count.
            </h2>
            <p className="text-[#A4ADBA] mt-4 text-sm sm:text-base leading-relaxed">
              Give your vehicle a refined finish with professional paint
              protection and detailing treatments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
              {[
                "Enhanced gloss",
                "Hydrophobic properties where applicable",
                "Easier cleaning and maintenance",
                "Premium appearance",
                "Professional application",
              ].map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2.5 bg-[#151A22]/90 border border-[#252D39] px-4 py-3 rounded-lg"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#48B8FF] shrink-0" />
                  <span className="text-xs sm:text-sm text-white">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all shadow-lg shadow-[#287BFF]/30"
              >
                Explore Ceramic Coating
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Work — Visual Gallery */}
      <section id="work" className="py-24 bg-[#07090D]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
                Our Work
              </span>
              <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2">
                Results That Speak For Themselves.
              </h2>
              <p className="text-xs text-[#A4ADBA] mt-2">
                * Representative automotive imagery shown for visual preview; not
                presented as completed customer work.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveGalleryCat(cat)}
                  className={`text-xs font-medium px-4 py-2 rounded-full border transition-all ${
                    activeGalleryCat === cat
                      ? "bg-[#287BFF] border-[#287BFF] text-white"
                      : "bg-[#151A22] border-[#252D39] text-[#A4ADBA] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo, idx) => (
              <motion.div
                layout
                key={photo.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setLightboxPhoto(photo)}
                className="break-inside-avoid group relative rounded-xl overflow-hidden bg-[#151A22] border border-[#252D39] cursor-pointer"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    idx % 2 === 0 ? "h-72" : "h-80"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/20 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#07090D]/80 border border-[#252D39] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-[#48B8FF]" />
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#48B8FF]">
                    {photo.category}
                  </span>
                  <h3 className="font-heading font-semibold text-white text-sm mt-1">
                    {photo.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 bg-[#07090D]/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              aria-label="Close lightbox"
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#151A22] border border-[#252D39] text-white hover:text-[#48B8FF]"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-xl overflow-hidden bg-[#151A22] border border-[#252D39]"
            >
              <img
                src={lightboxPhoto.image}
                alt={lightboxPhoto.title}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-4">
                <span className="text-[10px] uppercase tracking-widest text-[#48B8FF]">
                  {lightboxPhoto.category}
                </span>
                <p className="font-heading font-semibold text-white mt-0.5">
                  {lightboxPhoto.title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. Why Magnet Mobile Detailing? */}
      <section
        id="why-magnet"
        className="py-24 bg-[#10141B] border-y border-[#252D39]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="rounded-2xl overflow-hidden border border-[#252D39]">
            <img
              src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=80"
              alt="Detailer working on a luxury vehicle"
              loading="lazy"
              className="w-full h-[460px] object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              Why Magnet
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Premium Care.
              <br />
              Right At Your Door.
            </h2>

            <div className="mt-7 space-y-4">
              {[
                {
                  num: "01",
                  title: "Mobile Convenience",
                  desc: "Enjoy professional mobile detailing at your location, subject to service-area availability.",
                },
                {
                  num: "02",
                  title: "Easy Online Booking",
                  desc: "Explore available services and appointment options through our online booking platform.",
                },
                {
                  num: "03",
                  title: "Multiple Detailing Options",
                  desc: "Discover vehicle care services for different needs and preferences.",
                },
                {
                  num: "04",
                  title: "Customer Convenience",
                  desc: "A mobile-first experience designed to make vehicle maintenance easier.",
                },
                {
                  num: "05",
                  title: "Attention to Appearance",
                  desc: "A focus on the details that make your vehicle look refreshed and refined.",
                },
              ].map((pt) => (
                <div
                  key={pt.num}
                  className="p-4 rounded-xl bg-[#151A22] border border-[#252D39] flex items-start gap-4"
                >
                  <span className="font-heading font-bold text-xs text-[#48B8FF] mt-1">
                    {pt.num}
                  </span>
                  <div>
                    <h3 className="font-heading font-bold text-white text-sm sm:text-base">
                      {pt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A4ADBA] mt-0.5">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. How It Works */}
      <section className="py-24 bg-[#07090D]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              Simple Process
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "STEP 01",
                title: "Choose Your Service",
                desc: "Explore the available detailing options and select the service you need.",
              },
              {
                step: "STEP 02",
                title: "Book Online",
                desc: "Use the official Magnet booking platform to select your preferred appointment options.",
              },
              {
                step: "STEP 03",
                title: "We Come To You",
                desc: "Enjoy mobile detailing convenience at your selected service location, subject to availability.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-8 rounded-xl bg-[#151A22] border border-[#252D39] hover:border-[#287BFF]/60 transition-colors"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#48B8FF]">
                  {item.step}
                </span>
                <h3 className="font-heading font-bold uppercase text-xl text-white mt-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A4ADBA] mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all shadow-lg shadow-[#287BFF]/25"
            >
              Book Your Appointment
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 9. Vehicle Types */}
      <section className="py-20 bg-[#10141B] border-y border-[#252D39]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              Vehicle Categories
            </span>
            <h2 className="font-heading font-bold uppercase text-2xl sm:text-4xl text-white mt-2">
              Every Vehicle Deserves The Magnet Touch.
            </h2>
            <p className="text-xs text-[#A4ADBA] mt-2">
              * Confirm supported vehicle options on the official booking
              platform during scheduling.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {VEHICLE_CATEGORIES.map((v) => (
              <div
                key={v.name}
                className="group rounded-xl overflow-hidden bg-[#151A22] border border-[#252D39] hover:border-[#287BFF]/60 transition-colors"
              >
                <div className="h-32 overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="p-3 text-center font-heading text-xs sm:text-sm font-semibold text-white">
                  {v.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Mobile Detailing Experience */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#07090D]/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              Mobile Studio Model
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2 leading-tight">
              Your Driveway. Our Detailing Studio.
            </h2>
            <p className="text-[#A4ADBA] mt-4 text-sm sm:text-base leading-relaxed max-w-2xl">
              Skip the traditional detailing shop experience. Magnet Mobile
              Detailing brings convenient professional vehicle care directly to
              your location in New York.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7 max-w-2xl">
              {[
                "Convenient mobile service",
                "Online appointment booking",
                "Professional vehicle care",
                "Location-based availability",
              ].map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2.5 bg-[#151A22]/90 border border-[#252D39] px-4 py-3 rounded-lg"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#48B8FF] shrink-0" />
                  <span className="text-xs sm:text-sm text-white">{feat}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all"
              >
                Check Booking Availability
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#252D39] bg-[#151A22]">
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80"
              alt="Luxury vehicle detailed on-site in New York"
              loading="lazy"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* 11. New York Service Area & Brand Statement ("The Magnet Experience") */}
      <section
        id="service-area"
        className="py-24 bg-[#10141B] border-y border-[#252D39]"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              New York Service Area
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-2 leading-tight">
              New York, We're On Our Way.
            </h2>
            <p className="text-[#A4ADBA] mt-4 text-sm sm:text-base leading-relaxed">
              Professional mobile detailing with convenient booking for customers
              across our New York service area. Check your address and current
              slot availability directly through our official booking platform.
            </p>

            <div className="mt-6 p-5 rounded-xl bg-[#151A22] border border-[#252D39]">
              <h3 className="font-heading font-bold uppercase text-sm tracking-wider text-[#48B8FF]">
                The Magnet Experience
              </h3>
              <p className="text-sm text-[#A4ADBA] mt-1.5 leading-relaxed">
                Crafted for drivers who value seamless scheduling, mobile
                convenience, and a clean, refined finish without losing a day in
                traffic.
              </p>
            </div>

            <div className="mt-7">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 rounded-md transition-all"
              >
                Check Service Availability
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Map-Style New York Illustration */}
          <div className="lg:col-span-6 relative h-80 rounded-2xl bg-[#151A22] border border-[#252D39] overflow-hidden flex items-center justify-center p-8">
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#252D39_1px,transparent_1px),linear-gradient(to_bottom,#252D39_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-36 h-36 rounded-full border border-[#287BFF]/30 animate-pulse" />
                <span className="absolute w-24 h-24 rounded-full bg-[#287BFF]/15" />
                <div className="w-14 h-14 rounded-full bg-[#287BFF] flex items-center justify-center shadow-lg shadow-[#287BFF]/40">
                  <Compass className="w-7 h-7 text-white" />
                </div>
              </div>
              <h3 className="font-heading font-bold uppercase text-xl text-white mt-6 tracking-wider">
                New York Mobile Zone
              </h3>
              <p className="text-xs text-[#A4ADBA] mt-1">
                Verify exact address eligibility on our booking page
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Booking Section — Main Conversion Point */}
      <section
        id="contact"
        className="relative py-24 bg-[#07090D] overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/80 to-[#07090D]" />
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[540px] h-[300px] bg-[#287BFF]/15 blur-[140px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
            Official Online Booking
          </span>
          <h2 className="font-heading font-bold uppercase text-3xl sm:text-5xl text-white mt-3 leading-tight">
            Ready For Your Car's Next Transformation?
          </h2>
          <p className="text-[#A4ADBA] mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Choose your detailing service and book your appointment through our
            official booking platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all shadow-lg shadow-[#287BFF]/30"
            >
              Book Your Detail Now
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#151A22] hover:bg-[#1D2430] border border-[#252D39] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 rounded-md transition-all"
            >
              <InstagramIcon className="w-4 h-4 text-[#48B8FF]" />
              Follow Us On Instagram
            </a>
          </div>
        </div>
      </section>

      {/* 13. Instagram Integration Showcase */}
      <section className="py-20 bg-[#10141B] border-y border-[#252D39]">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-[#48B8FF] text-xs font-semibold uppercase tracking-[0.2em]">
                <InstagramIcon className="w-4 h-4" />
                <span>@magnet_mobile_detailing</span>
              </div>
              <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-2">
                Follow The Magnet Experience.
              </h2>
              <p className="text-sm text-[#A4ADBA] mt-2 max-w-xl">
                Explore automotive transformations, detailing content, and
                updates from Magnet Mobile Detailing.
              </p>
              <p className="text-[11px] text-[#A4ADBA]/75 mt-1">
                * Representative preview tiles shown alongside links to
                @magnet_mobile_detailing.
              </p>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 bg-[#151A22] hover:bg-[#287BFF] border border-[#252D39] hover:border-[#287BFF] text-white text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 rounded-md transition-all"
            >
              <InstagramIcon className="w-4 h-4" />
              Follow On Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTAGRAM_PREVIEW_TILES.map((tile) => (
              <a
                key={tile.id}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-60 rounded-xl overflow-hidden bg-[#151A22] border border-[#252D39]"
              >
                <img
                  src={tile.image}
                  alt={tile.label}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-white">
                    {tile.label}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#48B8FF]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 14. FAQ Section */}
      <section className="py-24 bg-[#07090D]">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48B8FF]">
              FAQ
            </span>
            <h2 className="font-heading font-bold uppercase text-3xl sm:text-4xl text-white mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#151A22] border border-[#252D39] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-heading font-semibold text-sm sm:text-base text-white pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#48B8FF] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-[#A4ADBA] leading-relaxed border-t border-[#252D39]/70 pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. Final CTA */}
      <section className="relative py-28 overflow-hidden border-t border-[#252D39]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-[#07090D]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#287BFF]/10 to-[#07090D]" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-heading font-bold uppercase text-4xl sm:text-6xl text-white leading-[1.03]">
            Make Your Car
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#287BFF] to-[#48B8FF]">
              Impossible To Ignore.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#A4ADBA] mt-5">
            Experience professional mobile detailing with Magnet.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-9 py-4 rounded-md transition-all shadow-lg shadow-[#287BFF]/35"
          >
            Book Now
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 16. Footer */}
      <footer className="bg-[#07090D] border-t border-[#252D39] pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#252D39]">
            <div>
              <MagnetLogo />
              <p className="text-xs text-[#A4ADBA] leading-relaxed mt-4">
                Professional mobile automotive detailing in New York.
              </p>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-white mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Services", href: "#services" },
                  { label: "Gallery", href: "#work" },
                  { label: "About", href: "#why-magnet" },
                  { label: "Contact", href: "#contact" },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-xs text-[#A4ADBA] hover:text-[#48B8FF] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-white mb-4">
                Social
              </h4>
              <ul className="space-y-2.5 text-xs text-[#A4ADBA]">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#48B8FF]" />
                    <span>Instagram (@magnet_mobile_detailing)</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold uppercase text-xs tracking-[0.18em] text-white mb-4">
                Business
              </h4>
              <ul className="space-y-3 text-xs text-[#A4ADBA]">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#48B8FF] shrink-0" />
                  <span>New York</span>
                </li>
                <li>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#48B8FF] hover:text-white font-medium transition-colors"
                  >
                    <span>Official Online Booking</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A4ADBA]">
            <p>&copy; 2026 Magnet Mobile Detailing. All Rights Reserved.</p>
            <p>New York Mobile Detailing</p>
          </div>
        </div>
      </footer>

      {/* Subtle Sticky Floating Booking Pill on Desktop/Mobile after scroll */}
      {scrolled && (
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book Now on Urable"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#287BFF] hover:bg-[#1E6AE0] text-white text-xs font-semibold uppercase tracking-wider px-4 py-3 rounded-full shadow-xl shadow-[#287BFF]/35 transition-transform hover:scale-105"
        >
          <span>Book Now</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}

export default App;
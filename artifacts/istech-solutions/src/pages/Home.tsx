import * as React from "react";
import { useState, useEffect, useRef } from "react";
import {
  Phone,
  CheckCircle,
  Wrench,
  Cpu,
  Monitor,
  Zap,
  ChevronRight,
  Star,
  ArrowRight,
  Clock,
  Shield,
  DollarSign,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";

const PHONE_NUMBER = "+44 7736 280491";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 backdrop-blur-sm shadow-lg shadow-black/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="ISTECH SOLUTIONS"
              className="h-10 lg:h-12 w-auto"
              style={{ filter: "invert(1) hue-rotate(180deg)" }}
            />
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200 hover:text-red-400"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-all duration-200 red-glow"
            >
              <Phone size={15} />
              {PHONE_NUMBER}
            </a>
          </div>

          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-black/98 border-t border-white/10 px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-gray-300 hover:text-red-400 text-sm font-medium border-b border-white/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center justify-center gap-2 mt-4 bg-red-600 text-white px-5 py-3 rounded-md text-sm font-semibold"
          >
            <Phone size={15} />
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 z-0 hero-overlay" />

      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/40 text-red-400 px-4 py-1.5 rounded-full text-sm font-medium mb-8 animate-fade-in">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Same Day Service Available
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white mb-6 leading-tight animate-slide-up">
          Professional Diagnostics
          <span className="block text-red-500 red-glow-text">
            & Repair Services
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto animate-slide-up">
          Fast, reliable solutions for laptops, PCs, and all your devices.
          Certified technicians ready to fix what's broken — today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-md text-base font-bold transition-all duration-200 red-glow"
          >
            Book a Repair
            <ChevronRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-md text-base font-bold transition-all duration-200 backdrop-blur-sm"
          >
            <Phone size={18} />
            Call Now — {PHONE_NUMBER}
          </a>
        </div>

       <div className="flex flex-col items-center gap-3 mt-12 text-sm text-gray-400">
  {/* Top Row */}
  <div className="flex flex-wrap justify-center gap-6">
    {["Free Diagnostics", "Upto 90 days warranty on repairs"].map((badge) => (
      <div key={badge} className="flex items-center gap-2">
        <CheckCircle size={16} className="text-green-500" />
        {badge}
      </div>
    ))}
  </div>

  {/* Second Line */}
  <div className="flex items-center gap-2">
    <CheckCircle size={16} className="text-green-500" />
    Collection and delivery service available
  </div>
</div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  const items = [
    {
      icon: <Clock size={18} className="text-red-400" />,
      text: "Fast Turnaround",
    },
    {
      icon: <Shield size={18} className="text-blue-400" />,
      text: "Certified Technicians",
    },
    {
      icon: <DollarSign size={18} className="text-green-400" />,
      text: "Affordable Pricing",
    },
    {
      icon: <CheckCircle size={18} className="text-red-400" />,
      text: "Same Day Service",
    },
    {
      icon: <Wrench size={18} className="text-blue-400" />,
      text: "All Brands Covered",
    },
  ];

  return (
    <div className="trust-strip border-y border-red-900/30 py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm font-medium text-gray-200"
            >
              {item.icon}
              {item.text}
              {i < items.length - 1 && (
                <span className="hidden sm:inline text-red-800/60 ml-2">|</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServicesSection() {
  const { ref, inView } = useInView();

  const services = [
    {
      icon: <Monitor size={28} />,
      title: "Laptop & PC Repair",
      description:
        "Screen replacements, keyboard fixes, motherboard repairs, power issues — we handle all hardware problems for any brand.",
  
      image:
        "/PC REPAIR.jpeg",
      tags: ["Screen Repair", "Motherboard", "Keyboard"],
    },
    {
      icon: <Cpu size={28} />,
      title: "Hardware Diagnostics",
      description:
        "Comprehensive testing with professional-grade tools to identify failing components before they cause data loss.",
    
        image:"/HARWARE DIGOSTIC.jpeg",
      tags: ["Component Testing", "RAM / SSD", "Thermal"],
    },
    {
      icon: <Monitor size={28} />,
      title: "Software Troubleshooting",
      description:
        "OS reinstallation, virus removal, driver conflicts, boot failures, and full system recovery — fast and reliable.",
      image:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80",
      tags: ["Virus Removal", "OS Reinstall", "Data Recovery"],
    },
    {
      icon: <Zap size={28} />,
      title: "System Optimization",
      description:
        "Speed up your aging machine with a deep clean, SSD upgrades, RAM boosts, and performance tuning.",
    
        image:
          "/SYSTEM OPTIMISATION.jpeg",

      tags: ["SSD Upgrade", "RAM Boost", "Cleanup"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-black">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-red-500 text-sm font-semibold uppercase tracking-widest">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 mb-4">
            Our Repair Services
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            From quick fixes to complex repairs — our certified technicians have
            seen it all and fixed it all.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group bg-[#0d0d0d] border border-white/5 rounded-xl overflow-hidden card-glow transition-all duration-700 delay-${i * 100} ${
                inView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 p-2 bg-red-600/90 rounded-lg text-white">
                  {s.icon}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-red-400 transition-colors">
                  {s.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {s.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-white/5 border border-white/10 text-gray-400 px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-3.5 rounded-md font-semibold transition-all duration-200 red-glow"
          >
            Book a Repair Today
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const { ref, inView } = useInView();

  const steps = [
    {
      number: "01",
      icon: <Cpu size={24} />,
      title: "Diagnose",
      description:
        "Drop off your device. Our techs run a full diagnostic to find every issue.",
    },
    {
      number: "02",
      icon: <Wrench size={24} />,
      title: "Repair",
      description:
        "We fix the issue using genuine parts and professional-grade tools.",
    },
    {
      number: "03",
      icon: <CheckCircle size={24} />,
      title: "Test",
      description: "Every repair is tested thoroughly — we don't rush quality.",
    },
    {
      number: "04",
      icon: <Phone size={24} />,
      title: "Deliver",
      description:
        "We notify you when it's ready. Pick up same day or we can ship it.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#080808]">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 mb-4"> 
            
            How It Works
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Getting your device fixed is simple. Here's what to expect from
            start to finish.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] right-[-40%] h-px bg-gradient-to-r from-red-600/50 to-transparent z-0" />
              )}
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#111] border-2 border-red-600/40 rounded-full mb-4 group-hover:border-red-500 transition-colors">
                  <div className="text-red-500">{step.icon}</div>
                </div>
                <div className="text-red-600/40 text-4xl font-black absolute top-0 right-0 mr-2 leading-none">
                  {step.number}
                </div>
                <h3 className="text-white font-bold text-xl mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

     
      </div>
    </section>
  );
}

function GallerySection() {
  const { ref, inView } = useInView();

  const images = [
    {
      src: "COMPONENT LEVEL REPAIR.jpeg",
      label: "Component Level Repair",
    },
    {
      src: "HARWARE DIGNOSTIC.jpeg",
      label: "Hardware Diagnostics",
    },
    {
      src: "BEFORE2.jpeg",
      label: "Laptop Disassembly",
    },
    {
      src: "PREVISION TOOL.jpeg",
      label: "Precision Tools",
    },
    {
      src: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=600&q=80",
      label: "Screen Replacement",
    },
    {
      src: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80",
      label: "Software Recovery",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-black">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-red-500 text-sm font-semibold uppercase tracking-widest">
            Real Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 mb-4">
            Our Workshop in Action
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Every repair is handled with precision. Take a look inside our lab.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative rounded-xl overflow-hidden aspect-video transition-all duration-700 ${inView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-xs sm:text-sm font-medium">
                  {img.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSection() {
  const { ref, inView } = useInView();

  const pairs = [
    {
      before:
        "BEFORE2.jpeg",
      after:
        "AFTER.jpeg",
      label: "Cracked Screen → Replaced",
    },
    {
      before:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
      after:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80",
      label: "Water Damage → Fully Restored",
    },
  ];

  return (
    <section className="py-24 bg-[#080808]">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-widest">
            Transformations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 mb-4">
            Before & After
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            See the difference a professional repair makes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pairs.map((pair, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <p className="text-center text-white font-semibold mb-4">
                {pair.label}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src={pair.before}
                    alt="Before"
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute inset-0 bg-red-900/40" />
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded">
                    BEFORE
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src={pair.after}
                    alt="After"
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute inset-0 bg-green-900/20" />
                  <div className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded">
                    AFTER
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const { ref, inView } = useInView();
  const reviews = [
    {
      name: "KEVIN TOLE",
      location: "UK",
      rating: 5,
      text: "A great find. Irfan is courteous, knowledgable and goes out of his way to get you the best he can. Great service, superb finish I recommend these guys",
      initials: "KT",
    },
    {
      name: "BEN O'NEILL",
      location: "UK, GLASGOW",
      rating: 5,
      text: "Couldn't recommend Irfan more! Helped me with a more unique technical issue on a Sunday. He communicated quickly and even dropped off the parts I needed. Will go to again if I have anymore digital needs.",
      initials: "BO",
    },
    {
      name: "CLAIRE MONAGHAN",
      location: "UK, GLASGOW",
      rating: 5,
      text: "Excellent customer service from start to finish. They listened carefully to my initial concerns, quickly identified the issues, and collected and returned my laptop promptly. I hadn't used this service before but the excellent reviews steered me here, I was not disappointed. I was kept informed throughout the repair process, regular updates on the work being carried out and the cost before proceeding. My laptop is now working much faster and smoother than it had been, I couldn't be happier with the result.",
      initials: "CM",
    },

  
   
    {
      name: "Priya M.",
      location: "UK",
      rating: 5,
      text: "My PC was running incredibly slow. After their optimization service it boots in 8 seconds and runs like new. Highly recommend.",
      initials: "PM",
    },
  ];
  return (
    <section id="reviews" className="py-24 bg-black">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-red-500 text-sm font-semibold uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="currentColor" />
            ))}
            <span className="text-gray-300 text-sm ml-1">
              4.9/5 from 191+ reviews
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`bg-[#0d0d0d] border border-white/5 rounded-xl p-6 card-glow transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex gap-0.5 text-yellow-400 mb-4">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-5">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-9 h-9 bg-red-600/30 rounded-full flex items-center justify-center text-red-400 text-xs font-bold">
                  {r.initials}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    );
  }

function GoogleWidgetSection() {
  return (
    <section className="py-16 px-4 bg-[#080808] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-red-500 text-xs font-semibold tracking-widest uppercase">
            Verified Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Live Google Reviews
          </h2>
        </div>

        <div className="rounded-2xl overflow-hidden bg-white/5 p-4 border border-white/10">
          <iframe
            src="https://widgets.sociablekit.com/google-reviews/iframe/25736808"
            frameBorder="0"
            width="100%"
            height="550"
            title="Live Google Reviews"
            className="w-full rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}

  

  function CTASection() {
    const { ref, inView } = useInView();

    return (
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/80 via-black to-blue-950/40" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-600/15 rounded-full blur-3xl" />
        </div>

        <div
          ref={ref}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div
            className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
              Get Your Device Fixed Today
            </h2>
            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
              Don't let a broken device slow you down. Drop in, call us, or submit
              a repair request and we'll get back to you fast.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-md text-base font-bold transition-all duration-200 red-glow"
              >
                <Phone size={18} />
                Call Now — {PHONE_NUMBER}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-md text-base font-bold transition-all duration-200"
              >
                Submit a Request
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

function ContactSection() {
  const { ref, inView } = useInView();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    device: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#080808]">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-red-500 text-sm font-semibold uppercase tracking-widest">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-3 mb-4">
            Book Your Repair
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Fill in the form and we'll get back to you within the hour.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          style={{ transitionDelay: "200ms" }}
        >
          <div>
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-600/20 rounded-lg text-red-400 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">
                    Call Us Directly
                  </p>
                 <div className="text-gray-400 text-sm space-y-1 my-2">
  <p className="flex justify-between gap-6"><span>Monday:</span> <span>12:00 PM – 7:00 PM</span></p>
  <p className="flex justify-between gap-6"><span>Tuesday:</span> <span>12:00 PM – 7:00 PM</span></p>
  <p className="flex justify-between gap-6"><span>Wednesday:</span> <span>12:00 PM – 7:00 PM</span></p>
  <p className="flex justify-between gap-6"><span>Thursday:</span> <span>12:00 PM – 7:00 PM</span></p>
  <p className="flex justify-between gap-6 text-red-400"><span>Friday:</span> <span>Closed</span></p>
  <p className="flex justify-between gap-6"><span>Saturday:</span> <span>12:00 PM – 7:00 PM</span></p>
  <p className="flex justify-between gap-6"><span>Sunday:</span> <span>12:00 PM – 7:00 PM</span></p>
</div>

                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="text-red-400 hover:text-red-300 font-medium"
                  >
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-600/20 rounded-lg text-blue-400 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Email Support</p>
                  <p className="text-gray-400 text-sm">
                    We reply within 2 hours
                  </p>
                  <a
                    href="mailto:support@istechsolutions.com"
                    className="text-blue-400 hover:text-blue-300 font-medium"
                  >
                    istechglasgow@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-600/20 rounded-lg text-green-400 shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">
                    Visit Our Shop
                  </p>
                  <p className="text-gray-400 text-sm">
                    Walk-ins welcome.
                    <br />
                    We do prefer if you Text, Email or call us before arriving thanks.
                  </p>
                  <p className="text-green-400 font-medium">
                    193 Gallowgate, Glasgow G1 5DR, United Kingdom
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#0d0d0d] border border-white/5 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-medium">
                  Currently Open — Same Day Service Available
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Walk-in, call, or submit a request. We handle repairs on-site in
                most cases. Most laptops and PCs repaired within 24 hours.
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="bg-[#0d0d0d] border border-green-500/30 rounded-xl p-10 text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-400" />
                </div>
                <h3 className="text-white text-xl font-bold mb-2">
                  Request Received!
                </h3>
                <p className="text-gray-400">
                  We'll be in touch within the hour. Check your email for
                  confirmation.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#0d0d0d] border border-white/5 rounded-xl p-6 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="John Smith"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-md px-3.5 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-xs font-medium mb-1.5 block">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full bg-white/5 border border-white/10 rounded-md px-3.5 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium mb-1.5 block">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3.5 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium mb-1.5 block">
                    Device Type
                  </label>
                  <select
                    value={form.device}
                    onChange={(e) =>
                      setForm({ ...form, device: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 transition-colors"
                  >
                    <option value="" className="bg-black text-white">
                      Select your device...
                    </option>
                    <option value="laptop" className="bg-black text-white">
                      Laptop
                    </option>
                    <option value="desktop" className="bg-black text-white">
                      Desktop PC
                    </option>
                    <option value="macbook" className="bg-black text-white">
                      MacBook
                    </option>
                    <option value="imac" className="bg-black text-white">
                      iMac
                    </option>
                    <option value="playstation" className="bg-black text-white">
                      Playstation
                    </option>
                    <option value="xbox" className="bg-black text-white">
                      Xbox
                    </option>
                    <option value="nintendo" className="bg-black text-white">
                      Nintendo
                    </option>
                    <option value="other-games-console" className="bg-black text-white">
                      Other Games Console
                    </option>
                    <option value="keyboard-mouse" className="bg-black text-white">
                      Keyboard/Mouse
                    </option>
                    <option value="printer-scanner" className="bg-black text-white">
                      Printer/Scanner
                    </option>
                    <option value="speaker-headphones" className="bg-black text-white">
                      Speaker/Headphones
                    </option>
                    <option value="dvd-music-player" className="bg-black text-white">
                      Dvd/Music Player
                    </option>
                    <option value="tv-box-firestick" className="bg-black text-white">
                      TV box/Firestick
                    </option>
                    <option value="circuit-board" className="bg-black text-white">
                      Circuit Board
                    </option>
                    <option value="other" className="bg-black text-white">
                      Other
                    </option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 text-xs font-medium mb-1.5 block">
                    Describe the Issue *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us what's wrong with your device..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-md px-3.5 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-md font-semibold text-sm transition-all duration-200 red-glow"
                >
                  Submit Repair Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-black border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <img
              src="/logo.png"
              alt="ISTECH SOLUTIONS"
              className="h-10 w-auto mb-4"
              style={{ mixBlendMode: "screen" }}
            />
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Your trusted IT repair center. Professional, fast, affordable — we
              fix what others can't.
            </p>
          </div>

          <div>
            <p className="text-white font-semibold mb-4 text-sm">Quick Links</p>
            <div className="space-y-2">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="block text-gray-500 hover:text-red-400 text-sm transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white font-semibold mb-4 text-sm">
              Contact Info
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              <p className="flex items-center gap-2">
                <Phone size={13} /> {PHONE_NUMBER}
              </p>
              <p className="flex items-center gap-2">
                <Mail size={13} /> istechglasgow@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={13} /> 193 Gallowgate, Glasgow G1 5DR, United Kingdom
              </p>
              <p className="text-gray-600 text-xs mt-3">
                monday: 12:00 PM - 7:00 PM
                Tuesday : 12:00 PM - 7:00 PM
                Wednesday: 12:00 PM - 7:00 PM
                Thursday: 12:00 PM - 7:00 PM
                Friday: Closed
                Saturday: 12:00 PM - 7:00 PM
                Sunday: 12:00 PM - 7:00 PM
              </p>
            </div>
          </div>
        </div>

        <div className="section-divider mb-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-600">
          <p>© 2025 ISTECH SOLUTIONS. All rights reserved.</p>
          <p>Licensed & Insured • Certified Technicians</p>
        </div>
      </div>
    </footer>
  );
}

function StickyCallButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={`tel:${PHONE_NUMBER}`}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-3 rounded-full font-semibold text-sm shadow-xl red-glow transition-all duration-300 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
      <Phone size={15} />
      Call Now
    </a>
  );
}
<div className="border-t border-gray-800 py-6 text-center text-sm text-gray-400">
  <p>
    Made by <span className="text-white font-medium">Tarmona Fastoo</span>
  </p>
</div>

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <HowItWorksSection />
      <GallerySection />
      <BeforeAfterSection />
      <ReviewsSection />
      <GoogleWidgetSection />
      <CTASection />
      <ContactSection />
      <Footer />
      <StickyCallButton />
    </div>
  );
}

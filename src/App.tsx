import { useState, useEffect, useRef } from "react";
import { 
  Phone, Mail, MapPin, Clock, ArrowRight, Sparkles, Star, 
  ShieldCheck, Check, ChevronDown, ChevronUp, Droplet, ArrowUp, Zap, HelpCircle
} from "lucide-react";

import { Navbar } from "./components/Navbar";
import { ThreeCanvas } from "./components/ThreeCanvas";
import { Chatbot } from "./components/Chatbot";
import { QuoteCalculator } from "./components/QuoteCalculator";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { LeadDashboard } from "./components/LeadDashboard";

import { SERVICES, TESTIMONIALS, GALLERY_ITEMS, FAQS } from "./utils/data";
import { ServiceItem } from "./types";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string>("");
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Monitor window scroll to toggle the Scroll-to-Top trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setSelectedServiceForQuote(serviceId);
    setCurrentTab("contact");
    setTimeout(() => {
      document.getElementById("quote-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const toggleFaq = (index: number) => {
    setExpandedFaqIndex(expandedFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-brand-dark-950 text-white font-sans selection:bg-brand-blue-500/30 overflow-x-hidden relative">
      
      {/* Immersive Persistent 3D Interactive background */}
      <ThreeCanvas />

      {/* Glassmorphic Sticky Header Navigation bar */}
      <Navbar 
        currentTab={currentTab} 
        setTab={setCurrentTab} 
        onRequestQuote={() => handleSelectServiceForQuote(SERVICES[0].id)} 
      />

      {/* Main Page Layout Container */}
      <main className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* ========================================================= */}
        {/* TAB 1: HOME PAGE                                          */}
        {/* ========================================================= */}
        {currentTab === "home" && (
          <div className="space-y-16 md:space-y-24 animate-in fade-in duration-500">
            
            {/* HERO SECTION - Splitted layout to highlight the 3D Car rendering */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4 md:pt-12 min-h-[70vh]">
              <div className="lg:col-span-7 space-y-6 text-left relative">
                {/* Visual Accent Badge */}
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-brand-blue-500/15 border border-brand-blue-500/30 rounded-sm text-brand-blue-400 font-mono text-[10px] tracking-widest uppercase font-black">
                  <Star className="w-3.5 h-3.5 animate-spin-slow text-amber-400 fill-amber-400" />
                  PREMIUM MOBILE DETAILING ON DEMAND
                </span>

                <h1 className="font-display font-black text-5xl sm:text-[72px] leading-[0.95] tracking-tighter uppercase italic text-white">
                  HOUSTON'S <span className="text-stroke-white text-transparent">TRUSTED</span> <br />
                  <span className="text-brand-blue-500">MOBILE DETAILING</span>
                </h1>

                <p className="text-sm md:text-base text-gray-300 max-w-xl font-normal leading-relaxed">
                  Professional mobile car washing and high-end detailing delivered right to your home, office, or business. 
                  We bring our own self-sustaining ultra-filtered water, electricity, and premium polymers to any Houston address!
                </p>

                {/* Call to Actions - Bold flat shadow buttons */}
                <div className="pt-4 flex flex-col sm:flex-row gap-5 items-stretch sm:items-center">
                  <button
                    onClick={() => handleSelectServiceForQuote("")}
                    className="px-8 py-4.5 rounded-sm bg-brand-blue-600 text-white font-display font-black text-sm tracking-widest uppercase transition-transform hover:bg-brand-blue-700 cursor-pointer flat-shadow-blue active:translate-x-1 active:translate-y-1 flex items-center justify-center gap-2"
                  >
                    <span>GET A FREE QUOTE</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>

                  <a
                    href="tel:8177195056"
                    className="px-8 py-4.5 rounded-sm bg-brand-dark-900 hover:bg-white hover:text-brand-dark-950 border border-white/20 text-white font-display font-black text-sm tracking-widest uppercase text-center transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-brand-blue-400 animate-pulse" />
                    <span>CALL (817) 719-5056</span>
                  </a>
                </div>

                <div className="pt-4 flex items-center gap-6 text-gray-400 text-xs font-mono font-black uppercase">
                  <span className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3]" /> 100% ON-SITE EQUIPMENT
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3]" /> ZERO MUD MESS
                  </span>
                </div>
              </div>

              {/* Empty container on Desktop for standard 3D visual align */}
              <div className="hidden lg:block lg:col-span-5 h-[400px]" />
            </section>

            {/* VALUE PROPOSITION / BENEFITS SECTION */}
            <section className="space-y-12">
              <div className="text-center space-y-3 max-w-2xl mx-auto">
                <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">
                  WHY RD'S MOBILE DETAILING?
                </span>
                <h2 className="font-display font-black text-3xl md:text-4xl text-white uppercase tracking-tighter italic">
                  THE PREMIUM ADVANTAGE SOURCED DIRECTLY TO YOU
                </h2>
                <p className="text-xs text-gray-400 leading-relaxed font-light">
                  We don't just rinse off dirt — we revitalize paint clear coats and purge interior cabins with custom-grade, eco-friendly automotive care.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: "Convenient Mobile Service",
                    desc: "Whether you are at your house in Sugar Land or your corporate office in downtown Houston, our self-sustaining detailing trucks bring the wash directly to you.",
                    icon: <MapPin className="w-5 h-5 text-brand-blue-400" />
                  },
                  {
                    title: "Affordable Premium Pricing",
                    desc: "Slick, honest pricing structure with zero hidden mileage fees. Utilize our InstaQuote™ estimator in real-time to get accurate pricing matching your exact vehicle.",
                    icon: <Zap className="w-5 h-5 text-amber-400" />
                  },
                  {
                    title: "Professional Results",
                    desc: "We utilize hand-drying microfiber sheets, clay-bars, bio-purifying steam washers, and premium hydrophobic ceramic sealants that ordinary drive-throughs skip.",
                    icon: <Sparkles className="w-5 h-5 text-brand-blue-400" />
                  },
                  {
                    title: "100% Satisfaction backed",
                    desc: "Customer satisfaction is our first priority. Tiecia Ayers and the RD’s family inspect any compound work alongside you before wrapping up the dispatch.",
                    icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className="p-6 rounded-sm bg-brand-dark-900 border border-white/10 hover:border-brand-blue-500/30 transition-all duration-300 flex flex-col justify-between group cursor-pointer flat-shadow-dark"
                  >
                    <div>
                      {/* Brand dynamic active bar from Design HTML */}
                      <div className="h-1 bg-brand-blue-500 w-12 mb-5 group-hover:w-full transition-all duration-300"></div>
                      <div className="p-2.5 bg-white/5 rounded-sm w-fit mb-4">
                        {item.icon}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display font-black uppercase text-sm leading-tight text-white group-hover:text-brand-blue-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed font-sans">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* LIVE FEATURED SERVICES PREVIEW */}
            <section className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="text-left space-y-2">
                  <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">POPULAR OPTIONS</span>
                  <h2 className="font-display font-black text-3xl text-white uppercase tracking-tighter italic">SELECT FROM FEATURED PACKAGES</h2>
                </div>
                <button
                  onClick={() => setCurrentTab("services")}
                  className="px-5 py-2.5 rounded-sm bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-white/90 font-black uppercase transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  View All Services
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SERVICES.slice(0, 3).map((s) => (
                  <div key={s.id} className="rounded-sm overflow-hidden bg-brand-dark-900 border border-white/10 group flex flex-col justify-between flat-shadow-dark">
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={s.imageUrl}
                        alt={s.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-900 via-transparent" />
                      <span className="absolute top-3 right-3 px-3 py-1 rounded-sm bg-brand-blue-600 text-xs font-black uppercase tracking-wider text-white shadow-md">
                        {s.priceEstimate}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2 mb-4">
                        <div className="h-1 bg-brand-blue-500 w-10 mb-3 group-hover:w-full transition-all duration-300"></div>
                        <h3 className="font-display font-black text-base text-white uppercase tracking-tight">{s.name}</h3>
                        <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{s.description}</p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-gray-400 border-t border-b border-white/5 py-2 font-mono">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-brand-blue-400" />
                            {s.estimatedTime.toUpperCase()}
                          </span>
                          <span className="font-bold text-gray-400 text-[10px]">ON-SITE DISPATCH</span>
                        </div>

                        <button
                          onClick={() => handleSelectServiceForQuote(s.id)}
                          className="w-full py-2.5 rounded-sm bg-brand-blue-600/15 text-brand-blue-400 font-black uppercase tracking-widest text-[10px] border border-brand-blue-500/20 hover:bg-brand-blue-600 hover:text-white transition-all cursor-pointer text-center"
                        >
                          CHOOSE & GET QUOTE
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* TRUST TESTIMONIALS */}
            <section className="space-y-12">
              <div className="text-center space-y-3 max-w-2xl mx-auto">
                <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">VERIFIED REVIEWS</span>
                <h2 className="font-display font-black text-3xl text-white uppercase tracking-tighter italic">LOVED BY HOUSTON DRIVERS</h2>
                <p className="text-xs text-gray-400 leading-relaxed font-light">
                  Join hundreds of satisfied vehicle owners in River Oaks, The Heights, Woodlands, and Sugar Land who trust RD's and never drive an unwashed car.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                {TESTIMONIALS.map((t) => (
                  <div key={t.id} className="p-6 rounded-sm bg-brand-dark-900 border border-white/10 flex flex-col justify-between relative flat-shadow-dark">
                    <div className="absolute top-6 right-6 text-brand-blue-500/20 text-6xl font-serif font-black">“</div>
                    
                    <div className="space-y-4">
                      {/* Rating Stars */}
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>

                      <p className="text-xs text-gray-300 leading-relaxed italic font-light">
                        "{t.comment}"
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-sm bg-brand-blue-600 text-white font-display font-black text-xs flex items-center justify-center">
                        {t.name[0]}
                      </div>
                      <div>
                        <h4 className="font-black text-xs uppercase tracking-tight text-white">{t.name}</h4>
                        <p className="text-[10px] text-gray-400 font-mono mt-0.5 font-bold uppercase">{t.location} • <span className="text-brand-blue-400 font-medium">{t.carModel}</span></p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* QUICK LOCAL FAQ Accordion inside home */}
            <section className="space-y-8 max-w-3xl mx-auto">
              <div className="text-center space-y-2">
                <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">detailing FAQ</span>
                <h2 className="font-display font-black text-3xl text-white uppercase tracking-tighter italic">Frequently Asked Questions</h2>
              </div>

              <div className="space-y-3.5">
                {FAQS.slice(0, 4).map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-sm bg-brand-dark-900 border border-white/10 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-4 text-left flex items-center justify-between gap-4 font-display font-black text-xs text-white hover:text-brand-blue-400 uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                          expandedFaqIndex === idx ? "rotate-180 text-brand-blue-400" : ""
                        }`}
                      />
                    </button>
                    {expandedFaqIndex === idx && (
                      <div className="p-4 pt-0 border-t border-white/10 text-xs text-white/80 leading-relaxed font-light animate-in slide-in-from-top-2 duration-200">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* CALL TO ACTION BOTTOM CARD - Immersive Blue Block Theme */}
            <section className="p-8 md:p-12 rounded-sm bg-brand-blue-600 border-4 border-white text-center space-y-6 relative overflow-hidden flat-shadow-blue">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

              <h2 className="font-display font-black text-3xl md:text-4xl text-white uppercase tracking-tighter italic">
                Ready to Experience the RD's Difference?
              </h2>
              <p className="text-xs text-white/90 max-w-xl mx-auto leading-relaxed font-bold">
                Contact Tiecia Ayers at (817) 719-5056 or lock in your estimate with our custom InstaQuote™ Calculator. We're on standby to serve Houston.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
                <button
                  onClick={() => handleSelectServiceForQuote("")}
                  className="px-8 py-4 rounded-sm bg-white text-brand-dark-950 font-display font-black text-xs uppercase tracking-widest transition-all hover:bg-slate-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.35)] cursor-pointer active:translate-y-0.5"
                >
                  Calculate Instant Quote
                </button>
                <a
                  href="tel:8177195056"
                  className="px-8 py-4 rounded-sm bg-brand-blue-700/90 hover:bg-brand-blue-800 border border-white/20 text-white font-display font-black text-xs uppercase tracking-widest transition-all active:translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-white animate-pulse" />
                  <span>Call or Text (817) 719-5056</span>
                </a>
              </div>
            </section>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: SERVICES PAGE                                      */}
        {/* ========================================================= */}
        {currentTab === "services" && (
          <div className="space-y-12 animate-in fade-in duration-300 text-left">
            <div className="space-y-3 pb-4">
              <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">Our Menu</span>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tighter italic">
                Professional Detailing & Cleaning Solutions
              </h1>
              <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
                We cater to all vehicles from standard sedans, luxury sports, families SUVs, active trucks, to commercial corporate fleets. Choose a primary scope and get an accurate mobile quote!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((s) => (
                <div 
                  key={s.id} 
                  className="rounded-sm overflow-hidden bg-brand-dark-900 border border-white/10 flex flex-col justify-between hover:border-brand-blue-500/30 transition-all duration-300 flat-shadow-dark group"
                >
                  <img
                    src={s.imageUrl}
                    alt={s.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-44 object-cover"
                  />

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Brand dynamic active bar from Design HTML */}
                      <div className="h-1 bg-brand-blue-500 w-12 mb-4 group-hover:w-full transition-all duration-300"></div>
                      
                      {/* Name & Rate Header */}
                      <div className="flex justify-between items-start gap-3 mb-3">
                        <h3 className="font-display font-black text-base text-white uppercase tracking-tight">{s.name}</h3>
                        <span className="px-3 py-1 rounded-sm bg-brand-blue-600 text-white font-mono text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                          {s.priceEstimate}
                        </span>
                      </div>

                      <p className="text-xs text-gray-400 leading-relaxed mb-4">{s.description}</p>
                      
                      {/* Benefits bullet points */}
                      <div className="space-y-2 mb-6">
                        <p className="text-[10px] text-brand-blue-400 font-mono uppercase tracking-widest font-black">Benefits & Inclusions:</p>
                        {s.benefits.map((b, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs text-gray-300">
                            <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5 stroke-[3]" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer duration & CTA */}
                    <div className="pt-4 border-t border-white/10 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                        <span className="font-black">EST. DURATION:</span>
                        <span className="text-white font-bold">{s.estimatedTime.toUpperCase()}</span>
                      </div>

                      <button
                        onClick={() => handleSelectServiceForQuote(s.id)}
                        className="w-full py-2.5 rounded-sm bg-brand-blue-600 font-display font-black text-xs uppercase tracking-widest text-white cursor-pointer hover:bg-brand-blue-700 transition-all shadow-[4px_4px_0px_0px_rgba(14,165,233,0.3)] active:translate-y-0.5 text-center"
                      >
                        Select & Get Quote
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: GALLERY PAGE                                       */}
        {/* ========================================================= */}
        {currentTab === "gallery" && (
          <div className="space-y-12 animate-in fade-in duration-300 text-left">
            <div className="space-y-3 pb-4">
              <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">Real Houston Results</span>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tighter italic">
                Before & After Detailing Transformations
              </h1>
              <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
                Witness firsthand how RD's Mobile Car Wash restores cloudy paint clear coats, extracts carpet coffee spills, and purges wheel dust buildup. Use the dynamic drag slider below.
              </p>
            </div>

            {/* Interactive Before/After Sliders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GALLERY_ITEMS.map((item) => (
                <BeforeAfterSlider
                  key={item.id}
                  beforeUrl={item.beforeUrl}
                  afterUrl={item.afterUrl}
                  title={item.title}
                  category={item.category}
                  description={item.description}
                />
              ))}
            </div>

            {/* Standard Grid of Additional Works with Interactive Lightbox pop */}
            <section className="space-y-6 pt-4">
              <div>
                <h3 className="font-display font-black text-lg text-white uppercase tracking-tight">Auto Care Image Grid</h3>
                <p className="text-xs text-gray-500 mt-1">Tap any image frame below to look closely at our glossy reflections.</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600",
                  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600"
                ].map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setLightboxImage(img)}
                    className="relative rounded-sm overflow-hidden h-36 bg-linear-to-br from-brand-dark-900 to-brand-dark-950 border border-white/10 group cursor-pointer flat-shadow-dark"
                  >
                    <img
                      src={img}
                      alt="RD Detailing static work"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-brand-blue-600/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center font-mono text-[10px] text-white uppercase font-black tracking-widest">
                      INSPECT REFLECTION
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Lightbox Overlay */}
            {lightboxImage && (
              <div 
                className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in duration-300"
                onClick={() => setLightboxImage(null)}
              >
                <div className="relative max-w-3xl max-h-[80vh] overflow-hidden rounded-sm border border-white/20">
                  <img
                    src={lightboxImage}
                    alt="Zoom detailing inspect"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute bottom-3 right-3 text-[10px] font-mono text-white bg-black/80 px-3 py-1.5 rounded-sm border border-white/10 font-black uppercase tracking-widest">
                    CLOSE IMAGE
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: ABOUT US PAGE                                      */}
        {/* ========================================================= */}
        {currentTab === "about" && (
          <div className="space-y-12 animate-in fade-in duration-300 text-left max-w-4xl mx-auto">
            <div className="space-y-3 pb-2 text-center max-w-lg mx-auto">
              <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">The RD's Story</span>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tighter italic">
                Family Owned, Detailing Minded
              </h1>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                Discover the commitment, family culture, and standard of quality of Houston's premier mobile detailing crew.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-4">
              <div className="space-y-4">
                <h3 className="font-display font-black text-xl text-brand-blue-500 uppercase tracking-tight">Our Humble Origin</h3>
                <p className="text-xs text-gray-300 leading-relaxed font-light">
                  RD’s Mobile Car Wash began with a simple but powerful insight: car owners in Houston expect paint and leather maintenance that doesn't consume an entire afternoon waiting on dusty waiting room benches.
                </p>
                <p className="text-xs text-gray-300 leading-relaxed font-light">
                  Managed and led by <strong className="text-white">Tiecia Ayers</strong>, we set off to design a truly mobile, premium car wash company that drives directly to clients' garages, office parking lots, and corporate business centers. We carry clean onboard filtered water systems so your corporate workspace stays tidy.
                </p>
              </div>

              <div className="rounded-sm overflow-hidden h-64 border border-white/10 bg-linear-to-br from-brand-dark-900 to-brand-dark-950 flat-shadow-dark">
                <img
                  src="https://images.unsplash.com/photo-1520340356584-f9917d1ecc6f?auto=format&fit=crop&q=80&w=800"
                  alt="Houston mobile cleaning operation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filter brightness-90 saturate-75"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 font-sans">
              {[
                {
                  title: "Water Filtration",
                  value: "Spot-Free Rinse",
                  desc: "We use processed, mineral-free water which avoids white scale spots and guarantees a mirror sheen."
                },
                {
                  title: "Clean Power Generators",
                  value: "Quiet On-Site",
                  desc: "Our vehicles utilize high-end silent generators. Your family, neighborhood or coworkers won't even notice us."
                },
                {
                  title: "Materials Quality",
                  value: "Premium Polymers",
                  desc: "We skip abrasive automated hard bristles, relying entirely on hand microfibers and high-gloss ceramic bonding."
                }
              ].map((v, i) => (
                <div key={i} className="p-5 rounded-sm bg-brand-dark-900 border border-white/10 space-y-2 flat-shadow-dark group cursor-pointer">
                  <div className="h-0.5 bg-brand-blue-500 w-8 mb-2 group-hover:w-full transition-all duration-300"></div>
                  <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black block">{v.title}</span>
                  <h4 className="text-sm font-black text-white uppercase">{v.value}</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">{v.desc}</p>
                </div>
              ))}
            </div>

            <section className="p-8 rounded-sm bg-brand-dark-900 border-2 border-brand-blue-500/30 text-center space-y-4 flat-shadow-dark">
              <h3 className="font-display font-black text-lg text-white uppercase tracking-wider">Our 100% Satisfaction Guarantee</h3>
              <p className="text-xs text-gray-300 max-w-xl mx-auto leading-relaxed italic font-light">
                "If you are not absolutely thrilled with the cleanliness, smoothness, and gloss of your vehicle once our detailing specialist is finished, we will rework it on the spot until it meets your expectations. This is our promise to you." <br />
                <span className="text-brand-blue-500 block font-black uppercase tracking-widest text-[10px] not-italic mt-3">— TIECIA AYERS, OPERATOR MANAGER</span>
              </p>
            </section>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: CONTACT PAGE & CALCULATOR                         */}
        {/* ========================================================= */}
        {currentTab === "contact" && (
          <div className="space-y-12 animate-in fade-in duration-300 text-left">
            <div className="space-y-3 pb-2">
              <span className="text-[10px] text-brand-blue-400 font-mono tracking-widest uppercase font-black">Houston Dispatch</span>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tighter italic">
                Contact & Sourcing Center
              </h1>
              <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
                Get high-converting local support. Pick an estimate, drop your coordinates, and let our detailers arrive right at your driveway or corporate lot.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: InstaQuote Calculator */}
              <div className="lg:col-span-7" id="quote-section">
                <QuoteCalculator initialServiceId={selectedServiceForQuote} />
              </div>

              {/* Right Column: Business Contact details & Maps */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Information Card */}
                <div className="p-6 rounded-sm bg-brand-dark-900 border border-white/10 space-y-4 text-xs flat-shadow-dark">
                  <h3 className="font-display font-black text-sm text-white uppercase tracking-wider">RD’s Mobile Car Wash Location</h3>
                  <hr className="border-white/10" />

                  <div className="space-y-3.5">
                    <a 
                      href="tel:8177195056" 
                      className="flex items-start gap-3 hover:text-brand-blue-400 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-brand-blue-400 mt-0.5" />
                      <div>
                        <p className="font-black text-white uppercase tracking-tight">Call or Text Manager</p>
                        <p className="text-gray-400 font-mono mt-0.5 font-bold">(817) 719-5056</p>
                      </div>
                    </a>

                    <a 
                      href="mailto:tieciaayers@gmail.com" 
                      className="flex items-start gap-3 hover:text-brand-blue-400 transition-colors"
                    >
                      <Mail className="w-4 h-4 text-brand-blue-400 mt-0.5" />
                      <div>
                        <p className="font-black text-white uppercase tracking-tight">Direct Email Dispatch</p>
                        <p className="text-gray-400 font-mono mt-0.5 font-bold">tieciaayers@gmail.com</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-brand-blue-400 mt-0.5" />
                      <div>
                        <p className="font-black text-white uppercase tracking-tight">Service Area</p>
                        <p className="text-gray-400 mt-0.5 leading-relaxed font-light">
                          Houston, TX and all surrounding suburbs (Sugar Land, Katy, Woodlands, Heights, River Oaks, Bellaire, Cypress).
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-emerald-400 mt-0.5" />
                      <div>
                        <p className="font-black text-white uppercase tracking-tight">Business Hours</p>
                        <div className="text-gray-400 font-mono mt-0.5 leading-relaxed font-bold uppercase">
                          <p>Monday – Saturday: 8:00 AM – 6:00 PM</p>
                          <p>Sunday: By Appointment Only</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Styled Embed Map Frame */}
                <div className="rounded-sm overflow-hidden border border-white/10 h-72 relative bg-brand-dark-900 flat-shadow-dark">
                  <iframe
                     title="RD's Mobile detailing map coverage area in Houston"
                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d443087.9715781358!2d-95.73093952564243!3d29.8159955740115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b8b4488d8501%3A0xca0d02d3cc53e162!2sHouston%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                     width="100%"
                     height="100%"
                     style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) opacity(0.85)" }}
                     allowFullScreen={false}
                     loading="lazy"
                     referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 6: LEAD SUBMISSION TABLE (PORTAL)                    */}
        {/* ========================================================= */}
        {currentTab === "dashboard" && (
          <div className="animate-in fade-in duration-300">
            <LeadDashboard />
          </div>
        )}

      </main>

      {/* Floating Interactive AI Chatbot concierge widget */}
      <Chatbot />

      {/* FLOATING SCROLL TO TOP TRIGGER BUTTON */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-5 sm:right-6 lg:right-6 z-30 p-3 rounded-sm bg-brand-blue-600 hover:bg-brand-blue-700 text-white border border-white/10 transition-all duration-300 shadow-xl cursor-pointer hover:-translate-y-1 flat-shadow-blue flex items-center justify-center"
          title="Scroll smoothly back to top"
        >
          <ArrowUp className="w-4 h-4 stroke-[3]" />
        </button>
      )}

      {/* STICKY BOTTOM MOBILE CALL-NOW FOOTER DRAWER FOR HIGH CONVERSIONS */}
      <div className="sticky bottom-0 left-0 w-full z-45 bg-brand-dark-950/95 border-t-2 border-brand-blue-500 py-3 px-4 flex items-center justify-between sm:hidden text-white font-sans text-xs">
        <div>
          <p className="text-[9px] text-gray-500 uppercase tracking-widest font-mono font-bold">RD'S MOBILE DISPATCH</p>
          <p className="font-black text-white mt-0.5 font-mono">(817) 719-5056</p>
        </div>
        <a
          href="tel:8177195056"
          className="px-4 py-2 rounded-sm bg-brand-blue-600 font-black uppercase text-[10px] tracking-widest text-white shadow-md"
        >
          TAP TO CALL ONSITE
        </a>
      </div>

      {/* COMPLIANT FOOTER ELEMENT */}
      <footer className="relative z-20 border-t border-white/10 bg-brand-dark-950 text-white py-12 px-4 mt-16 text-center text-xs space-y-4">
        <div className="max-w-7xl mx-auto space-y-6">
          
          <div className="flex justify-center items-center gap-2.5 font-display font-black uppercase tracking-tight text-white hover:text-brand-blue-400 transition-colors">
            <Droplet className="w-5 h-5 text-brand-blue-500 animate-pulse" />
            RD'S MOBILE CAR WASH
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-gray-400 font-mono text-[10px] uppercase font-bold tracking-widest">
            <button onClick={() => setCurrentTab("home")} className="hover:text-white transition-colors cursor-pointer">HOME</button>
            <button onClick={() => setCurrentTab("services")} className="hover:text-white transition-colors cursor-pointer">SERVICES</button>
            <button onClick={() => setCurrentTab("gallery")} className="hover:text-white transition-colors cursor-pointer">BEFORE-AFTER GALLERY</button>
            <button onClick={() => setCurrentTab("about")} className="hover:text-white transition-colors cursor-pointer">ABOUT US</button>
            <button onClick={() => setCurrentTab("contact")} className="hover:text-white transition-colors cursor-pointer">CONTACT US</button>
          </div>

          <hr className="border-white/5 max-w-sm mx-auto" />

          <div className="text-gray-500 font-mono text-[10px] leading-relaxed uppercase">
            <p>© {new Date().getFullYear()} RD’s Mobile Car Wash & Auto Detailing Houston. All Rights Reserved.</p>
            <p className="mt-1">Serving Houston Inner-Loop, Memorial, The Heights, River Oaks, Sugar Land, Katy, Pearland, & Woodlands.</p>
          </div>

          {/* Core branding and creator reference */}
          <div className="pt-2">
            Developed by <a href="https://iwebnext.com" target="_blank" rel="noopener noreferrer" className="text-brand-blue-400 hover:text-brand-blue-300 transition-colors font-bold underline">iWebNext</a>
          </div>

        </div>
      </footer>

    </div>
  );
}

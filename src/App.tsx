import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronDown, Menu, X, ArrowRight, Play, Check, 
  Quote, Star, Twitter, Facebook, Linkedin, Instagram, Youtube,
  Shield, ArrowLeft, Sparkles
} from "lucide-react";

// --- Constants & Data ---

const NAV_LINKS = [
  { name: "Platform", href: "#", hasDropdown: true },
  { name: "Solutions", href: "#", hasDropdown: true },
  { name: "About", href: "#" },
  { name: "Pricing", href: "#" },
  { name: "Journal", href: "#" },
];

const LOGOS = [
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66997e96fa2595f5ecfc8721_luminous.svg",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66f5f576b41443d22a372d6f_SONY_MUSIC__logo.jpg",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66f5f60529efa469f3a8368d_IKEA-Logo.wine.svg",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66f5f6a58fd6e44d7e77206b_Sony_logo.svg",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66f5f89429efa469f3ac439e_Heineken_logo.svg.png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66f5fbef486c659394195e77_REMAX_logo.svg.png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66f6f46ae0cc2e4d39d2825f_Toshiba_logo.svg.png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/66997e96fa2595f5ecfc8718_capsule.svg",
];

const TABS = [
  {
    id: "smm",
    label: "Strategic Social Suite",
    title: "Masterful Orchestration",
    sub: "Elite tools for the modern digital architect",
    desc: "Curate and synchronize your digital footprint with unparalleled precision. Our AI-driven engine orchestrates your content across the global stage, ensuring every interaction echoes your brand's unique prestige.",
    image: "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6741bb96f5a93235522b0167_Group%2048095365%20(1).png",
  },
  {
    id: "monitoring",
    label: "Sovereign Monitoring",
    title: "Intelligence Beyond Sight",
    sub: "Hear the whispers of the global market",
    desc: "Secure your legacy with real-time brand sentiment tracking. Anticipate market shifts and engage with your audience through an intelligent listening framework that transforms data into executive foresight.",
    image: "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/674395fc991206e0aa1f1046_Group%201293%20(1).png",
  },
  {
    id: "listings",
    label: "Global Presence",
    title: "Omnichannel Integrity",
    sub: "Unified visibility across all dimensions",
    desc: "Maintain impeccable consistency across every directory and local listing. QAMANISMM ensures your brand's identity is preserved and projected with absolute accuracy, regardless of the platform.",
    image: "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6743a447b63c18d15dcf31c5_Screenshot%202024-11-08%20at%205.24.20%20AM%201%20(1).png",
  },
];

const INTEGRATIONS = [
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6743df7cbd088e4db8e24c1b_Group%201305.png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6743e0ab0bb2b52f38f13bc8_Group%201306%20(1).png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6743e10c267c30888a49fe47_Group%201317%20(6).png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6743dc1853b100a6ab342926_Group%201317%20(3).png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6743db4eca6699f6161bf5a7_Group%201317.png",
  "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6743e03cb8759c34dd0e3518_Group%201316.png",
];

const REVIEW_PLATFORMS = [
  { name: "Capterra", logo: "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6749bd82b8a44ed826bfd5f5_Group%2048095450%20(1).png", rating: "4.9", reviews: "223" },
  { name: "GetApp", logo: "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6749bda4fb9773a4aa39c852_Group%2048095449%20(1).png", rating: "4.9", reviews: "220" },
  { name: "G2", logo: "https://cdn.prod.website-files.com/66997e95fa2595f5ecfc85fa/6749bdcad7e964e760860f9b_Group%2048095448%20(1).png", rating: "4.9", reviews: "440" },
];

// --- Components ---

function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-luxury-blue/90 backdrop-blur-xl py-4 border-b border-white/10 shadow-2xl" : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-3 group">
              <motion.div 
                animate={{ rotate: [0, 90, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-10 h-10 bg-white flex items-center justify-center rounded-sm transition-transform"
              >
                 <span className="text-luxury-blue font-black text-xl italic uppercase font-serif">Q</span>
              </motion.div>
              <span className="text-2xl font-black tracking-widest text-white uppercase italic font-serif">QAMANISMM</span>
            </a>
          </div>

          <div className="hidden lg:flex items-center space-x-12">
            {NAV_LINKS.map((link) => (
              <div key={link.name} className="relative group">
                <a
                  href={link.href}
                  className="flex items-center text-[13px] font-bold uppercase tracking-[2px] text-luxury-silver/70 hover:text-white transition-colors"
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDown className="ml-1 w-3 h-3 opacity-30 group-hover:rotate-180 transition-transform" />}
                </a>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-6">
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-btn luxury-btn-outline text-[12px] uppercase tracking-[2px]"
            >
              Login
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-btn luxury-btn-primary text-[12px] uppercase tracking-[2px]"
            >
              The Experience
            </motion.button>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="lg:hidden fixed inset-0 top-[70px] bg-luxury-blue z-40 p-6"
          >
            <div className="flex flex-col space-y-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href}
                  className="text-2xl font-serif text-white hover:text-luxury-gold transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <div className="pt-8 border-t border-white/10 flex flex-col space-y-4">
                <motion.button whileTap={{ scale: 0.98 }} className="luxury-btn luxury-btn-primary w-full">Access Member Area</motion.button>
                <motion.button whileTap={{ scale: 0.98 }} className="luxury-btn luxury-btn-outline w-full text-white">Guest Entry</motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-48 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[4px] text-luxury-silver/80">The Sovereign Edition v2.0</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1] mb-12">
            The Pinnacle of <br />
            <span className="italic luxury-gradient-text tracking-tight">Social Orchestration</span>
          </h1>
          
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-luxury-silver/60 leading-relaxed font-light mb-16 px-4">
            Command your digital legacy with an AI workforce designed for the elite. 
            Automate complexity. Prescribe perfection. QAMANISMM is the architect of your digital presence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-btn luxury-btn-primary px-12 py-5 text-sm uppercase tracking-[3px]"
            >
              Commence Trial
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-btn luxury-btn-outline px-12 py-5 text-sm uppercase tracking-[3px]"
            >
              Private Consult
            </motion.button>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-20 flex flex-wrap justify-center gap-12 border-t border-white/5 pt-12"
          >
            {["Legacy Protection", "Absolute ROI", "Encrypted Presence"].map((item) => (
              <div key={item} className="flex items-center text-[10px] font-black text-luxury-silver/40 uppercase tracking-[3px]">
                <Check className="w-4 h-4 text-luxury-gold mr-3" />
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Exclusive Feature Cards */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Elite SMM Suite", initials: "ESS", desc: "A unified command center for global cross-platform management." },
            { title: "Sentinel Listening", initials: "SLI", desc: "AI-driven market intelligence identifying sentiments before they surface." },
            { title: "Prestige SEO", initials: "PSE", desc: "Proprietary local algorithms ensuring your brand dominates the skyline." }
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="luxury-glass p-10 text-left group hover:bg-white/[0.08] transition-all cursor-pointer border-white/5"
            >
              <div className="w-12 h-12 mb-8 flex items-center justify-center border border-white/20 text-white font-serif italic text-lg shadow-sm group-hover:bg-white group-hover:text-luxury-blue transition-all duration-500">
                {f.initials}
              </div>
              <h3 className="text-xl font-serif text-white mb-4 group-hover:text-luxury-gold transition-colors">{f.title}</h3>
              <p className="text-luxury-silver/40 text-sm leading-relaxed mb-8">{f.desc}</p>
              <div className="text-[10px] font-bold text-white uppercase tracking-[4px] flex items-center opacity-60 group-hover:opacity-100 transition-opacity">
                Experience Tool <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandTrust() {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-24 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <p className="text-luxury-silver/30 font-bold uppercase tracking-[5px] text-[10px] mb-16">
          Reserved for the Architects of the 21st Century
        </p>
        
        <div className="relative">
          <div className="flex overflow-hidden group">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex items-center space-x-24 whitespace-nowrap py-4"
            >
              {[...LOGOS, ...LOGOS].map((logo, idx) => (
                <img
                  key={idx}
                  src={logo}
                  alt="Partner logo"
                  className="h-10 md:h-14 w-auto grayscale invert opacity-20 hover:opacity-100 transition-all cursor-pointer object-contain"
                  referrerPolicy="no-referrer"
                />
              ))}
            </motion.div>
          </div>
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-luxury-blue to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-luxury-blue to-transparent pointer-events-none" />
        </div>
      </div>
    </motion.section>
  );
}

function PlatformTabs() {
  const [activeTab, setActiveTab] = React.useState(TABS[0]);

  return (
    <section className="py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">
            The Digital Frontier, <br /><span className="italic luxury-gradient-text">Mastered.</span>
          </h2>
          <div className="w-16 h-[1px] bg-white/20 mx-auto" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-16"
        >
          {TABS.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-[3px] transition-all border ${
                activeTab.id === tab.id
                  ? "bg-white text-luxury-blue border-white shadow-2xl"
                  : "bg-transparent text-luxury-silver/50 border-white/10 hover:border-white/30"
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center luxury-glass p-12 md:p-20 border-white/5"
          >
            <div className="order-2 lg:order-1">
              <span className="text-luxury-gold text-[10px] font-bold uppercase tracking-[5px] mb-6 block">Capability Matrix</span>
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">{activeTab.title}</h3>
              <p className="italic text-luxury-silver/40 text-sm mb-10 tracking-wide">{activeTab.sub}</p>
              <p className="text-luxury-silver/60 text-lg leading-relaxed mb-12 font-light">
                {activeTab.desc}
              </p>
              <motion.button 
                whileHover={{ x: 10 }}
                className="luxury-btn luxury-btn-outline text-[10px] uppercase tracking-[3px] px-10"
              >
                Explore The Architecture
              </motion.button>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="relative group overflow-hidden rounded-xl">
                <motion.img
                  layoutId={`tab-img-${activeTab.id}`}
                  src={activeTab.image}
                  alt={activeTab.title}
                  className="relative z-10 w-full grayscale contrast-125"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -inset-10 bg-luxury-blue/50 blur-[100px] z-0 opacity-50" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-serif text-white mb-4">Sovereign <span className="italic luxury-gradient-text font-serif">Connectivity</span></h2>
          <p className="text-luxury-silver/30 text-[10px] font-black uppercase tracking-[5px]">Unified Orchestration Across Every Frontier</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {INTEGRATIONS.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="luxury-glass p-8 flex items-center justify-center border-white/5 group hover:border-luxury-gold/20 transition-all hover:bg-white/[0.05]"
            >
              <img 
                src={img} 
                alt={`Integration ${i}`} 
                className="h-8 w-auto grayscale invert opacity-30 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-32 bg-white/[0.02] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {REVIEW_PLATFORMS.map((platform, i) => (
            <motion.div 
              key={platform.name} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center p-12 luxury-glass border-white/5 group hover:border-luxury-gold/30 transition-all"
            >
              <img src={platform.logo} alt={platform.name} className="h-7 mb-8 object-contain invert opacity-30 group-hover:opacity-100 transition-all" referrerPolicy="no-referrer" />
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-luxury-gold text-luxury-gold" />
                ))}
              </div>
              <p className="text-[10px] font-black text-white uppercase tracking-[4px]">{platform.reviews} Endorsements</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-10 text-luxury-gold">
              <Quote size={48} className="opacity-20 translate-x-[-10px]" />
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-10 leading-[1.1]">
              The attention to <span className="italic luxury-gradient-text tracking-tighter">detail</span> is absolute.
            </h2>
            <p className="text-luxury-silver/50 text-xl leading-relaxed mb-12 font-light italic">
              "The QAMANISMM team operates with a level of precision that is rare in today's landscape. Every need is met before it's even vocalized. It's not just a tool; it's a digital inheritance."
            </p>
            
            <div className="flex space-x-16">
               <div>
                  <motion.p 
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="text-5xl font-serif text-white mb-2 italic"
                  >
                    1.6k
                  </motion.p>
                  <p className="text-luxury-silver/30 text-[10px] font-bold uppercase tracking-[3px]">Monthly Masterpieces</p>
               </div>
               <div>
                  <motion.p 
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="text-5xl font-serif text-white mb-2 italic"
                  >
                    157k
                  </motion.p>
                  <p className="text-luxury-silver/30 text-[10px] font-bold uppercase tracking-[3px]">Unified Interactions</p>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] aspect-video bg-black group"
          >
            <img 
              src="https://picsum.photos/seed/luxury_trust/1280/720" 
              alt="Elite Member"
              className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-md transition-transform"
                >
                   <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <Play className="fill-luxury-blue text-luxury-blue ml-1" />
                   </div>
                </motion.div>
            </div>
            <div className="absolute bottom-10 left-10 right-10 text-white">
               <p className="font-serif text-2xl mb-1 italic">Danielle Wheeler</p>
               <p className="text-[10px] font-bold uppercase tracking-[4px] opacity-40">Principal at WMA Prestige</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-48 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="luxury-glass p-20 md:p-32 border-white/5 relative"
        >
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.08, 0.05] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-0 right-10 -translate-y-1/2 w-40 h-40 bg-luxury-gold rounded-full blur-3xl" 
          />
          
          <h2 className="text-4xl md:text-7xl font-serif text-white mb-10 leading-tight">
             Evolve your <br />Digital <span className="italic luxury-gradient-text tracking-tight">Sovereignty.</span>
          </h2>
          <p className="text-luxury-silver/40 text-xl font-light mb-16 max-w-2xl mx-auto">
            Indulge in a platform where AI meets absolute refinement. 
            Join the architects of tomorrow today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
            <motion.button 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-btn luxury-btn-primary px-16 py-6 text-sm uppercase tracking-[4px]"
            >
              Access Inner Circle
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="luxury-btn luxury-btn-outline px-16 py-6 text-sm uppercase tracking-[4px]"
            >
              View Lookbook
            </motion.button>
          </div>
          
          <div className="mt-20 flex justify-center space-x-12 opacity-30 grayscale invert">
              {LOGOS.slice(0, 4).map((l, i) => <img key={i} src={l} className="h-6" referrerPolicy="no-referrer" />)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-16 mb-24">
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-8 group">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm transition-transform group-hover:rotate-45">
                 <span className="text-luxury-blue font-black text-sm italic uppercase font-serif">Q</span>
              </div>
              <span className="text-xl font-black tracking-widest text-white uppercase italic font-serif">QAMANISMM</span>
            </div>
            <p className="text-luxury-silver/40 text-sm leading-relaxed max-w-xs mb-10 font-light italic">
              The premier social orchestration engine for the world's most distinguished brands and agencies.
            </p>
            <div className="flex space-x-6">
              {[Twitter, Facebook, Linkedin, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-luxury-silver/30 hover:text-white hover:border-white transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Manifesto", links: ["Philosophy", "Craftsmanship", "Innovation", "Legacy"] },
            { title: "The Works", links: ["Features", "Pricing", "Concierge", "Case Studies"] },
            { title: "Insights", links: ["Journal", "Reports", "Whitepapers", "Webinars"] },
            { title: "Contact", links: ["Inquiries", "Lounge", "Status", "Legal"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-white mb-8 uppercase tracking-[3px] text-[10px]">{col.title}</h4>
              <ul className="space-y-6">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs font-light text-luxury-silver/40 hover:text-white transition-colors tracking-wide">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-luxury-silver/20 uppercase tracking-[4px]">
          <p>© {currentYear} QAMANISMM EXCLUSIVE. All rights reserved.</p>
          <div className="flex space-x-12 mt-6 md:mt-0">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Accord</a>
            <a href="#" className="hover:text-white">Global Nodes</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- Main App ---

export default function App() {
  const [view, setView] = React.useState<"landing" | "dashboard" | "add-funds">("landing");
  const [orderStep, setOrderStep] = React.useState(1);
  const [orderData, setOrderData] = React.useState({ 
    platform: "" as string,
    service: "" as string, 
    quantity: 1000,
    targetUrl: ""
  });
  const [funds, setFunds] = React.useState(150.0);

  const calculateCost = (qty: number) => {
    return (qty / 1000) * 1.5;
  };

  const PLATFORMS = [
    { id: "youtube", name: "YouTube", icon: Youtube, color: "#FF0000" },
    { id: "instagram", name: "Instagram", icon: Instagram, color: "#E4405F" },
    { id: "twitter", name: "Twitter/X", icon: Twitter, color: "#1DA1F2" },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "#0A66C2" },
  ];

  const SERVICES: Record<string, string[]> = {
    youtube: ["Subscribers", "Views (High Retention)", "Watch Time"],
    instagram: ["Followers (Elite)", "Likes (HQ)", "Comments (Custom)"],
    twitter: ["Followers", "Retweets", "Likes"],
    linkedin: ["Connections", "Endorsements", "Comments"],
  };

  return (
    <div className="min-h-screen relative selection:bg-luxury-gold/20">
      <div className="luxury-bg-glow" />
      
      {/* Navigation Override */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-luxury-blue/90 backdrop-blur-xl py-4 border-b border-white/10 shadow-2xl"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <button onClick={() => setView("landing")} className="flex items-center space-x-3 group">
                <motion.div 
                  animate={{ rotate: [0, 90, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-8 h-8 bg-white flex items-center justify-center rounded-sm"
                >
                   <span className="text-luxury-blue font-black text-sm italic uppercase font-serif">Q</span>
                </motion.div>
                <span className="text-xl font-black tracking-widest text-white uppercase italic font-serif">QAMANISMM</span>
              </button>
            </div>

            <div className="hidden lg:flex items-center space-x-8">
              <button 
                onClick={() => setView("dashboard")}
                className={`text-[11px] font-bold uppercase tracking-[2px] transition-colors ${view === "dashboard" ? "text-luxury-gold" : "text-luxury-silver/50 hover:text-white"}`}
              >
                Dashboard
              </button>
              <button 
                onClick={() => setView("add-funds")}
                className={`text-[11px] font-bold uppercase tracking-[2px] transition-colors ${view === "add-funds" ? "text-luxury-gold" : "text-luxury-silver/50 hover:text-white"}`}
              >
                Add Funds
              </button>
              <div className="w-[1px] h-4 bg-white/10" />
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-luxury-silver/30 uppercase tracking-[2px]">Balance</span>
                <span className="text-sm font-serif text-white italic">${funds.toFixed(2)}</span>
              </div>
            </div>

            <div className="lg:hidden flex items-center">
              <span className="text-sm font-serif text-luxury-gold mr-4">${funds.toFixed(2)}</span>
              <Menu size={24} className="text-white" />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24 min-h-screen">
        <AnimatePresence mode="wait">
          {view === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero />
              <BrandTrust />
              <PlatformTabs />
              <Integrations />
              <Testimonials />
              <CTASection />
            </motion.div>
          )}

          {view === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto px-6 lg:px-12 py-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <h1 className="text-4xl font-serif text-white mb-2 italic">Strategic Deployment</h1>
                  <p className="text-luxury-silver/40 text-[10px] font-black uppercase tracking-[5px]">AI-Guided Intelligence Agent</p>
                </div>
                
                {/* Step Indicator */}
                <div className="flex items-center space-x-4">
                   {[1, 2, 3, 4].map((s) => (
                     <div key={s} className="flex items-center space-x-4">
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[10px] font-black transition-all ${orderStep >= s ? "bg-white text-luxury-blue border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]" : "border-white/10 text-white/20"}`}>
                           {s}
                        </div>
                        {s < 4 && <div className={`w-8 h-[1px] ${orderStep > s ? "bg-white" : "bg-white/10"}`} />}
                     </div>
                   ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
                {/* Main Wizard Area */}
                <div className="lg:col-span-2">
                  <AnimatePresence mode="wait">
                    {orderStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                        <div className="luxury-glass p-1 border-white/5 rounded-[2rem]">
                          <div className="bg-white/[0.02] rounded-[1.9rem] p-12">
                            <h2 className="text-2xl font-serif text-white mb-2 italic text-center">Stage 1: Territory Selection</h2>
                            <p className="text-luxury-silver/40 text-xs text-center uppercase tracking-[3px] mb-16">Choose your digital frontier</p>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                               {PLATFORMS.map((p) => (
                                 <motion.button
                                   key={p.id}
                                   whileHover={{ scale: 1.05, y: -5 }}
                                   whileTap={{ scale: 0.95 }}
                                   onClick={() => {
                                     setOrderData({ ...orderData, platform: p.id });
                                     setOrderStep(2);
                                   }}
                                   className={`group flex flex-col items-center p-8 rounded-2xl border transition-all ${
                                     orderData.platform === p.id 
                                     ? "bg-white border-white shadow-2xl" 
                                     : "bg-white/[0.03] border-white/5 hover:border-white/20"
                                   }`}
                                 >
                                   <p.icon 
                                     size={32} 
                                     className={`mb-6 transition-colors ${
                                       orderData.platform === p.id ? "text-luxury-blue" : "text-luxury-silver/50 group-hover:text-white"
                                     }`} 
                                   />
                                   <span className={`text-[10px] font-black uppercase tracking-[2px] ${
                                     orderData.platform === p.id ? "text-luxury-blue" : "text-luxury-silver/40 group-hover:text-white"
                                   }`}>
                                     {p.name}
                                   </span>
                                 </motion.button>
                               ))}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-center space-x-4 p-8 luxury-glass border-white/5 text-luxury-gold italic text-xs">
                           <Shield size={16} />
                           <span>AI Security Protocols Active: 256-bit Encrypted Tunnel Engaged</span>
                        </div>
                      </motion.div>
                    )}

                    {orderStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                         <div className="luxury-glass p-12 border-white/5">
                            <button onClick={() => setOrderStep(1)} className="text-[10px] font-bold text-luxury-gold uppercase tracking-[3px] mb-8 flex items-center hover:opacity-70">
                               <ArrowLeft size={12} className="mr-2" /> Return to Platform
                            </button>
                            <h2 className="text-3xl font-serif text-white mb-10">Select Your <span className="italic luxury-gradient-text">Capability</span></h2>
                            
                            <div className="space-y-4">
                               {SERVICES[orderData.platform]?.map((service) => (
                                 <motion.button
                                   key={service}
                                   whileHover={{ x: 10 }}
                                   onClick={() => {
                                     setOrderData({ ...orderData, service });
                                     setOrderStep(3);
                                   }}
                                   className="w-full p-6 text-left luxury-glass border-white/5 hover:bg-white/[0.08] transition-all flex justify-between items-center group"
                                 >
                                    <span className="text-white font-light text-lg">{service}</span>
                                    <ArrowRight size={18} className="text-luxury-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                                 </motion.button>
                               ))}
                            </div>
                         </div>
                      </motion.div>
                    )}

                    {orderStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                         <div className="luxury-glass p-12 border-white/5">
                            <button onClick={() => setOrderStep(2)} className="text-[10px] font-bold text-luxury-gold uppercase tracking-[3px] mb-8 flex items-center hover:opacity-70">
                               <ArrowLeft size={12} className="mr-2" /> Modify Capability
                            </button>
                            <h2 className="text-3xl font-serif text-white mb-4">Target <span className="italic luxury-gradient-text">Identification</span></h2>
                            <p className="text-luxury-silver/40 text-sm mb-12">Provide the destination URL where the orchestration will be deployed.</p>
                            
                            <div className="space-y-8">
                               <div>
                                 <label className="block text-[10px] font-black uppercase tracking-[3px] text-luxury-silver/30 mb-4">Destination Link (URL)</label>
                                 <div className="relative">
                                    <input 
                                      type="text"
                                      placeholder="https://..."
                                      value={orderData.targetUrl}
                                      onChange={(e) => setOrderData({ ...orderData, targetUrl: e.target.value })}
                                      className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-5 text-lg font-light text-white focus:outline-none focus:border-luxury-gold/50"
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20">
                                       <Play size={20} className="text-white" />
                                    </div>
                                 </div>
                               </div>

                               <motion.button 
                                 whileHover={{ scale: 1.02, y: -5 }}
                                 whileTap={{ scale: 0.98 }}
                                 disabled={!orderData.targetUrl}
                                 className="w-full luxury-btn luxury-btn-primary py-6 text-sm uppercase tracking-[5px] disabled:opacity-30 disabled:cursor-not-allowed"
                                 onClick={() => setOrderStep(4)}
                               >
                                 Verify Target & Proceed
                               </motion.button>
                            </div>
                         </div>
                      </motion.div>
                    )}

                    {orderStep === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-10"
                      >
                         <div className="luxury-glass p-12 border-white/5">
                            <button onClick={() => setOrderStep(3)} className="text-[10px] font-bold text-luxury-gold uppercase tracking-[3px] mb-8 flex items-center hover:opacity-70">
                               <ArrowLeft size={12} className="mr-2" /> Modify Destination
                            </button>
                            <h2 className="text-3xl font-serif text-white mb-4">Refine the <span className="italic luxury-gradient-text">Magnitude</span></h2>
                            <p className="text-luxury-silver/40 text-sm mb-12">Specify the volume of orchestration required for this campaign.</p>
                            
                            <div className="space-y-12">
                               <div>
                                 <div className="flex justify-between mb-6">
                                    <label className="text-[10px] font-black uppercase tracking-[3px] text-luxury-silver/30">Quantity Intensity</label>
                                    <span className="text-2xl font-serif text-white italic">{orderData.quantity.toLocaleString()}</span>
                                 </div>
                                 <input 
                                   type="range"
                                   min="100"
                                   max="50000"
                                   step="100"
                                   value={orderData.quantity}
                                   onChange={(e) => setOrderData({ ...orderData, quantity: parseInt(e.target.value) })}
                                   className="w-full h-1 bg-white/10 appearance-none rounded-full accent-luxury-gold cursor-pointer"
                                 />
                                 <div className="flex justify-between mt-4 text-[9px] font-bold text-luxury-silver/20 uppercase tracking-widest">
                                    <span>Initiate (100)</span>
                                    <span>Expansion (25,000)</span>
                                    <span>Dominance (50,000)</span>
                                 </div>
                               </div>

                               <motion.button 
                                 whileHover={{ scale: 1.02, y: -5 }}
                                 whileTap={{ scale: 0.98 }}
                                 className="w-full luxury-btn luxury-btn-primary py-6 text-sm uppercase tracking-[5px]"
                                 onClick={() => {
                                   if (funds >= calculateCost(orderData.quantity)) {
                                      setFunds(prev => prev - calculateCost(orderData.quantity));
                                      alert("Strategic deployment initiated successfully.");
                                      setOrderStep(1);
                                      setOrderData({ platform: "", service: "", quantity: 1000, targetUrl: "" });
                                   } else {
                                      setView("add-funds");
                                   }
                                 }}
                               >
                                 Authorize Campaign — ${calculateCost(orderData.quantity).toFixed(2)}
                               </motion.button>
                            </div>
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* AI Guidance Sidebar */}
                <div className="space-y-8">
                   <div className="luxury-glass p-8 border-white/10 bg-luxury-gold/[0.03] relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4">
                         <Sparkles className="text-luxury-gold w-5 h-5 animate-pulse" />
                      </div>
                      <h3 className="text-sm font-serif text-white mb-6 uppercase tracking-[2px]">AI Tactical Guide</h3>
                      <div className="space-y-6">
                         <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                            <p className="text-[11px] text-luxury-silver/70 leading-relaxed italic">
                               {orderStep === 1 && "The AI recommends selecting the territory where your brand's heritage is most potent. YouTube is currently seeing a 40% uptick in executive engagement."}
                               {orderStep === 2 && `Commanding ${orderData.platform} requires specific capability patterns. Our algorithms suggest starting with 'Elite Followers' to build immediate social gravity.`}
                               {orderStep === 3 && "Secure the destination. Our AI will perform a preliminary handshake with the target URL to ensure optimal delivery velocity."}
                               {orderStep === 4 && "Magnitude is key to algorithmic resonance. Expanding beyond 10,000 units triggers Tier-2 social authority signals across the network."}
                            </p>
                         </div>
                         <div className="flex items-center space-x-3 text-[9px] font-black text-luxury-gold uppercase tracking-[3px]">
                            <div className="w-1 h-1 rounded-full bg-luxury-gold animate-ping" />
                            <span>Real-time Market Pulse: Bullish</span>
                         </div>
                      </div>
                   </div>

                   <div className="luxury-glass p-8 border-white/5 text-center">
                      <p className="text-[9px] font-black text-luxury-silver/20 uppercase tracking-[4px] mb-4">Global Network Load</p>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                         <motion.div 
                           animate={{ width: ["20%", "85%", "45%"] }}
                           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                           className="h-full bg-luxury-gold" 
                         />
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === "add-funds" && (
            <motion.div
              key="add-funds"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto px-6 py-12"
            >
              <div className="text-center mb-16">
                <h1 className="text-4xl font-serif text-white mb-4 italic">Liquidity Injection</h1>
                <p className="text-luxury-silver/40 text-[10px] font-bold uppercase tracking-[4px]">Finance Portal</p>
              </div>

              <div className="luxury-glass p-12 border-white/10 text-center">
                <div className="mb-12">
                   <p className="text-[10px] text-luxury-silver/30 uppercase tracking-[4px] mb-4">Current Asset Value</p>
                   <p className="text-6xl font-serif text-white">${funds.toFixed(2)}</p>
                </div>

                <div className="space-y-6 text-left mb-12">
                   <div>
                     <label className="block text-[10px] font-bold text-luxury-silver/30 uppercase tracking-[3px] mb-3">Deposit Amount (USD)</label>
                     <input 
                       type="number"
                       placeholder="Enter amount..."
                       className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-5 text-2xl font-serif text-white focus:outline-none focus:border-luxury-gold/50"
                     />
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4">
                      <button className="p-4 rounded-xl border border-white/10 bg-white/[0.02] text-white hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest">Credit Card</button>
                      <button className="p-4 rounded-xl border border-white/10 bg-white/[0.02] text-white hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest">Crypto Assets</button>
                   </div>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full luxury-btn luxury-btn-primary py-6 text-sm uppercase tracking-[5px]"
                  onClick={() => {
                    setFunds(prev => prev + 100);
                    setView("dashboard");
                  }}
                >
                  Confirm Injection
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

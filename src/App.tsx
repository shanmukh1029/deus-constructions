import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Dribbble, Instagram, Menu, Twitter, X, Star, Clock, Banknote, ShieldCheck, Building, MapPin, Briefcase, Phone } from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, animate, AnimatePresence, useSpring } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Lenis from 'lenis';

const Magnetic: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
      window.scrollTo(0, 0); // ensure at top when load ends
    }, 2800);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-brand-bg select-none"
        >
          <div className="overflow-hidden mb-8">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
              className="text-[12vw] leading-[0.75] font-serif font-light text-brand-accent tracking-[0.05em]"
            >
              PRISM
            </motion.div>
          </div>
          <div className="w-64 h-[1px] bg-brand-border overflow-hidden relative">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 1 }}
              className="absolute inset-0 bg-brand-accent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Fix for default marker icon in react-leaflet
const createCustomIcon = (isActive: boolean) => {
  return L.divIcon({
    className: 'bg-transparent border-none overflow-visible',
    html: `<div style="transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); transform-origin: bottom center; transform: scale(${isActive ? 1.25 : 1}); filter: ${isActive ? 'drop-shadow(0 0 12px rgba(242,125,38,0.8))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'}; opacity: ${isActive ? 1 : 0.8}; cursor: pointer;" class="hover:opacity-100 hover:scale-110">
             <img src="https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${isActive ? 'orange' : 'grey'}.png" style="width: 25px; height: 41px; display: block;" />
           </div>`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
};

// --- Components ---

const Logo = () => (
  <div className="flex items-center space-x-3">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-brand-accent">
      <path d="M12 2L2 12l10 10 10-10L12 2z" />
      <path d="M2 12h20" />
      <path d="M12 2v20" />
      <path d="M7 7l10 10" />
      <path d="M17 7L7 17" />
    </svg>
    <span className="text-[10px] tracking-[0.3em] font-serif text-brand-accent uppercase mt-1">Prism</span>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const links = ['CASES', 'PROJECTS', 'CONTACTS', 'REVIEWS', 'ABOUT'];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 h-[80px] flex items-center justify-between px-8 md:px-16 lg:px-24 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-bg/90 backdrop-blur-md border-b border-brand-border' : 'bg-transparent border-transparent'}`}>
        <Logo />

        <div className="hidden md:flex items-center space-x-12">
          {links.map((link) => (
            <Magnetic key={link}>
              <a href={`#${link.toLowerCase()}`} className="group relative text-[9px] tracking-[0.2em] text-brand-muted hover:text-brand-accent transition-colors uppercase block">
                {link}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            </Magnetic>
          ))}
        </div>

        <button
          className="md:hidden text-brand-accent p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-[80px] bg-brand-bg z-40 md:hidden flex flex-col items-center pt-12 space-y-8 border-t border-brand-border">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="group relative text-xs tracking-[0.2em] text-brand-muted hover:text-brand-accent transition-colors uppercase"
              onClick={() => setIsOpen(false)}
            >
              {link}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      )}
    </>
  );
};

const Button = ({ children, variant = 'outline', className = '', ...props }: any) => {
  const baseStyle = "inline-flex items-center justify-center text-[10px] tracking-[0.2em] uppercase transition-all duration-300";
  const variants = {
    outline: "border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-bg hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(242,125,38,0.4)] px-8 py-4",
    solid: "bg-brand-accent text-brand-bg hover:bg-opacity-90 hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(242,125,38,0.6)] px-8 py-4",
    icon: "border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-bg hover:scale-[1.05] hover:shadow-[0_0_15px_rgba(242,125,38,0.4)] p-3"
  };

  return (
    <Magnetic>
      <button className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`} {...props}>
        {children}
      </button>
    </Magnetic>
  );
};

const SectionHeading = ({ title, subtitle, align = 'right' }: { title: string, subtitle?: string, align?: 'left' | 'right' }) => (
  <div className={`flex flex-col ${align === 'right' ? 'items-end text-right' : 'items-start text-left'} mb-16`}>
    <div className="overflow-hidden pb-4">
      <motion.h2
        initial={{ y: "100%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="text-5xl md:text-7xl lg:text-[80px] font-serif font-light text-brand-accent uppercase tracking-wide mb-4 leading-none"
      >
        {title}
      </motion.h2>
    </div>
    {subtitle && (
      <div className="overflow-hidden">
        <motion.p
          initial={{ y: "100%" }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-[10px] md:text-xs text-brand-muted tracking-[0.2em] uppercase max-w-xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    )}
  </div>
);

// --- Sections ---

const AnimatedNumber = ({ value }: { value: number }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, { duration: 2, ease: "easeOut", delay: 1 });
    return controls.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 px-8 md:px-16 lg:px-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <motion.div style={{ y }} className="absolute inset-0 z-0 will-change-transform transform-gpu">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/80 via-transparent to-brand-bg z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg/90 via-brand-bg/40 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80"
          alt="Luxury Country House"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-[130px] leading-[0.9] font-serif font-light text-brand-accent uppercase tracking-tight mb-8"
        >
          Building Your Dreams Into Reality
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="text-[10px] md:text-xs text-brand-muted tracking-[0.2em] uppercase max-w-2xl mb-12 leading-relaxed"
        >
          Reliable construction & real estate services in Hyderabad
        </motion.p>
        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
        >
          <Button onClick={() => window.location.href = 'tel:7306063147'}>Call Now</Button>
          <Button variant="solid" onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}>Get a Quote</Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
        className="relative z-20 mt-auto pt-32 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-3xl"
      >
        <div>
          <div className="text-4xl font-serif font-light text-brand-accent mb-2"><AnimatedNumber value={1} /></div>
          <div className="text-[9px] tracking-[0.2em] text-brand-muted uppercase leading-relaxed">Year of Experience</div>
        </div>
        <div>
          <div className="text-4xl font-serif font-light text-brand-accent mb-2"><AnimatedNumber value={54} /></div>
          <div className="text-[9px] tracking-[0.2em] text-brand-muted uppercase leading-relaxed">Unique projects for our clients</div>
        </div>
        <div>
          <div className="text-4xl font-serif font-light text-brand-accent mb-2"><AnimatedNumber value={36} /></div>
          <div className="text-[9px] tracking-[0.2em] text-brand-muted uppercase leading-relaxed">Masters with extensive experience</div>
        </div>
      </motion.div>

      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col space-y-8 z-20">
        <a href="#" className="text-brand-muted hover:text-brand-accent hover:scale-110 transition-all duration-300"><Dribbble size={16} strokeWidth={1.5} /></a>
        <a href="#" className="text-brand-muted hover:text-brand-accent hover:scale-110 transition-all duration-300"><Twitter size={16} strokeWidth={1.5} /></a>
        <a href="#" className="text-brand-muted hover:text-brand-accent hover:scale-110 transition-all duration-300"><Instagram size={16} strokeWidth={1.5} /></a>
      </div>
    </section>
  );
};

const Services = () => (
  <section id="services" className="py-24 px-8 md:px-16 lg:px-24 border-t border-brand-border">
    <SectionHeading title="Our Services" />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left">
      {[
        { icon: Building, title: "Residential Construction", desc: "Building your dream home with top quality structure and materials." },
        { icon: MapPin, title: "Commercial Construction", desc: "Creating powerful, functional commercial spaces for modern business needs." },
        { icon: Briefcase, title: "Contracting Services", desc: "Full-scale contracting management ensuring projects finish on time." },
        { icon: ShieldCheck, title: "Concrete & Structural", desc: "Strong foundations and precise structural work to last generations." }
      ].map((service, idx) => (
        <div key={idx} className="bg-brand-surface border border-brand-border p-8 hover:border-brand-accent transition-colors group flex flex-col items-center md:items-start">
          <service.icon size={32} strokeWidth={1.5} className="text-brand-accent mb-6 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl font-serif font-light text-white uppercase mb-4">{service.title}</h3>
          <p className="text-[10px] text-brand-muted tracking-[0.2em] uppercase leading-relaxed">{service.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

const WhyChooseUs = () => {
  return (
    <section id="trust" className="py-24 px-8 md:px-16 lg:px-24 border-t border-brand-border relative overflow-hidden">
      <SectionHeading title="Why Choose Us" subtitle="Building trust with every project we undertake" align="left" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mt-16">
        {[
          { icon: Star, title: "High Quality Construction", desc: "Highest standards of materials and craftsmanship." },
          { icon: Clock, title: "On-Time Project Delivery", desc: "We complete our projects within the committed timeframes." },
          { icon: Banknote, title: "Cost Effective Solutions", desc: "Best value for your investments without compromising quality." },
          { icon: ShieldCheck, title: "Trusted by Clients", desc: "A 5.0 Star rated reliability and transparency in every step." },
        ].map((item, idx) => (
          <div key={idx} className="border-l border-brand-accent pl-6 py-2">
            <item.icon size={32} className="text-brand-accent mb-6" strokeWidth={1.5} />
            <h4 className="text-sm font-serif text-white uppercase tracking-widest mb-3">{item.title}</h4>
            <p className="text-[9px] text-brand-muted tracking-[0.2em] uppercase leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const MakeDream = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="relative py-32 px-8 md:px-16 lg:px-24 border-t border-brand-border overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 -top-[20%] -bottom-[20%] z-0 will-change-transform transform-gpu">
        <img
          src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Cozy Cabin"
          className="w-full h-full object-cover object-center opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-brand-bg via-brand-bg/80 to-transparent" />
      </motion.div>

      <div className="relative z-10 flex flex-col items-end text-right max-w-3xl ml-auto">
        <h2 className="text-5xl md:text-7xl lg:text-[80px] font-serif font-light text-brand-accent uppercase tracking-wide mb-6 leading-none">Make Your Dream<br />Come True</h2>
        <p className="text-[10px] md:text-xs text-brand-muted tracking-[0.2em] uppercase mb-12 leading-relaxed max-w-lg">
          Become the owner of the best home now. Our team is ready to work of any complexity
        </p>
        <Button>Make an Order</Button>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600566753086-00f18efc2291?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1600585154526-990dced4ea0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 border-t border-brand-border">
      <SectionHeading title="Our Projects" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="aspect-[3/4] overflow-hidden">
          <img src={projects[0]} alt="Project 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        </div>
        <div className="aspect-[3/4] overflow-hidden">
          <img src={projects[1]} alt="Project 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        </div>
        <div className="flex flex-col gap-6">
          <div className="aspect-video overflow-hidden">
            <img src={projects[2]} alt="Project 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1 overflow-hidden">
            <img src={projects[3]} alt="Project 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      <Button className="w-full">Show More</Button>
    </section>
  );
};

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const reviews = [
    {
      text: "Got fabulous experience with Prism team. Project finished on time, cost effective with quality.",
      name: "Customer Review",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      images: []
    },
    {
      text: "Quality is very good. Congratulations to the team.",
      name: "Customer Review",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      images: []
    }
  ];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = reviews.length - 1;
      if (nextIndex >= reviews.length) nextIndex = 0;
      return nextIndex;
    });
  };

  return (
    <section id="reviews" className="py-24 px-8 md:px-16 lg:px-24 border-t border-brand-border overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <SectionHeading title="Reviews" />
        <div className="flex gap-4">
          <button
            onClick={() => paginate(-1)}
            className="w-12 h-12 border border-brand-border flex items-center justify-center text-brand-muted hover:text-brand-accent hover:border-brand-accent hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(242,125,38,0.5)] transition-all duration-300"
          >
            <ChevronLeft size={20} strokeWidth={1} />
          </button>
          <button
            onClick={() => paginate(1)}
            className="w-12 h-12 border border-brand-border flex items-center justify-center text-brand-muted hover:text-brand-accent hover:border-brand-accent hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(242,125,38,0.5)] transition-all duration-300"
          >
            <ChevronRight size={20} strokeWidth={1} />
          </button>
        </div>
      </div>

      <div className="relative h-[500px] md:h-[350px] w-full max-w-5xl mx-auto">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            className="absolute inset-0 bg-brand-surface p-8 md:p-12 flex flex-col md:flex-row gap-8 md:gap-16 border border-brand-border cursor-grab active:cursor-grabbing"
          >
            <div className="flex-1 flex flex-col">
              <div className="text-brand-accent font-serif text-6xl leading-none mb-6">"</div>
              <p className="text-xs md:text-sm text-brand-muted uppercase tracking-[0.2em] leading-relaxed mb-8 flex-1">
                {reviews[currentIndex].text}
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <img src={reviews[currentIndex].avatar} alt={reviews[currentIndex].name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <span className="text-[10px] text-white uppercase tracking-[0.2em]">{reviews[currentIndex].name}</span>
              </div>
            </div>

            {reviews[currentIndex].images.length > 0 && (
              <div className="flex md:flex-col gap-4 justify-center">
                {reviews[currentIndex].images.map((img, i) => (
                  <div key={i} className="w-20 h-20 md:w-24 md:h-24 overflow-hidden border border-brand-border">
                    <img src={img} alt="House" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-3 mt-12">
        {reviews.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? "bg-brand-accent w-8" : "bg-brand-border hover:bg-brand-muted"
              }`}
          />
        ))}
      </div>
    </section>
  );
};

const Contacts = () => {
  const mapCenter = [17.4023, 78.4830]; // Himayatnagar, Hyderabad
  const [activeLocationId, setActiveLocationId] = useState<number | null>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const locations = [
    { id: 1, pos: [17.4023, 78.4830], title: "Main Office", desc: "Himayatnagar, Hyderabad", details: "Visit our operations hub for consultation. Open 9 AM - 7 PM.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80" }
  ];

  const activeLocation = locations.find(l => l.id === activeLocationId);

  return (
    <section id="contacts" className="py-24 px-8 md:px-16 lg:px-24 border-t border-brand-border">
      <SectionHeading title="Contacts" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="grid grid-cols-2 gap-y-12 gap-x-8">
          <div>
            <h4 className="text-xl font-serif font-light text-brand-accent uppercase mb-4">Mail</h4>
            <p className="text-[10px] text-brand-muted tracking-[0.2em] uppercase">globalcc01@gmail.com</p>
          </div>
          <div>
            <h4 className="text-xl font-serif font-light text-brand-accent uppercase mb-4">Phone</h4>
            <a href="tel:09849531395" className="text-[10px] text-brand-muted tracking-[0.2em] uppercase hover:text-brand-accent">+91 098495 31395</a>
          </div>
          <div>
            <h4 className="text-xl font-serif font-light text-brand-accent uppercase mb-4">Address</h4>
            <p className="text-[10px] text-brand-muted tracking-[0.2em] uppercase leading-relaxed">205, 2nd Floor, AP State Housing Board,<br />Himayatnagar,<br />Hyderabad, Telangana 500029</p>
          </div>
          <div>
            <h4 className="text-xl font-serif font-light text-brand-accent uppercase mb-4">Business Hours</h4>
            <p className="text-[10px] text-brand-muted tracking-[0.2em] uppercase leading-relaxed">Open – Closes at 7:00 PM</p>
          </div>
          <div className="col-span-2">
            <h4 className="text-xl font-serif font-light text-brand-accent uppercase mb-4 pt-4">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="text-brand-muted hover:text-brand-accent hover:scale-110 transition-all duration-300"><Dribbble size={18} strokeWidth={1.5} /></a>
              <a href="#" className="text-brand-muted hover:text-brand-accent hover:scale-110 transition-all duration-300"><Twitter size={18} strokeWidth={1.5} /></a>
              <a href="#" className="text-brand-muted hover:text-brand-accent hover:scale-110 transition-all duration-300"><Instagram size={18} strokeWidth={1.5} /></a>
            </div>
          </div>
          <div className="col-span-2 h-[400px] bg-brand-surface relative z-0 border border-brand-border overflow-hidden">
            <MapContainer center={mapCenter as any} zoom={12} scrollWheelZoom={false} className="w-full h-full z-0 absolute inset-0">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              {locations.map(loc => (
                <Marker
                  key={loc.id}
                  position={loc.pos as any}
                  icon={createCustomIcon(loc.id === activeLocationId)}
                  eventHandlers={{
                    click: () => setActiveLocationId(loc.id === activeLocationId ? null : loc.id),
                  }}
                />
              ))}
            </MapContainer>

            {/* Interactive Info Card */}
            <AnimatePresence mode="wait">
              {activeLocation && (
                <motion.div
                  key={activeLocation.id}
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute top-4 left-4 z-[1000] w-64 bg-brand-bg/95 backdrop-blur-md border border-brand-border p-4 shadow-2xl"
                >
                  <img src={activeLocation.image} alt={activeLocation.title} className="w-full h-32 object-cover mb-4" referrerPolicy="no-referrer" />
                  <h3 className="font-serif text-lg text-brand-accent mb-1">{activeLocation.title}</h3>
                  <p className="text-[10px] text-brand-muted uppercase tracking-[0.1em] mb-3">{activeLocation.desc}</p>
                  <p className="text-xs text-brand-muted leading-relaxed">{activeLocation.details}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          setIsSubmitting(true);
          setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setTimeout(() => setIsSubmitted(false), 3000);
          }, 1500);
        }}>
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full min-h-[300px] flex flex-col items-center justify-center text-center space-y-4 border border-brand-accent/30 bg-brand-accent/5 p-8"
            >
              <div className="w-16 h-16 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent mb-4">
                <Check size={32} />
              </div>
              <h3 className="text-2xl font-serif text-brand-accent">Message Sent</h3>
              <p className="text-xs text-brand-muted tracking-[0.2em] uppercase">We will get back to you shortly</p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <motion.input
                whileFocus={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.02)" }}
                transition={{ duration: 0.2 }}
                type="tel"
                required
                placeholder="PHONE"
                className="w-full bg-transparent border border-brand-border px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-accent transition-colors"
              />
              <motion.input
                whileFocus={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.02)" }}
                transition={{ duration: 0.2 }}
                type="text"
                required
                placeholder="NAME"
                className="w-full bg-transparent border border-brand-border px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-accent transition-colors"
              />
              <motion.textarea
                whileFocus={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.02)" }}
                transition={{ duration: 0.2 }}
                placeholder="MESSAGE (NOT NECESSARY)"
                rows={4}
                className="w-full bg-transparent border border-brand-border px-6 py-4 text-[10px] tracking-[0.2em] uppercase text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-accent transition-colors resize-none"
              />
              <Button type="submit" className="w-full relative overflow-hidden" disabled={isSubmitting}>
                <span className={isSubmitting ? "opacity-0" : "opacity-100"}>Send</span>
                {isSubmitting && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-brand-bg border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </Button>

              <div className="space-y-4 pt-4">
                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="w-4 h-4 border border-brand-border flex items-center justify-center mt-0.5 group-hover:border-brand-accent transition-colors">
                    <Check size={12} className="text-brand-accent opacity-0 group-hover:opacity-100" />
                  </div>
                  <span className="text-[9px] text-brand-muted uppercase tracking-[0.2em] leading-relaxed flex-1">I agree to the processing of personal data</span>
                </label>
                <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="w-4 h-4 border border-brand-border flex items-center justify-center mt-0.5 group-hover:border-brand-accent transition-colors">
                    <Check size={12} className="text-brand-accent opacity-0 group-hover:opacity-100" />
                  </div>
                  <span className="text-[9px] text-brand-muted uppercase tracking-[0.2em] leading-relaxed flex-1">I want to receive newsletters about new offers to my email</span>
                </label>
              </div>
            </motion.div>
          )}
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <footer className="pt-24 pb-12 px-8 md:px-16 lg:px-24 border-t border-brand-border overflow-hidden flex flex-col">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-full flex justify-center items-center select-none mb-16"
      >
        <div className="text-[20vw] lg:text-[18vw] leading-[0.75] font-serif font-light text-brand-muted/30 tracking-[0.05em] flex items-start ml-[4vw]">
          {['P', 'R', 'I', 'S', 'M'].map((letter, index) => (
            <motion.span key={index} variants={letterVariants} className="inline-block">
              {letter}
            </motion.span>
          ))}
          <motion.span variants={letterVariants} className="text-[6vw] font-sans font-bold tracking-normal mt-[2vw] ml-[1vw] inline-block">
            ™
          </motion.span>
        </div>
      </motion.div>

      <div className="w-full flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.2em] text-brand-muted uppercase gap-6">
        <div>© 2026 PRISM CONSTRUCTION. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-8">
          <a href="#" className="group relative hover:text-brand-accent transition-colors">
            Privacy Policy
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#" className="group relative hover:text-brand-accent transition-colors">
            Terms of Service
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
      </div>
    </footer>
  );
};

const StickyCallbackButton = () => {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsVisible(latest > 500);
    });
  }, [scrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-8 right-8 z-50"
        >
          <button
            onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative flex items-center gap-3 bg-brand-surface border border-brand-border px-6 py-4 shadow-2xl hover:border-brand-accent hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(242,125,38,0.3)] transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-brand-accent/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <div className="relative flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-white group-hover:text-brand-accent transition-colors">
                Request a Callback
              </span>
              <ArrowUpRight size={14} className="text-brand-muted group-hover:text-brand-accent transition-colors" />
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const AboutUs = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section id="about" ref={ref} className="relative py-32 px-8 md:px-16 lg:px-24 border-t border-brand-border overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 -top-[20%] -bottom-[20%] z-0 will-change-transform transform-gpu">
        <img
          src="https://images.unsplash.com/photo-1628624747186-a941c476b7ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Prism Construction"
          className="w-full h-full object-cover object-center opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-brand-bg/80 to-brand-bg" />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionHeading title="About Us" align="left" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-2xl font-serif font-light text-brand-accent uppercase mb-6">Our History</h3>
              <p className="text-[10px] md:text-xs text-brand-muted tracking-[0.2em] uppercase leading-relaxed">
                Prism Construction & Contracting Company is renowned as the best construction company in Hyderabad. With a professional team and a quality-focused work ethic, we establish deep trust with our clients by prioritizing top-tier structural integrity and uncompromised customer satisfaction.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-serif font-light text-brand-accent uppercase mb-6">Our Mission</h3>
              <p className="text-[10px] md:text-xs text-brand-muted tracking-[0.2em] uppercase leading-relaxed">
                To deliver premium, durable construction and modern real estate solutions. We believe a building is more than a structure—it's a foundation for trust, reflecting the highest standards of quality, safety, and modern design.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-serif font-light text-brand-accent uppercase mb-8">Core Values</h3>
            <div className="space-y-8">
              {[
                { title: "Craftsmanship", desc: "Uncompromising attention to detail and the use of premium materials." },
                { title: "Innovation", desc: "Integrating cutting-edge smart home technologies seamlessly into classic designs." },
                { title: "Sustainability", desc: "Eco-friendly building practices that respect and preserve the surrounding environment." },
                { title: "Exclusivity", desc: "Every project is a unique masterpiece, never to be replicated." }
              ].map((value, idx) => (
                <div key={idx} className="border-l border-brand-accent pl-6 hover:border-l-4 transition-all duration-300">
                  <h4 className="text-sm font-serif text-white uppercase tracking-widest mb-2">{value.title}</h4>
                  <p className="text-[9px] text-brand-muted tracking-[0.2em] uppercase leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  useEffect(() => {
    // @ts-ignore
    const lenis = new Lenis({
      duration: 0.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-accent selection:text-brand-bg">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <MakeDream />
        <Projects />
        <Reviews />
        <AboutUs />
        <div id="contacts">
          <Contacts />
        </div>
      </main>
      <Footer />
      <StickyCallbackButton />
    </div>
  );
}


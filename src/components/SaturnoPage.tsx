"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useInView,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion";
import {
  Globe,
  ShoppingCart,
  Code2,
  Search,
  Smartphone,
  Wrench,
  MessageCircle,
  Mail,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  ArrowRight,
  Star,
  ArrowUpRight,
  Bot,
  Zap,
  Clock,
  Users,
  Camera,
} from "lucide-react";

/* ─────────────────────────── helpers ─────────────────────────── */

function useScrollInView(threshold = 0.15) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}

const EASE_OUT = [0.22, 0.61, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as never } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const letterVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] as never } },
};

/* Animated headline — splits words */
function AnimatedHeading({ text, className }: { text: string; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const words = text.split(" ");
  return (
    <motion.h2
      ref={ref}
      className={className}
      variants={stagger}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      aria-label={text}
    >
      {words.map((word, i) => (
        <motion.span key={i} variants={letterVariant} className="inline-block mr-[0.25em]">
          {word}
        </motion.span>
      ))}
    </motion.h2>
  );
}

/* Counter */
function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  return <span>{target}{suffix}</span>;
}

/* Scroll-progress bar */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
      style={{ scaleX, background: "#3D7EFF" }}
    />
  );
}

/* Floating particles background */
function Particles() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 4,
    duration: Math.random() * 6 + 8,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.id % 3 === 0 ? "#3D7EFF" : "#7AB8FF",
            opacity: 0.25,
          }}
          animate={{ y: [0, -40, 0], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* Horizontal marquee */
function Marquee({ items }: { items: string[] }) {
  return (
    <div className="relative overflow-hidden py-4" aria-hidden="true">
      <div className="flex">
        {[0, 1].map((clone) => (
          <motion.div
            key={clone}
            className="flex shrink-0 gap-12 pr-12"
            animate={{ x: clone === 0 ? [0, "-100%"] : ["0%", "-100%"] }}
            initial={{ x: clone === 1 ? "100%" : "0%" }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {items.map((item) => (
              <span
                key={item}
                className="text-sm font-medium px-5 py-2 rounded-full border border-[#141C35] text-[#8892A4] whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </motion.div>
        ))}
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none" style={{ background: "linear-gradient(90deg, #06080F, transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none" style={{ background: "linear-gradient(-90deg, #06080F, transparent)" }} />
    </div>
  );
}

/* Tilt card */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-50, 50], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-6, 6]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}

/* Saturn Logo */
function SaturnoLogo({ size = 32, showText = true, textSize = "text-xl" }: { size?: number; showText?: boolean; textSize?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="8" fill="#3D7EFF" fillOpacity="0.3" />
        <circle cx="20" cy="20" r="5" fill="#3D7EFF" />
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "20px 20px" }}>
          <ellipse cx="20" cy="20" rx="17" ry="5" stroke="#3D7EFF" strokeWidth="2" fill="none" />
        </motion.g>
      </svg>
      {showText && (
        <span className={`font-bold ${textSize}`} style={{ fontFamily: "var(--font-heading)" }}>
          <span style={{ color: "#3D7EFF" }}>Saturno</span>
          <span className="text-white">Pixel</span>
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────── data ─────────────────────────── */

const services = [
  { icon: Globe,        title: "Diseño Web",           desc: "Páginas que comunican bien y convierten visitas en clientes. Rápidas, modernas y pensadas para tu negocio." },
  { icon: ShoppingCart, title: "Tiendas Online",        desc: "E-commerce completo: catálogo, pagos, envíos y panel de administración. Vendés las 24 horas." },
  { icon: Code2,        title: "Sistemas a Medida",     desc: "Software que se adapta a cómo trabajás, no al revés. Automatizá procesos y ahorré tiempo real." },
  { icon: Search,       title: "SEO y Posicionamiento", desc: "Aparecer primero en Google no es casualidad. Optimizamos cada página para que te encuentren antes que a la competencia." },
  { icon: Smartphone,   title: "Apps Web",              desc: "Aplicaciones que funcionan en cualquier dispositivo. Sin instalar nada, siempre disponibles." },
  { icon: Wrench,       title: "Mantenimiento",         desc: "Tu web en manos de alguien que la conoce. Actualizaciones, backups y soporte cuando lo necesitás." },
];

const reasons = [
  { title: "Resultados que se miden",  desc: "No entregamos webs bonitas y desaparecemos. Seguimos el rendimiento y ajustamos lo que no funciona." },
  { title: "Precio sin sorpresas",     desc: "Presupuesto claro antes de arrancar. Sin costos ocultos, sin cobros extra por cosas que deberían estar incluidas." },
  { title: "Soporte de verdad",        desc: "Cuando tenés un problema, hablás con una persona. No con un ticket de soporte que nadie lee." },
];

const steps = [
  { num: "01", title: "Consulta",    desc: "Entendemos tu negocio, tus objetivos y qué necesita tu cliente ideal." },
  { num: "02", title: "Diseño",      desc: "Mockup visual antes de escribir una línea de código. Aprobás antes de arrancar." },
  { num: "03", title: "Desarrollo",  desc: "Construimos rápido y con calidad. Te mostramos el avance en cada etapa." },
  { num: "04", title: "Lanzamiento", desc: "Publicamos, configuramos el SEO técnico y te capacitamos para administrar tu sitio." },
];

const featuredClients = [
  { name: "BellezaYai", role: "Estética", mark: "BY" },
  { name: "LavaderoVega", role: "Lavadero", mark: "LV" },
  { name: "SiProducciones", role: "Productora audiovisual", mark: "SI" },
  { name: "El Telón", role: "Salón de eventos", mark: "ET" },
  { name: "DS Distribuidora", role: "Distribuidora mayorista", mark: "DS" },
];

const testimonials = [
  {
    name: "BellezaYai",
    role: "Estética",
    text: "Con el sistema de turnos ordenamos toda la agenda. Reducimos ausencias, automatizamos recordatorios y ahora atendemos con mucha más claridad.",
    stars: 5,
  },
  {
    name: "LavaderoVega",
    role: "Lavadero",
    text: "La app de lavadero nos simplificó el día a día: entradas, estados de vehículos y entregas en un solo panel. Ganamos tiempo y evitamos errores.",
    stars: 5,
  },
  { name: "SiProducciones", role: "Productora audiovisual", text: "Buscábamos una web más seria para mostrar servicios y recibir consultas. El resultado quedó claro, moderno y profesional.", stars: 5 },
  { name: "El Telón", role: "Salón de eventos", text: "Necesitábamos presencia online para mostrar el salón y captar más reservas. La propuesta quedó visual, simple y efectiva.", stars: 5 },
  { name: "DS Distribuidora", role: "Distribuidora mayorista", text: "Nos ayudó a ordenar mejor la presencia digital y transmitir más confianza desde el primer vistazo.", stars: 5 },
];

const techStack = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js",
  "PostgreSQL", "Stripe", "Vercel", "WordPress", "WooCommerce",
  "MongoDB", "Firebase", "REST APIs", "SEO Técnico",
];

/* ─────────────────────────── Navbar ─────────────────────────── */

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Servicios",   href: "#servicios"  },
    { label: "Portfolio",   href: "#portfolio"  },
    { label: "Proceso",     href: "#proceso"    },
    { label: "Testimonios", href: "#testimonios"},
    { label: "Contacto",    href: "#contacto"   },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#070710]/90 backdrop-blur-xl border-b border-[#141C35]" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Navegación principal">
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SaturnoLogo size={28} showText={true} textSize="text-xl" />
        </motion.a>

        <motion.ul
          className="hidden md:flex items-center gap-8"
          role="list"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <motion.a
                href={l.href}
                className="text-sm text-[#8892A4] hover:text-white transition-colors duration-200 relative group"
                whileHover={{ color: "#ffffff" }}
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300" style={{ background: "#3D7EFF" }} />
              </motion.a>
            </li>
          ))}
        </motion.ul>

        <motion.a
          href="https://wa.me/5491160148890?text=Hola!%20Vi%20tu%20página%20y%20quiero%20saber%20más."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white"
          style={{ background: "#3D7EFF" }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px #3D7EFF60" }}
          whileTap={{ scale: 0.97 }}
        >
          <MessageCircle size={15} />
          Hablemos
        </motion.a>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0F0F1E] border-t border-[#141C35]"
          >
            <ul className="px-6 py-4 flex flex-col gap-4" role="list">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[#8892A4] hover:text-white transition-colors text-base" onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://wa.me/5491160148890?text=Hola!%20Vi%20tu%20página%20y%20quiero%20saber%20más."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white w-fit"
                  style={{ background: "#3D7EFF" }}
                >
                  <MessageCircle size={15} />
                  Hablemos por WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─────────────────────────── Hero ─────────────────────────── */

function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 40);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 40);
  }, [mouseX, mouseY]);

  const [typed, setTyped] = useState("");
  const full = "Diseño web · Sistemas · SEO";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTyped(full.slice(0, ++i));
      if (i >= full.length) clearInterval(t);
    }, 45);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-16"
      onMouseMove={handleMouseMove}
    >
      {/* Animated background */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y }} aria-hidden="true">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px]"
          style={{ background: "#3D7EFF", opacity: 0.15, x: springX, y: springY }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-[120px]"
          style={{ background: "#7AB8FF", opacity: 0.08, x: useTransform(springX, (v) => -v * 0.5), y: useTransform(springY, (v) => -v * 0.5) }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,107,43,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,43,0.6) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </motion.div>

      <Particles />

      <motion.div className="relative max-w-5xl mx-auto text-center" style={{ opacity }}>
        {/* Badge with typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span
            className="inline-block px-5 py-2 rounded-full text-xs font-medium border font-mono tracking-wider"
            style={{ color: "#3D7EFF", borderColor: "#3D7EFF33", background: "#3D7EFF0D" }}
          >
            {typed}
            <span className="animate-pulse">|</span>
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="mb-6 overflow-hidden">
          <motion.div className="overflow-hidden">
            <motion.h1
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 0.61, 0.36, 1] as never }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="block text-white">Tu negocio merece</span>
              <span className="block" style={{ color: "#3D7EFF" }}>una web que vende</span>
            </motion.h1>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-lg md:text-xl text-[#8892A4] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Creamos webs, tiendas online y sistemas a medida para negocios que quieren crecer.
          Con SEO incluido desde el primer día y soporte cuando lo necesitás.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20saber%20más%20sobre%20sus%20servicios."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white"
            style={{ background: "#3D7EFF" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px #3D7EFF50" }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={18} />
            Escribinos por WhatsApp
          </motion.a>
          <motion.a
            href="#servicios"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-medium text-white border border-[#141C35]"
            whileHover={{ borderColor: "#3D7EFF55", backgroundColor: "#0A0E1A", scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            Ver servicios
            <ChevronRight size={16} />
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-12 mt-20"
        >
          {[
            { target: 50, suffix: "+", label: "Proyectos entregados" },
            { target: 100, suffix: "%", label: "Clientes satisfechos" },
            { target: 3, suffix: "x", label: "Más tráfico orgánico en promedio" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "#3D7EFF" }}>
                <CountUp target={s.target} suffix={s.suffix} />
              </div>
              <div className="text-sm text-[#8892A4] mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-hidden="true"
      >
        <span className="text-xs text-[#8892A4] tracking-widest uppercase"></span>
        <motion.div
          className="w-px h-12 origin-top"
          style={{ background: "linear-gradient(180deg, #3D7EFF, transparent)" }}
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

/* ─────────────────────────── Tech marquee ─────────────────────────── */

function TechBelt() {
  const { ref, inView } = useScrollInView(0.3);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="py-6 border-y border-[#141C35]"
      style={{ background: "#0A0A18" }}
    >
      <Marquee items={techStack} />
    </motion.div>
  );
}

/* ─────────────────────────── Services ─────────────────────────── */

function Services() {
  const { ref, inView } = useScrollInView();

  return (
    <section id="servicios" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>
              Lo que hacemos
            </span>
            <AnimatedHeading
              text="Servicios digitales completos"
              className="text-3xl md:text-5xl font-bold text-white mt-3"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-[#8892A4] mt-4 max-w-lg mx-auto"
            >
              De la idea al lanzamiento. Todo lo que tu negocio necesita en el mundo digital, en un solo lugar.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 60, clipPath: "inset(0 0 100% 0)" }}
                animate={inView ? { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: EASE_OUT as never }}
              >
                <TiltCard className="group relative p-6 rounded-2xl border border-[#141C35] bg-[#0A0E1A] overflow-hidden cursor-default h-full">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "radial-gradient(circle at 50% 0%, #3D7EFF12, transparent 70%)" }}
                  />
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "#3D7EFF18" }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <s.icon size={22} style={{ color: "#3D7EFF" }} />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                    {s.title}
                  </h3>
                  <p className="text-[#8892A4] text-sm leading-relaxed">{s.desc}</p>
                  <motion.div
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ rotate: -45 }}
                    whileHover={{ rotate: 0 }}
                  >
                    <ArrowUpRight size={16} style={{ color: "#3D7EFF" }} />
                  </motion.div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Why us ─────────────────────────── */

function WhyUs() {
  const { ref, inView } = useScrollInView();

  return (
    <section className="py-28 px-6" style={{ background: "#0A0A18" }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="text-sm font-medium tracking-widest uppercase"
                style={{ color: "#3D7EFF" }}
              >
                Por qué elegirnos
              </motion.span>

              <AnimatedHeading
                text="Trabajamos como si el proyecto fuera nuestro"
                className="text-3xl md:text-5xl font-bold text-white mt-3 leading-tight"
              />

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-[#8892A4] mt-4 leading-relaxed"
              >
                No somos una agencia enorme donde sos un número. Sos un cliente al que conocemos,
                y eso se nota en cada detalle del trabajo.
              </motion.p>

              <motion.a
                href="https://wa.me/5491160148890?text=Hola!%20Quiero%20una%20consulta%20gratuita."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 text-sm font-medium"
                style={{ color: "#3D7EFF" }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
                whileHover={{ gap: "12px" }}
              >
                Consultá sin cargo
                <ArrowRight size={15} />
              </motion.a>
            </div>

            <div className="flex flex-col gap-5">
              {reasons.map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                  className="flex gap-4 p-5 rounded-2xl border border-[#141C35] bg-[#0F0F1E]"
                  whileHover={{ borderColor: "#3D7EFF44", x: 4 }}
                >
                  <motion.div whileHover={{ scale: 1.2, rotate: 10 }}>
                    <CheckCircle2 size={22} className="shrink-0 mt-0.5" style={{ color: "#3D7EFF" }} />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                      {r.title}
                    </h3>
                    <p className="text-[#8892A4] text-sm mt-1 leading-relaxed">{r.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Process ─────────────────────────── */

function Process() {
  const { ref, inView } = useScrollInView();

  return (
    <section id="proceso" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>
              Cómo trabajamos
            </span>
            <AnimatedHeading
              text="De la idea al lanzamiento"
              className="text-3xl md:text-5xl font-bold text-white mt-3"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-[#8892A4] mt-4 max-w-lg mx-auto"
            >
              Proceso claro en cuatro pasos. Sin sorpresas, sin retrasos indefinidos.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 60 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
                className="relative p-6 rounded-2xl border border-[#141C35] bg-[#0F0F1E] group"
                whileHover={{ y: -4, borderColor: "#3D7EFF44" }}
              >
                <motion.span
                  className="text-6xl font-bold block mb-4"
                  style={{ fontFamily: "var(--font-heading)", color: "#3D7EFF" }}
                  initial={{ opacity: 0.1 }}
                  animate={inView ? { opacity: [0.1, 0.3, 0.1] } : {}}
                  transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
                >
                  {step.num}
                </motion.span>
                <h3 className="text-lg font-semibold text-white mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  {step.title}
                </h3>
                <p className="text-[#8892A4] text-sm leading-relaxed">{step.desc}</p>

                {i < steps.length - 1 && (
                  <motion.div
                    className="hidden lg:block absolute top-8 -right-2.5 w-5 h-px z-10"
                    style={{ background: "#3D7EFF" }}
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.12 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Testimonials ─────────────────────────── */

function Testimonials() {
  const { ref, inView } = useScrollInView();

  return (
    <section id="testimonios" className="py-28 px-6 relative overflow-hidden" style={{ background: "#0A0A18" }}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px" style={{ background: "linear-gradient(90deg, transparent, #3D7EFF44, transparent)" }} />
      </div>

      <div className="max-w-6xl mx-auto">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>
              Clientes
            </span>
            <AnimatedHeading
              text="Lo que dicen de nosotros"
              className="text-3xl md:text-5xl font-bold text-white mt-3"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {featuredClients.map((client, i) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-2xl border border-[#141C35] bg-[#0C1020] px-4 py-4 flex items-center gap-3"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #3D7EFF22, #7AB8FF22)", border: "1px solid #3D7EFF33" }}>
                  {client.mark}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-white truncate">{client.name}</div>
                  <div className="text-xs text-[#8892A4]">{client.role}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 60, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.12 }}
                className="p-6 rounded-2xl border border-[#141C35] bg-[#0F0F1E] flex flex-col gap-4"
                whileHover={{ y: -6, borderColor: "#3D7EFF44" }}
              >
                <div className="flex gap-1" aria-label={`${t.stars} estrellas`}>
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <motion.div
                      key={si}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.3 + i * 0.1 + si * 0.05 }}
                    >
                      <Star size={14} fill="#3D7EFF" style={{ color: "#3D7EFF" }} />
                    </motion.div>
                  ))}
                </div>
                <p className="text-[#C0C8D8] text-sm leading-relaxed">"{t.text}"</p>
                <div className="mt-auto pt-4 border-t border-[#141C35]">
                  <div className="font-semibold text-white text-sm" style={{ fontFamily: "var(--font-heading)" }}>
                    {t.name}
                  </div>
                  <div className="text-xs text-[#8892A4] mt-0.5">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Contact ─────────────────────────── */

function Contact() {
  const { ref, inView } = useScrollInView();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="contacto" ref={containerRef} className="py-28 px-6 relative overflow-hidden">
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }} aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[160px]"
          style={{ background: "#3D7EFF", opacity: 0.1 }} />
      </motion.div>

      <div className="max-w-3xl mx-auto text-center relative" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium tracking-widest uppercase"
          style={{ color: "#3D7EFF" }}
        >
          Empezá hoy
        </motion.span>

        <AnimatedHeading
          text="¿Listo para tener una web que trabaja por vos?"
          className="text-4xl md:text-6xl font-bold text-white mt-3 leading-tight"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-[#8892A4] mt-6 text-lg leading-relaxed"
        >
          Primera consulta sin cargo. Contanos tu proyecto y te respondemos en menos de 24 horas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <motion.a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20cotizar%20una%20web."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white"
            style={{ background: "#3D7EFF" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 50px #3D7EFF40" }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={18} />
            Escribinos por WhatsApp
          </motion.a>
          <motion.a
            href="mailto:saturnopixel@gmail.com"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-medium text-white border border-[#141C35]"
            whileHover={{ borderColor: "#3D7EFF55", backgroundColor: "#0A0E1A", scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={18} />
            saturnopixel@gmail.com
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Sticky Portfolio ─────────────────────────── */

const projects = [
  {
    num: "01",
    title: "MiAutoClean",
    subtitle: "Sistema de gestión para lavaderos",
    desc: "Plataforma para lavaderos con control de ingresos, estado de cada vehículo, historial de servicios y seguimiento de entregas. Pensado para operar rápido en mostrador y tener todo en orden.",
    url: "https://miautoclean.web.app/",
    tags: ["React", "Firebase", "Operación diaria", "Lavaderos"],
    accent: "#20C997",
    stat1: { value: "2x", label: "más autos gestionados" },
    stat2: { value: "-50%", label: "menos demoras operativas" },
  },
  {
    num: "02",
    title: "Sistema de Turnos",
    subtitle: "Gestión de agenda en tiempo real",
    desc: "App completa para negocios que trabajan con turnos. Panel de admin, calendario interactivo, notificaciones automáticas y estadísticas de ocupación. Usado por salones, clínicas y estudios profesionales.",
    url: "https://sistematurnostpx.web.app",
    tags: ["React", "Firebase", "Tiempo Real", "Multi-usuario"],
    accent: "#FFB800",
    stat1: { value: "3x", label: "más turnos gestionados" },
    stat2: { value: "0", label: "llamados perdidos" },
  },
  {
    num: "03",
    title: "Mi Stock",
    subtitle: "Control de inventario inteligente",
    desc: "Sistema de gestión de stock con alertas de mínimo, historial de movimientos, múltiples depósitos y reportes visuales. Diseñado para comercios que necesitan control real sin planillas de Excel.",
    url: "https://mistockstpxs.web.app",
    tags: ["Next.js", "Firebase", "Dashboard", "Reportes"],
    accent: "#4A9EFF",
    stat1: { value: "100%", label: "visibilidad del inventario" },
    stat2: { value: "-60%", label: "errores de stock" },
  },
  {
    num: "04",
    title: "Mi Cocina",
    subtitle: "Sistema de pedidos para restaurantes",
    desc: "Gestión de pedidos por mesa con comandas digitales en cocina, control de carta, estado de preparación en tiempo real y cierre de caja integrado. Sin papel, sin confusión.",
    url: "https://cocinastpxs.web.app",
    tags: ["React", "Realtime DB", "Multi-rol", "Cocina"],
    accent: "#FF4A6A",
    stat1: { value: "5min", label: "menos por pedido" },
    stat2: { value: "0", label: "comandas perdidas" },
  },
];

function StickyPortfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setActive(Math.min(projects.length - 1, Math.floor(v * projects.length)));
    });
    return unsub;
  }, [scrollYProgress]);

  const p = projects[active];

  return (
    <section id="portfolio" aria-label="Portfolio de proyectos">
      {/* Divider */}
      <div className="h-px w-full max-w-4xl mx-auto" style={{ background: "linear-gradient(90deg, transparent, #3D7EFF44, transparent)" }} />

      <div className="py-16 px-6 text-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2" style={{ fontFamily: "var(--font-heading)" }}>
            Sistemas que ya corren
          </h2>
          <p className="text-[#7B8BA8] mt-3 max-w-xl mx-auto">Proyectos reales, en producción, usados todos los días.</p>
        </motion.div>
      </div>

      {/* Sticky scroll container */}
      <div ref={containerRef} style={{ height: `${projects.length * 100}vh` }} className="relative">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div className="max-w-6xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left — text content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: 40, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] as never }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-5xl font-bold opacity-20 tabular-nums" style={{ fontFamily: "var(--font-heading)", color: p.accent }}>{p.num}</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                    style={{ background: p.accent + "18", color: p.accent }}>
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: p.accent }} />
                    En producción
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                  {p.title}
                </h3>
                <p className="text-sm font-medium mb-4" style={{ color: p.accent }}>{p.subtitle}</p>
                <p className="text-[#7B8BA8] leading-relaxed mb-6 text-base max-w-md">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {p.tags.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs border border-[#141C35] text-[#7B8BA8]">{t}</span>
                  ))}
                </div>

                <div className="flex items-center gap-8 mb-8">
                  <div>
                    <div className="text-2xl font-bold" style={{ color: p.accent, fontFamily: "var(--font-heading)" }}>{p.stat1.value}</div>
                    <div className="text-xs text-[#7B8BA8] mt-0.5">{p.stat1.label}</div>
                  </div>
                  <div className="w-px h-8 bg-[#141C35]" />
                  <div>
                    <div className="text-2xl font-bold" style={{ color: p.accent, fontFamily: "var(--font-heading)" }}>{p.stat2.value}</div>
                    <div className="text-xs text-[#7B8BA8] mt-0.5">{p.stat2.label}</div>
                  </div>
                </div>

                <motion.a
                  href={p.url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
                  style={{ background: p.accent }}
                  whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${p.accent}50` }}
                  whileTap={{ scale: 0.97 }}
                >
                  Ver sistema en vivo <ArrowUpRight size={14} />
                </motion.a>
              </motion.div>
            </AnimatePresence>

            {/* Right — mock screen */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active + "-screen"}
                initial={{ opacity: 0, y: 48, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] as never }}
                className="hidden lg:block rounded-2xl overflow-hidden border"
                style={{ borderColor: p.accent + "33", background: "#0A0E1A", boxShadow: `0 0 60px ${p.accent}18` }}
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-[#141C35]">
                  <div className="flex gap-1.5">
                    {["#FF5F57", "#FFBD2E", "#28CA41"].map((c) => (
                      <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
                    ))}
                  </div>
                  <div className="flex-1 mx-4 px-3 py-1 rounded-md text-xs text-[#7B8BA8]" style={{ background: "#141C35" }}>
                    {p.url.replace("https://", "")}
                  </div>
                </div>

                {/* Mock UI content */}
                <div className="p-6 space-y-3">
                  <div className="h-8 rounded-lg flex items-center px-3 gap-2" style={{ background: p.accent + "18" }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: p.accent }} />
                    <div className="h-2 w-24 rounded" style={{ background: p.accent + "40" }} />
                  </div>
                  {[100, 85, 70, 90, 60].map((w, i) => (
                    <motion.div key={i} className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.3 }}>
                      <div className="w-8 h-8 rounded-lg shrink-0" style={{ background: p.accent + "22" }} />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-2 rounded" style={{ width: `${w}%`, background: "#141C35" }} />
                        <div className="h-1.5 rounded" style={{ width: `${w * 0.6}%`, background: "#0E1525" }} />
                      </div>
                      <div className="px-2 py-0.5 rounded text-xs font-medium" style={{ background: p.accent + "22", color: p.accent }}>
                        {i % 2 === 0 ? "activo" : "ok"}
                      </div>
                    </motion.div>
                  ))}
                  <div className="mt-4 flex items-end gap-1.5 h-16 pt-2">
                    {[40, 65, 50, 80, 55, 90, 70].map((h, i) => (
                      <motion.div key={i} className="flex-1 rounded-t"
                        style={{ height: `${h}%`, background: p.accent, opacity: 0.2 + i * 0.1 }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: i * 0.05, duration: 0.35, ease: [0.23, 1, 0.32, 1] as never }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress dots */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2.5">
            {projects.map((proj, i) => (
              <div key={i} className="rounded-full transition-all duration-400"
                style={{
                  width: 6,
                  height: i === active ? 28 : 6,
                  background: i === active ? projects[i].accent : "#141C35",
                }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Pricing ─────────────────────────── */

const plans = [
  {
    name: "Sitio Web",
    price: 75,
    originalPrice: 250,
    currency: "USD",
    desc: "Ideal para profesionales, emprendedores y negocios que necesitan una presencia web sólida y rápida.",
    features: [
      "Diseño 100% original a medida",
      "Hasta 5 secciones (inicio, servicios, sobre mí, contacto…)",
      "Adaptado a celular, tablet y PC",
      "Formulario de contacto funcional",
      "SEO técnico incluido desde el día uno",
      "Google Analytics configurado",
      "Entrega en 7 días hábiles",
    ],
    cta: "Quiero mi sitio",
    highlighted: false,
  },
  {
    name: "Tienda Online",
    price: 315,
    originalPrice: 550,
    currency: "USD",
    desc: "Para negocios que quieren vender por internet sin depender de terceros ni pagar comisiones extras.",
    features: [
      "Diseño 100% original a medida",
      "Catálogo de productos ilimitado",
      "Carrito de compras completo",
      "Enlace de pago (sin integración de pasarela)",
      "Panel de administración propio",
      "SEO avanzado + blog incluido",
      "Soporte técnico 3 meses",
    ],
    cta: "Quiero mi tienda",
    highlighted: true,
  },
  {
    name: "Sistema / App",
    price: 0,
    originalPrice: 0,
    currency: "",
    desc: "Para empresas que necesitan automatizar procesos, gestionar datos o desarrollar una aplicación a medida.",
    features: [
      "Relevamiento y análisis de requerimientos",
      "Diseño de arquitectura personalizada",
      "Base de datos + backend incluidos",
      "Integraciones con sistemas externos",
      "Acceso multi-usuario y roles",
      "Soporte y mantenimiento mensual",
    ],
    cta: "Consultar precio",
    highlighted: false,
  },
];

function PricingCard({ plan, index }: { plan: typeof plans[0]; index: number }) {
  const hasDiscount = plan.originalPrice > 0 && plan.originalPrice !== plan.price;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: plan.highlighted ? 1.03 : 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: EASE_OUT as never }}
      whileHover={{ y: -6, transition: { duration: 0.22, ease: EASE_OUT as never } }}
      className="relative flex flex-col rounded-2xl p-8 h-full"
      style={{
        background: plan.highlighted ? "#0C1424" : "#0A0E1A",
        border: plan.highlighted ? "1px solid #3D7EFF55" : "1px solid #141C35",
        boxShadow: plan.highlighted ? "0 8px 80px #3D7EFF20, inset 0 0 0 1px #3D7EFF33" : "none",
        zIndex: plan.highlighted ? 2 : 1,
      }}
    >
      {/* Badges */}
      <div className="min-h-7 mb-4 flex items-center gap-2 flex-wrap">
        {plan.highlighted && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.3, ease: EASE_OUT as never }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white"
            style={{ background: "#3D7EFF" }}
          >
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-white"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            Más elegido
          </motion.span>
        )}
        {hasDiscount && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.3, ease: EASE_OUT as never }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
            style={{ background: "#FF4A6A22", color: "#FF4A6A", border: "1px solid #FF4A6A44" }}
          >
            🔥 Oferta
          </motion.span>
        )}
      </div>

      {/* Name */}
      <p className="text-xs font-semibold tracking-widest uppercase mb-3"
        style={{ color: plan.highlighted ? "#3D7EFF" : "#7B8BA8" }}>
        {plan.name}
      </p>

      {/* Price */}
      <div className="flex flex-col gap-1 mb-3">
        {plan.price > 0 ? (
          <>
            {hasDiscount && (
              <span className="text-lg font-medium line-through text-[#7B8BA8] leading-none">
                ${plan.originalPrice} USD
              </span>
            )}
            <div className="flex items-baseline gap-1.5">
              <span
                className="text-5xl font-bold leading-none"
                style={{ fontFamily: "var(--font-heading)", color: hasDiscount ? "#FF4A6A" : "white" }}
              >
                ${plan.price}
              </span>
              <span className="text-sm text-[#7B8BA8] mb-1">USD</span>
            </div>
          </>
        ) : (
          <span className="text-4xl font-bold text-white leading-none"
            style={{ fontFamily: "var(--font-heading)" }}>
            A medida
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-[#7B8BA8] leading-relaxed mb-6 border-b border-[#141C35] pb-6">
        {plan.desc}
      </p>

      {/* Features */}
      <ul className="flex-1 space-y-3 mb-8">
        {plan.features.map((f, i) => (
          <motion.li key={f}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 + 0.3 + i * 0.04, duration: 0.3 }}
            className="flex items-start gap-2.5 text-sm">
            <CheckCircle2 size={15} className="shrink-0 mt-0.5"
              style={{ color: plan.highlighted ? "#3D7EFF" : "#3D7EFF66" }} />
            <span className="text-[#7B8BA8]">{f}</span>
          </motion.li>
        ))}
      </ul>

      {/* CTA */}
      <motion.a
        href={`https://wa.me/5491160148890?text=Hola!%20Me%20interesa%20${encodeURIComponent(plan.name)}.`}
        target="_blank" rel="noopener noreferrer"
        className="block text-center py-3.5 rounded-xl text-sm font-semibold"
        style={plan.highlighted
          ? { background: "#3D7EFF", color: "#fff" }
          : { border: "1px solid #1E2A45", color: "#7B8BA8" }}
        whileHover={plan.highlighted
          ? { scale: 1.03, boxShadow: "0 0 35px #3D7EFF55" }
          : { borderColor: "#3D7EFF55", color: "#fff", scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        {plan.cta}
      </motion.a>
    </motion.div>
  );
}

function Pricing() {
  return (
    <section id="precios" className="py-28 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] max-w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, #3D7EFF44, transparent)" }} />

      <div className="max-w-5xl mx-auto">
        <motion.div className="text-center mb-16" variants={fadeUp} initial="hidden"
          whileInView="visible" viewport={{ once: true }}>
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>Precios</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3" style={{ fontFamily: "var(--font-heading)" }}>
            ¿Cuánto cuesta<br />tu próxima web?
          </h2>
          <p className="text-[#7B8BA8] mt-4 max-w-lg mx-auto">
            Precios claros, sin vueltas. Sabés lo que incluye cada proyecto antes de arrancar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        <motion.p className="text-center text-xs text-[#7B8BA8] mt-10" variants={fadeUp}
          initial="hidden" whileInView="visible" viewport={{ once: true }}>
          Precios en USD · Transferencias en ARS al cambio del día · Pago en cuotas disponible
        </motion.p>
      </div>
    </section>
  );
}

/* ─────────────────────────── AI Agents ─────────────────────────── */

const agentFeatures = [
  {
    icon: Bot,
    title: "Chatbot para tu web",
    desc: "Un agente que responde preguntas de tus clientes las 24 horas. Entrenado con la info de tu negocio: productos, precios, horarios, y más.",
  },
  {
    icon: Zap,
    title: "Automatización de consultas",
    desc: "El agente resuelve las preguntas frecuentes solo. Menos tiempo respondiendo mensajes, más tiempo para lo que importa.",
  },
  {
    icon: Clock,
    title: "Disponible siempre",
    desc: "A las 3 de la mañana, un sábado, en feriado. Tu negocio atiende aunque no estés. Nunca más una consulta sin respuesta.",
  },
  {
    icon: Users,
    title: "Deriva a WhatsApp o mail",
    desc: "Cuando la consulta es compleja, el agente la pasa a vos. Con el contexto de la conversación ya armado.",
  },
];

function AIAgents() {
  const { ref, inView } = useScrollInView();

  return (
    <section id="agentes-ia" className="py-28 px-6 relative overflow-hidden" style={{ background: "#070A14" }}>
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[160px]"
          style={{ background: "#7C3AED", opacity: 0.12 }} />
      </div>

      <div className="max-w-6xl mx-auto">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{ background: "#7C3AED22", color: "#A78BFA", border: "1px solid #7C3AED44" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4 }}
            >
              <motion.span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#A78BFA" }}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              Nuevo servicio
            </motion.span>

            <AnimatedHeading
              text="Agentes de IA para tu negocio"
              className="text-3xl md:text-5xl font-bold text-white mt-3"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-[#8892A4] mt-4 max-w-xl mx-auto text-lg"
            >
              Un chatbot entrenado con la información de tu negocio. Responde, filtra y convierte
              clientes mientras vos dormís.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left — features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {agentFeatures.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: EASE_OUT as never }}
                  className="group p-5 rounded-2xl border border-[#141C35] bg-[#0A0E1A] relative overflow-hidden"
                  whileHover={{ borderColor: "#7C3AED44", y: -3 }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "radial-gradient(circle at 50% 0%, #7C3AED10, transparent 70%)" }}
                  />
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: "#7C3AED22" }}
                  >
                    <f.icon size={20} style={{ color: "#A78BFA" }} />
                  </div>
                  <h3 className="font-semibold text-white text-sm mb-1.5" style={{ fontFamily: "var(--font-heading)" }}>
                    {f.title}
                  </h3>
                  <p className="text-[#8892A4] text-xs leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Right — chat demo */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT as never }}
              className="rounded-2xl border border-[#7C3AED44] overflow-hidden"
              style={{ background: "#0A0E1A", boxShadow: "0 0 60px #7C3AED18" }}
            >
              {/* Chat header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-[#141C35]" style={{ background: "#0F0F1E" }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#7C3AED33" }}>
                  <Bot size={16} style={{ color: "#A78BFA" }} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Asistente IA</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span className="text-xs text-[#8892A4]">En línea</span>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="p-5 space-y-3 min-h-[280px]">
                {[
                  { from: "user", text: "Hola! ¿Cuánto sale un sitio web?" },
                  { from: "bot",  text: "¡Hola! Tenemos un plan de sitio web desde $75 USD con diseño original, SEO y entrega rápida. ¿Querés que te cuente más?" },
                  { from: "user", text: "Sí, me interesa. ¿Tienen tiendas online?" },
                  { from: "bot",  text: "Sí, desde $315 USD. Incluye catálogo, carrito y panel propio. ¿Te paso con el equipo para una consulta sin cargo?" },
                ].map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.15, duration: 0.35 }}
                    className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <span
                      className="inline-block px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[80%]"
                      style={msg.from === "user"
                        ? { background: "#3D7EFF", color: "#fff", borderRadius: "18px 18px 4px 18px" }
                        : { background: "#141C35", color: "#C0C8D8", borderRadius: "18px 18px 18px 4px" }}
                    >
                      {msg.text}
                    </span>
                  </motion.div>
                ))}

                {/* Typing indicator */}
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.2 }}
                >
                  <span className="inline-flex items-center gap-1 px-4 py-3 rounded-2xl" style={{ background: "#141C35", borderRadius: "18px 18px 18px 4px" }}>
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: "#A78BFA" }}
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                        transition={{ duration: 1, delay: d * 0.2, repeat: Infinity }}
                      />
                    ))}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center mt-12"
          >
            <motion.a
              href="https://wa.me/5491160148890?text=Hola!%20Me%20interesa%20el%20chatbot%20con%20IA."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #7C3AED, #5B21B6)" }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px #7C3AED50" }}
              whileTap={{ scale: 0.97 }}
            >
              <Bot size={18} />
              Quiero mi agente IA
            </motion.a>
            <p className="text-xs text-[#8892A4] mt-3">Consultá precio según el alcance del proyecto</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── FAQ ─────────────────────────── */

const faqs = [
  {
    q: "¿Cuánto tiempo tarda una web?",
    a: "Una landing page tarda entre 5 y 10 días. Un e-commerce completo entre 2 y 4 semanas. Un sistema a medida varía según la complejidad, lo hablamos en la consulta inicial.",
  },
  {
    q: "¿Qué necesito para empezar?",
    a: "Solo una reunión. Hablamos de tu negocio, tus objetivos y tu cliente ideal. Con eso armamos una propuesta en 24 horas sin costo.",
  },
  {
    q: "¿Puedo pagar en pesos argentinos?",
    a: "Sí. Los precios están en USD como referencia, pero aceptamos transferencias en ARS al cambio del día. También hay opciones de pago en cuotas.",
  },
  {
    q: "¿El diseño es original o usan plantillas?",
    a: "Todo lo que hacemos es diseño 100% original y código limpio. No usamos WordPress ni constructores visuales. Cada proyecto se diseña desde cero.",
  },
  {
    q: "¿Qué pasa después de entregar el proyecto?",
    a: "Incluimos soporte post-entrega según el plan. Además tenemos planes de mantenimiento mensual para que tu sitio esté siempre actualizado y seguro.",
  },
  {
    q: "¿Trabajan con clientes de todo el país?",
    a: "Sí, somos 100% remotos. Trabajamos con clientes de toda Argentina y también del exterior. Todo el proceso es por videollamada y chat, sin necesidad de reuniones presenciales.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 px-6" style={{ background: "#070A14" }}>
      <div className="max-w-2xl mx-auto">
        <motion.div className="text-center mb-14" variants={fadeUp} initial="hidden"
          whileInView="visible" viewport={{ once: true }}>
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3" style={{ fontFamily: "var(--font-heading)" }}>
            Lo que todo el mundo pregunta
          </h2>
        </motion.div>

        <motion.div className="space-y-2" variants={stagger} initial="hidden"
          whileInView="visible" viewport={{ once: true }}>
          {faqs.map((faq, i) => (
            <motion.div key={i} variants={fadeUp}
              className="rounded-2xl border overflow-hidden"
              style={{ borderColor: open === i ? "#3D7EFF44" : "#141C35", background: "#0A0E1A" }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                aria-expanded={open === i}>
                <span className="font-medium text-white text-sm leading-snug">{faq.q}</span>
                <motion.div className="shrink-0"
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT as never }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: open === i ? "#3D7EFF" : "#141C35" }}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1, transition: { duration: 0.3, ease: EASE_OUT as never } }}
                    exit={{ height: 0, opacity: 0, transition: { duration: 0.18, ease: "easeIn" } }}>
                    <p className="px-6 pb-5 text-sm text-[#7B8BA8] leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Floating WhatsApp ─────────────────────────── */

function InstagramSection() {
  return (
    <section id="instagram" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-[#141C35] bg-[#0A0E1A] p-8 md:p-12"
          style={{ boxShadow: "0 0 80px rgba(61,126,255,0.08)" }}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>
                Instagram
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white" style={{ fontFamily: "var(--font-heading)" }}>
                Seguinos y mirá trabajos reales
              </h2>
              <p className="text-[#8892A4] mt-4 leading-relaxed">
                En Instagram compartimos avances, proyectos publicados, ideas para negocios y novedades de SaturnoPixel.
              </p>
              <motion.a
                href="https://www.instagram.com/martindivv/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white mt-6"
                style={{ background: "linear-gradient(135deg, #833AB4, #E1306C, #F77737)" }}
                whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(225,48,108,0.35)" }}
                whileTap={{ scale: 0.97 }}
              >
                <Camera size={18} />
                Ver Instagram
              </motion.a>
            </div>

            <div className="grid gap-3">
              {[
                "Casos reales y lanzamientos",
                "Ideas para vender más online",
                "Contacto directo por mensaje",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-[#141C35] bg-[#070A14] px-4 py-4 text-[#C0C8D8]"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#E1306C22" }}>
                    <Camera size={16} style={{ color: "#E1306C" }} />
                  </div>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="https://wa.me/5491160148890?text=Hola!%20Vi%20tu%20página%20y%20quiero%20saber%20más."
          target="_blank" rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
          style={{ background: "#25D366" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          aria-label="Contactar por WhatsApp"
        >
          <motion.div className="absolute w-14 h-14 rounded-full bg-green-400 opacity-30"
            animate={{ scale: [1, 1.7], opacity: [0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }} />
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white relative z-10" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.112 1.523 5.844L.057 23.428a.5.5 0 0 0 .609.61l5.717-1.453A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.87 9.87 0 0 1-5.031-1.378l-.36-.214-3.733.949.968-3.63-.235-.373A9.844 9.844 0 0 1 2.118 12C2.118 6.53 6.53 2.118 12 2.118S21.882 6.53 21.882 12 17.47 21.882 12 21.882z"/>
          </svg>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────── Footer ─────────────────────────── */

function Footer() {
  return (
    <footer className="border-t border-[#141C35] py-10 px-6" style={{ background: "#06080F" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.div whileHover={{ scale: 1.03 }}>
            <SaturnoLogo size={34} showText={true} textSize="text-lg" />
          </motion.div>

          <nav aria-label="Links del footer">
            <ul className="flex flex-wrap justify-center gap-6" role="list">
              {[
                { href: "#servicios", label: "servicios" },
                { href: "#portfolio", label: "portfolio" },
                { href: "#precios", label: "precios" },
                { href: "#faq", label: "faq" },
                { href: "/diseno-web-argentina.html", label: "diseño web" },
                { href: "/tiendas-online-argentina.html", label: "tiendas online" },
                { href: "/seo-posicionamiento-argentina.html", label: "seo" },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-[#8892A4] hover:text-white transition-colors capitalize">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {[
              { href: "https://wa.me/5491160148890", label: "WhatsApp", icon: MessageCircle },
              { href: "https://www.instagram.com/martindivv/", label: "Instagram", icon: Camera },
              { href: "mailto:saturnopixel@gmail.com", label: "Email", icon: Mail },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.label !== "Email" ? "_blank" : undefined}
                rel={s.label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="w-9 h-9 rounded-full flex items-center justify-center border border-[#141C35] text-[#8892A4]"
                whileHover={{ scale: 1.15, borderColor: "#3D7EFF", color: "#3D7EFF" }}
                whileTap={{ scale: 0.95 }}
              >
                <s.icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="border-t border-[#141C35] mt-8 pt-6 text-center">
          <p className="text-xs text-[#8892A4]" suppressHydrationWarning>
            © {new Date().getFullYear()} SaturnoPixel. Todos los derechos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}

/* ─────────────────────────── Main ─────────────────────────── */

export default function SaturnoPage() {
  return (
    <>
      <ScrollProgress />
      <FloatingWhatsApp />
      <main>
        <Navbar />
        <Hero />
        <TechBelt />
        <Services />
        <StickyPortfolio />
        <WhyUs />
        <Pricing />
        <AIAgents />
        <Process />
        <Testimonials />
        <InstagramSection />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

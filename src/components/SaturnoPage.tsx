"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useInView,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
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
  Zap,
  Palette,
  ShoppingBag,
  Cpu,
  TrendingUp,
  Layers,
  ShieldCheck,
  Sparkles,
  Flame,
  Camera,
  Bot,
  Clock,
  Users,
  Check,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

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

function Particles() {
  // Generate stable pseudo-random values to keep SSR and hydration output identical.
  const stable = (seed: number) => {
    const value = Math.sin(seed * 12.9898) * 43758.5453;
    return value - Math.floor(value);
  };

  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: stable(i + 1) * 100,
    y: stable(i + 101) * 100,
    size: stable(i + 201) * 3 + 1,
    delay: stable(i + 301) * 4,
    duration: stable(i + 401) * 6 + 8,
  }));

  const toPercent = (value: number) => `${value.toFixed(5)}%`;
  const toPx = (value: number) => `${value.toFixed(5)}px`;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: toPercent(p.x),
            top: toPercent(p.y),
            width: toPx(p.size),
            height: toPx(p.size),
            backgroundColor: p.id % 3 === 0 ? "#3D7EFF" : "#7AB8FF",
            opacity: "0.25",
          }}
          animate={{ y: [0, -40, 0], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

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
              <span key={item} className="text-sm font-medium px-5 py-2 rounded-full border border-[#141C35] text-[#8892A4] whitespace-nowrap">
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

/* Magnetic CTA button — cursor attracts the button with elastic GSAP spring */
function MagneticButton({
  children, href, target, rel, className, style, whileHover, whileTap, "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  style?: React.CSSProperties;
  whileHover?: object;
  whileTap?: object;
  "aria-label"?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const xTo = useRef<any>(undefined);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const yTo = useRef<any>(undefined);

  useEffect(() => {
    if (!wrapRef.current) return;
    xTo.current = gsap.quickTo(wrapRef.current, "x", { duration: 0.55, ease: "elastic.out(1, 0.4)" });
    yTo.current = gsap.quickTo(wrapRef.current, "y", { duration: 0.55, ease: "elastic.out(1, 0.4)" });
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    if (xTo.current) xTo.current((e.clientX - rect.left - rect.width / 2) * 0.38);
    if (yTo.current) yTo.current((e.clientY - rect.top - rect.height / 2) * 0.38);
  };

  const onLeave = () => {
    if (xTo.current) xTo.current(0);
    if (yTo.current) yTo.current(0);
  };

  return (
    <div ref={wrapRef} className="inline-flex" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={className}
        style={style}
        whileHover={whileHover as never}
        whileTap={whileTap as never}
        aria-label={ariaLabel}
      >
        {children}
      </motion.a>
    </div>
  );
}

function SaturnoLogo({ size = 28, showText = true, textSize = "text-lg" }: { size?: number; showText?: boolean; textSize?: string }) {
  return (
    <motion.div className="flex items-center gap-2.5" whileHover="hover" initial="rest">
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ringGrad" x1="1" y1="14" x2="27" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#3D7EFF" stopOpacity="0"   />
            <stop offset="35%"  stopColor="#7AB8FF" stopOpacity="1"   />
            <stop offset="65%"  stopColor="#3D7EFF" stopOpacity="1"   />
            <stop offset="100%" stopColor="#3D7EFF" stopOpacity="0"   />
          </linearGradient>
          <radialGradient id="coreGrad" cx="50%" cy="35%" r="60%">
            <stop offset="0%"   stopColor="#7AB8FF" />
            <stop offset="100%" stopColor="#3D7EFF" />
          </radialGradient>
        </defs>
        {/* Glow halo on hover */}
        <motion.circle cx="14" cy="14" r="13" fill="#3D7EFF"
          variants={{ rest: { opacity: 0 }, hover: { opacity: 0.1 } }}
          transition={{ duration: 0.3 }}
        />
        {/* Planet */}
        <circle cx="14" cy="14" r="5" fill="url(#coreGrad)" />
        <circle cx="14" cy="14" r="2.2" fill="white" fillOpacity="0.2" />
        {/* Static base ring */}
        <ellipse cx="14" cy="14" rx="12" ry="3.8" stroke="#3D7EFF" strokeWidth="1" fill="none" strokeOpacity="0.4" />
        {/* Gradient ring */}
        <ellipse cx="14" cy="14" rx="12" ry="3.8" stroke="url(#ringGrad)" strokeWidth="1.2" fill="none" />
        {/* Shimmer dash racing around the ring */}
        <motion.ellipse
          cx="14" cy="14" rx="12" ry="3.8"
          stroke="#A8D8FF" strokeWidth="1.4" fill="none"
          strokeDasharray="7 50"
          animate={{ strokeDashoffset: [0, -57] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      {showText && (
        <span className={`font-bold tracking-tight ${textSize}`} style={{ fontFamily: "var(--font-heading)", letterSpacing: "-0.02em" }}>
          <span style={{ color: "#ffffff" }}>Saturno</span>
          <span style={{ color: "#3D7EFF", fontWeight: 900 }}>Pixel</span>
        </span>
      )}
    </motion.div>
  );
}

/* ─────────────────────────── data ─────────────────────────── */

const services = [
  { icon: Globe,        title: "Diseño Web",           desc: "Páginas que comunican bien y convierten visitas en clientes. Rápidas, modernas y pensadas para tu negocio." },
  { icon: ShoppingCart, title: "Tiendas Online",        desc: "E-commerce completo: catálogo, pagos, envíos y panel de administración. Vendés las 24 horas." },
  { icon: Code2,        title: "Sistemas a Medida",     desc: "Software que se adapta a cómo trabajás, no al revés. Automatizá procesos y ahorrá tiempo real." },
  { icon: Search,       title: "SEO y Posicionamiento", desc: "Aparecer primero en Google no es casualidad. Optimizamos cada página para que te encuentren antes que a la competencia." },
  { icon: Smartphone,   title: "Apps Web",              desc: "Aplicaciones que funcionan en cualquier dispositivo. Sin instalar nada, siempre disponibles." },
  { icon: Wrench,       title: "Mantenimiento",         desc: "Tu web en manos de alguien que la conoce. Actualizaciones, backups y soporte cuando lo necesitás." },
];

const pillars = [
  {
    icon: Zap,
    title: "Ideas",
    desc: "Transformamos tus objetivos en soluciones digitales concretas. Escuchamos, analizamos y proponemos la mejor estrategia para tu negocio.",
  },
  {
    icon: Star,
    title: "Diseño Creativo",
    desc: "Interfaces modernas, intuitivas y con personalidad. Cada pixel tiene un propósito y cada diseño refleja la identidad de tu marca.",
  },
  {
    icon: CheckCircle2,
    title: "Metas Cumplidas",
    desc: "No entregamos proyectos y desaparecemos. Medimos resultados, ajustamos y te acompañamos en cada etapa del crecimiento.",
  },
];

const stats = [
  { target: 50,  suffix: "+",  label: "Proyectos entregados" },
  { target: 100, suffix: "%",  label: "Clientes satisfechos" },
  { target: 3,   suffix: "x",  label: "Más tráfico orgánico" },
  { target: 24,  suffix: "/7", label: "Soporte disponible"   },
];

const testimonials = [
  { name: "Yadia Baigorria",     role: "BellezaYai",               text: "Con el sistema de turnos ordenamos toda la agenda. Reducimos ausencias, automatizamos recordatorios y ahora atendemos con mucha más claridad.", stars: 5 },
  { name: "Enzo Vega",           role: "Lavadero Vega",            text: "La app de lavadero nos simplificó el día a día: entradas, estados de vehículos y entregas en un solo panel. Ganamos tiempo y evitamos errores.", stars: 5 },
  { name: "Nicolás Golia",       role: "Si Producciones",          text: "Buscábamos una web más seria para mostrar servicios y recibir consultas. El resultado quedó claro, moderno y profesional.", stars: 5 },
  { name: "Matilde Calveri",     role: "El Telón",                 text: "Necesitábamos presencia online para mostrar el salón y captar más reservas. La propuesta quedó visual, simple y efectiva.", stars: 5 },
  { name: "Martín Rodríguez",    role: "DS Distribuidora",         text: "Nos ayudó a ordenar mejor la presencia digital y transmitir más confianza desde el primer vistazo.", stars: 5 },
];

const clients = [
  { name: "BellezaYai",       role: "Estética",                mark: "BY" },
  { name: "LavaderoVega",     role: "Lavadero",                mark: "LV" },
  { name: "SiProducciones",   role: "Productora audiovisual",  mark: "SI" },
  { name: "El Telón",         role: "Salón de eventos",        mark: "ET" },
  { name: "DS Distribuidora", role: "Distribuidora mayorista", mark: "DS" },
  { name: "MiAutoClean",      role: "Gestión lavadero",        mark: "MA" },
  { name: "Sist. de Turnos",  role: "Gestión de agenda",       mark: "ST" },
  { name: "Mi Stock",         role: "Control de inventario",   mark: "MS" },
  { name: "Mi Cocina",        role: "Pedidos restaurante",     mark: "MC" },
];

const products = [
  {
    num: "01",
    title: "MiAutoClean",
    subtitle: "Sistema de gestión para lavaderos",
    desc: "Plataforma para lavaderos con control de ingresos, estado de cada vehículo, historial de servicios y seguimiento de entregas. Pensado para operar rápido en mostrador.",
    url: "https://miautoclean.web.app/",
    tags: ["React", "Firebase", "Operación diaria", "Lavaderos"],
    accent: "#20C997",
  },
  {
    num: "02",
    title: "Sistema de Turnos",
    subtitle: "Gestión de agenda en tiempo real",
    desc: "App completa para negocios que trabajan con turnos. Panel de admin, calendario interactivo, notificaciones automáticas y estadísticas de ocupación.",
    url: "https://sistematurnostpx.web.app",
    tags: ["React", "Firebase", "Tiempo Real", "Multi-usuario"],
    accent: "#FFB800",
  },
  {
    num: "03",
    title: "Mi Stock",
    subtitle: "Control de inventario inteligente",
    desc: "Sistema de gestión de stock con alertas de mínimo, historial de movimientos, múltiples depósitos y reportes visuales. Sin planillas de Excel.",
    url: "https://mistockstpxs.web.app",
    tags: ["Next.js", "Firebase", "Dashboard", "Reportes"],
    accent: "#4A9EFF",
  },
  {
    num: "04",
    title: "Mi Cocina",
    subtitle: "Sistema de pedidos para restaurantes",
    desc: "Gestión de pedidos por mesa con comandas digitales en cocina, control de carta y cierre de caja integrado. Sin papel, sin confusión.",
    url: "https://cocinastpxs.web.app",
    tags: ["React", "Firebase", "Comandas", "Restaurantes"],
    accent: "#FF4A6A",
  },
];

const stickyProjects = [
  {
    num: "01",
    title: "MiAutoClean",
    subtitle: "Sistema para lavaderos",
    desc: "Plataforma para lavaderos con control de ingresos, estado de cada vehiculo, historial de servicios y seguimiento de entregas.",
    url: "https://miautoclean.web.app",
    tags: ["React", "Firebase", "Operacion diaria", "Lavaderos"],
    accent: "#20C997",
    stat1: { value: "2x", label: "mas autos gestionados" },
    stat2: { value: "-50%", label: "menos demoras" },
  },
  {
    num: "02",
    title: "Sistema de Turnos",
    subtitle: "Gestion de agenda en tiempo real",
    desc: "App para negocios que trabajan con turnos: panel admin, calendario interactivo y notificaciones automaticas.",
    url: "https://sistematurnostpx.web.app",
    tags: ["React", "Firebase", "Tiempo Real", "Multi-usuario"],
    accent: "#FFB800",
    stat1: { value: "3x", label: "mas turnos gestionados" },
    stat2: { value: "0", label: "llamados perdidos" },
  },
  {
    num: "03",
    title: "Mi Stock",
    subtitle: "Control de inventario",
    desc: "Sistema de stock con alertas de minimo, historial de movimientos y reportes visuales para control total.",
    url: "https://mistockstpxs.web.app",
    tags: ["Next.js", "Firebase", "Dashboard", "Reportes"],
    accent: "#4A9EFF",
    stat1: { value: "100%", label: "visibilidad inventario" },
    stat2: { value: "-60%", label: "errores de stock" },
  },
  {
    num: "04",
    title: "Mi Cocina",
    subtitle: "Sistema para restaurantes",
    desc: "Gestion de pedidos por mesa con comandas digitales en cocina, control de carta y cierre de caja integrado.",
    url: "https://cocinastpxs.web.app",
    tags: ["React", "Firebase", "Comandas", "Restaurantes"],
    accent: "#FF4A6A",
    stat1: { value: "5min", label: "menos por pedido" },
    stat2: { value: "0", label: "comandas perdidas" },
  },
];

const techStack = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js",
  "PostgreSQL", "Stripe", "Vercel", "WordPress", "WooCommerce",
  "MongoDB", "Firebase", "REST APIs", "SEO Técnico",
];

const referenceHeroSlides = [
  {
    title: "Webs que convierten",
    subtitle: "Disenamos experiencias claras para atraer consultas y cerrar mas ventas.",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1920&q=80",
  },
  {
    title: "Sistemas a medida",
    subtitle: "Digitalizamos procesos para que tu negocio trabaje mas rapido y con menos errores.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1920&q=80",
  },
  {
    title: "SEO con estrategia",
    subtitle: "Posicionamos tu marca en Google con contenido, tecnica y foco en resultados reales.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=80",
  },
];

const referenceLogos = [
  "BellezaYai", "ElTelon", "SiProducciones", "SiPresupuesto", "LavaderoVega", "MiAutoClean", "NovaFrame", "BrilloHub",
];

const referenceTestimonialsData = [
  {
    quote:
      "Con el sistema de turnos ordenamos toda la agenda. Reducimos ausencias, automatizamos recordatorios y ahora atendemos con mucha más claridad.",
    name: "Yadia Baigorria",
    role: "Propietaria, BellezaYai",
  },
  {
    quote:
      "La app de lavadero nos simplificó el día a día: entradas, estados de vehículos y entregas en un solo panel. Ganamos tiempo y evitamos errores.",
    name: "Enzo Vega",
    role: "Propietario, Lavadero Vega",
  },
  {
    quote:
      "Buscábamos una web más seria para mostrar servicios y recibir consultas. El resultado quedó claro, moderno y profesional.",
    name: "Nicolás Golia",
    role: "Propietario, Si Producciones",
  },
  {
    quote:
      "Necesitábamos presencia online para mostrar el salón y captar más reservas. La propuesta quedó visual, simple y efectiva.",
    name: "Matilde Calveri",
    role: "Propietaria, El Telón",
  },
];

const referenceProcessSteps = [
  {
    id: "01",
    title: "Discovery Estrategico",
    desc: "Auditamos tu marca, definimos objetivos y detectamos oportunidades concretas de crecimiento.",
  },
  {
    id: "02",
    title: "Direccion Creativa",
    desc: "Definimos concepto visual, narrativa y arquitectura para que todo comunique con claridad.",
  },
  {
    id: "03",
    title: "Desarrollo y Motion",
    desc: "Construimos la experiencia con foco en performance, animaciones y conversion.",
  },
  {
    id: "04",
    title: "Lanzamiento y Escalado",
    desc: "Publicamos, medimos comportamiento real y optimizamos para sostener resultados.",
  },
];

const referenceFaqItems = [
  {
    q: "Cuanto tarda un proyecto completo?",
    a: "Depende del alcance, pero un sitio de alto impacto suele estar entre 3 y 6 semanas con roadmap claro.",
  },
  {
    q: "Incluye SEO y performance?",
    a: "Si, trabajamos optimizacion tecnica, estructura semantica y performance para mejorar visibilidad y conversion.",
  },
  {
    q: "Puedo pedir cambios despues de entregar?",
    a: "Obvio. Incluimos una etapa de ajustes y soporte para refinar detalles post-lanzamiento.",
  },
  {
    q: "Trabajan branding y contenido?",
    a: "Si, podemos tomar todo el sistema: identidad, copy, diseño y desarrollo en una misma linea creativa.",
  },
];

const horizontalCards: { num: string; title: string; desc: string; accent: string; icon: LucideIcon }[] = [
  { num: "01", title: "Diseño Web",           desc: "Sites que convierten visitas en clientes.", accent: "#3D7EFF", icon: Palette     },
  { num: "02", title: "Tiendas Online",        desc: "E-commerce listo para vender las 24hs.",   accent: "#7AB8FF", icon: ShoppingBag },
  { num: "03", title: "Sistemas a Medida",     desc: "Software que trabaja como vos trabajás.",  accent: "#4A9EFF", icon: Cpu         },
  { num: "04", title: "SEO & Performance",     desc: "Primeros en Google, no por casualidad.",   accent: "#FFB800", icon: TrendingUp  },
  { num: "05", title: "Apps Web",              desc: "Funcionan en cualquier dispositivo.",       accent: "#FF4A6A", icon: Layers      },
  { num: "06", title: "Mantenimiento",         desc: "Tu web siempre en manos expertas.",        accent: "#20C997", icon: ShieldCheck },
];

const aiFeatures = [
  { icon: Bot,    title: "Chatbot para tu web",          desc: "Un agente que responde preguntas de tus clientes las 24 horas. Entrenado con la info de tu negocio." },
  { icon: Zap,    title: "Automatización de consultas",  desc: "El agente resuelve preguntas frecuentes solo. Menos tiempo respondiendo mensajes, más tiempo para lo que importa." },
  { icon: Clock,  title: "Disponible siempre",           desc: "A las 3 de la mañana, un sábado, en feriado. Tu negocio atiende aunque no estés." },
  { icon: Users,  title: "Deriva a WhatsApp o mail",     desc: "Cuando la consulta es compleja, el agente la pasa a vos con el contexto de la conversación ya armado." },
];

const chatConversation = [
  { from: "user", text: "Hola! ¿Cuánto sale un sitio web?" },
  { from: "bot",  text: "¡Hola! Tenemos un plan de sitio web desde $75 USD con diseño original, SEO y entrega rápida. ¿Querés que te cuente más?" },
  { from: "user", text: "Sí, me interesa. ¿Tienen tiendas online?" },
  { from: "bot",  text: "Sí, desde $315 USD. Incluye catálogo, carrito y panel propio. ¿Te paso con el equipo para una consulta sin cargo?" },
];

const pricingPlans = [
  {
    badge: "Oferta",
    badge2: null,
    category: "SITIO WEB",
    originalPrice: "$250",
    price: "$75",
    currency: "USD",
    desc: "Ideal para profesionales, emprendedores y negocios que necesitan una presencia web sólida y rápida.",
    features: [
      "Diseño 100% original a medida",
      "Hasta 5 secciones (inicio, servicios, sobre mí, contacto...)",
      "Adaptado a celular, tablet y PC",
      "Formulario de contacto funcional",
      "SEO técnico incluido desde el día uno",
      "Google Analytics configurado",
      "Entrega en 7 días hábiles",
    ],
    cta: "Quiero mi sitio",
    featured: false,
    style: {
      background: "#0A0E1A",
      borderColor: "#3D7EFF33",
    },
  },
  {
    badge: "Más elegido",
    badge2: "Oferta",
    category: "TIENDA ONLINE",
    originalPrice: "$550",
    price: "$315",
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
    featured: true,
    style: {
      background: "linear-gradient(160deg, #0D1628, #060C1E)",
      borderColor: "#3D7EFF",
    },
  },
  {
    badge: null,
    badge2: null,
    category: "SISTEMA / APP",
    originalPrice: null,
    price: "A medida",
    currency: null,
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
    style: {
      background: "#0A0E1A",
      borderColor: "#3D7EFF33",
    },
  },
];

/* ─────────────────────────── Navbar ─────────────────────────── */

function Navbar() {
  const [open, setOpen]           = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [activeHref, setActiveHref] = useState("#inicio");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["inicio", "nosotros", "servicios", "proyectos", "contacto"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveHref(`#${e.target.id}`); }); },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.2, 0.45, 0.75] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const links = [
    { label: "Inicio",    href: "#inicio"    },
    { label: "Nosotros",  href: "#nosotros"  },
    { label: "Servicios", href: "#servicios" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Contacto",  href: "#contacto"  },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {/* Animated background layer */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundColor: scrolled ? "rgba(6,8,15,0.85)" : "rgba(6,8,15,0)",
          borderBottomColor: scrolled ? "#141C35" : "rgba(20,28,53,0)",
          backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(0px)",
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ borderBottomWidth: 1, borderBottomStyle: "solid" }}
      />

      <nav className="relative max-w-6xl mx-auto px-6 h-[68px] flex items-center justify-between" aria-label="Navegación principal">

        {/* ── Logo ── */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -16, filter: "blur(6px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <SaturnoLogo size={26} showText={true} textSize="text-lg" />
        </motion.a>

        {/* ── Desktop links ── */}
        <ul className="hidden md:flex items-center gap-0.5" role="list">
          {links.map((l, i) => (
            <motion.li
              key={l.href}
              initial={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.45, delay: 0.2 + i * 0.06, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative"
              onMouseEnter={() => setHoveredHref(l.href)}
              onMouseLeave={() => setHoveredHref(null)}
            >
              {/* Sliding pill — shared layoutId moves it between items */}
              {(hoveredHref === l.href || (!hoveredHref && activeHref === l.href)) && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background: activeHref === l.href
                      ? "rgba(61,126,255,0.14)"
                      : "rgba(255,255,255,0.06)",
                  }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <a
                href={l.href}
                className={`relative z-10 flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-150 rounded-full ${
                  activeHref === l.href ? "text-white" : "text-[#7B8BA8] hover:text-[#CBD5E1]"
                }`}
              >
                {l.label}
                {/* Active dot */}
                {activeHref === l.href && (
                  <motion.span
                    layoutId="nav-dot"
                    className="w-1 h-1 rounded-full shrink-0"
                    style={{ background: "#3D7EFF" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            </motion.li>
          ))}
        </ul>

        {/* ── CTA ── */}
        <motion.a
          href="https://wa.me/5491160148890?text=Hola!%20Vi%20tu%20página%20y%20quiero%20saber%20más."
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white relative overflow-hidden group"
          style={{ background: "linear-gradient(135deg, #3D7EFF 0%, #1A54CC 100%)" }}
          initial={{ opacity: 0, x: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          whileHover={{ boxShadow: "0 0 28px rgba(61,126,255,0.5)", scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
        >
          {/* Shine sweep */}
          <span
            className="absolute inset-0 pointer-events-none translate-x-[-110%] group-hover:translate-x-[110%]"
            style={{
              background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)",
              transition: "transform 0.65s ease",
            }}
          />
          <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          Empezar proyecto
        </motion.a>

        {/* ── Mobile hamburger ── */}
        <motion.button
          className="md:hidden text-white p-2 rounded-lg"
          style={{ background: "rgba(255,255,255,0.05)" }}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </nav>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(7,9,18,0.97)", backdropFilter: "blur(20px)", borderTop: "1px solid #141C35" }}
          >
            <ul className="px-6 py-5 flex flex-col gap-1" role="list">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.25 }}
                >
                  <a
                    href={l.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      activeHref === l.href ? "text-white bg-[#3D7EFF14]" : "text-[#7B8BA8] hover:text-white hover:bg-white/5"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                    {activeHref === l.href && <span className="w-1.5 h-1.5 rounded-full bg-[#3D7EFF]" />}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: links.length * 0.05 + 0.05 }}
                className="pt-2"
              >
                <a
                  href="https://wa.me/5491160148890?text=Hola!%20Quiero%20saber%20más."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white"
                  style={{ background: "linear-gradient(135deg, #3D7EFF, #1A54CC)" }}
                  onClick={() => setOpen(false)}
                >
                  <ArrowUpRight size={15} />
                  Empezar proyecto
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (!cursorRef.current) return;

    const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.22, ease: "power3.out" });

    const move = function (event: MouseEvent) {
      xTo(event.clientX);
      yTo(event.clientY);
    };

    const enterLink = function () {
      gsap.to(cursorRef.current, {
        scale: 1.65,
        backgroundColor: "rgba(126,231,207,0.18)",
        borderColor: "rgba(126,231,207,0.9)",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    const leaveLink = function () {
      gsap.to(cursorRef.current, {
        scale: 1,
        backgroundColor: "rgba(126,231,207,0.08)",
        borderColor: "rgba(126,231,207,0.55)",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    document.addEventListener("mousemove", move);

    const interactives = Array.from(document.querySelectorAll("a, button, .ref-logo-card, .ref-service-card, [data-cursor='link']"));
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", enterLink);
      el.addEventListener("mouseleave", leaveLink);
    });

    return () => {
      document.removeEventListener("mousemove", move);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", enterLink);
        el.removeEventListener("mouseleave", leaveLink);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="hidden md:block fixed top-0 left-0 w-6 h-6 rounded-full border pointer-events-none z-[70] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      style={{ backgroundColor: "rgba(126,231,207,0.08)", borderColor: "rgba(126,231,207,0.55)" }}
      aria-hidden="true"
    />
  );
}

function SceneTransitions() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const html = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) html.classList.add("snap-enabled");

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".scene-section");
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0.55, y: 40, clipPath: "inset(8% 0% 8% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              end: "top 38%",
              scrub: 1,
            },
          }
        );

        /* Light beam sweep across section on entry */
        const sweep = document.createElement("div");
        sweep.style.cssText =
          "position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(61,126,255,0.055) 50%,transparent 70%);transform:translateX(-110%);pointer-events:none;z-index:10;";
        section.style.position = section.style.position || "relative";
        section.appendChild(sweep);

        ScrollTrigger.create({
          trigger: section,
          start: "top 84%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              sweep,
              { x: "-110%" },
              { x: "210%", duration: 1.1, ease: "power2.out" }
            );
          },
        });
      });
    });

    return () => {
      html.classList.remove("snap-enabled");
      ctx.revert();
    };
  }, []);

  return null;
}

function LoaderCurtain() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        logoRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45 }
      )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.95, transformOrigin: "left center", ease: "power1.inOut" },
          "-=0.08"
        )
        .to(
          logoRef.current,
          { y: -10, opacity: 0, duration: 0.28 },
          "+=0.06"
        )
        .to(
          leftRef.current,
          { xPercent: -104, duration: 1.05, ease: "power4.inOut" },
          "-=0.05"
        )
        .to(
          rightRef.current,
          { xPercent: 104, duration: 1.05, ease: "power4.inOut" },
          "<"
        )
        .to(
          wrapperRef.current,
          {
            autoAlpha: 0,
            duration: 0.22,
            onComplete: () => {
              document.body.style.overflow = "";
              setVisible(false);
            },
          },
          "-=0.2"
        );
    }, wrapperRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div ref={wrapperRef} className="fixed inset-0 z-[80] pointer-events-none" aria-hidden="true">
      <div ref={leftRef} className="absolute inset-y-0 left-0 w-1/2 bg-[#050A16] border-r border-[#7AB8FF33]" />
      <div ref={rightRef} className="absolute inset-y-0 right-0 w-1/2 bg-[#050A16] border-l border-[#7AB8FF33]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div ref={logoRef} className="text-center">
          <p className="text-[#7AB8FF] text-xs tracking-[0.5em] uppercase">Saturno Pixel</p>
          <p className="mt-3 text-4xl md:text-5xl text-white font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            Cargando experiencia
          </p>
          <div className="w-56 h-px bg-[#7AB8FF22] mx-auto mt-5 overflow-hidden">
            <div ref={progressRef} className="w-full h-full bg-[#7AB8FF] origin-left" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── Hero ─────────────────────────── */

function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const heroRootRef = useRef<HTMLElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const ctasRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const negSpringX = useTransform(springX, (v) => -v * 0.5);
  const negSpringY = useTransform(springY, (v) => -v * 0.5);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 40);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 40);
  }, [mouseX, mouseY]);

  const [typed, setTyped] = useState("");
  const full = "Freelance Agency · Argentina";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTyped(full.slice(0, ++i));
      if (i >= full.length) clearInterval(t);
    }, 45);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(badgeRef.current, { y: 18, opacity: 0, duration: 0.45 })
        .from(titleRef.current, { y: 90, opacity: 0, duration: 0.9 }, "-=0.18")
        .from(subtitleRef.current, { y: 24, opacity: 0, duration: 0.55 }, "-=0.35")
        .from(ctasRef.current?.children ?? [], { y: 24, opacity: 0, duration: 0.45, stagger: 0.1 }, "-=0.3")
        .from(".hero-stat-item", { y: 18, opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.25");

      gsap.to(".hero-grid-overlay", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-glow-primary", {
        xPercent: 10,
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: heroRootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-glow-secondary", {
        xPercent: -8,
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: heroRootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={(node) => {
        containerRef.current = node;
        heroRootRef.current = node;
      }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-16"
      onMouseMove={handleMouseMove}
    >
      <motion.div className="absolute inset-0 pointer-events-none hero-grid-overlay" style={{ y }} aria-hidden="true">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px] hero-glow-primary"
          style={{ background: "#3D7EFF", opacity: 0.15, x: springX, y: springY }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full blur-[120px] hero-glow-secondary"
          style={{ background: "#7AB8FF", opacity: 0.08, x: negSpringX, y: negSpringY }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(61,126,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(61,126,255,0.6) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </motion.div>

      <Particles />

      <motion.div className="relative max-w-5xl mx-auto text-center" style={{ opacity }}>
        <div className="mb-8">
          <span
            ref={badgeRef}
            className="inline-block px-5 py-2 rounded-full text-xs font-medium border font-mono tracking-wider"
            style={{ color: "#3D7EFF", borderColor: "#3D7EFF33", background: "#3D7EFF0D" }}
          >
            {typed}
            <span className="animate-pulse">|</span>
          </span>
        </div>

        <div className="mb-6 overflow-hidden">
          <motion.div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="block text-white">Estamos listos para</span>
              <span className="block" style={{ color: "#3D7EFF" }}>emprender este viaje</span>
            </h1>
          </motion.div>
        </div>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-[#8892A4] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Somos una agencia freelance lista para guiar tu marca hacia el éxito digital.
          Diseño web, sistemas a medida y SEO para negocios que quieren crecer.
        </p>

        <div
          ref={ctasRef}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#proyectos"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white"
            style={{ background: "#3D7EFF" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px #3D7EFF50" }}
            whileTap={{ scale: 0.97 }}
          >
            Ver proyectos
            <ChevronRight size={18} />
          </motion.a>
          <motion.a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20saber%20más."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-medium text-white border border-[#141C35]"
            whileHover={{ borderColor: "#3D7EFF55", backgroundColor: "#0A0E1A", scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={18} />
            Escribinos
          </motion.a>
        </div>

        <div className="flex flex-wrap justify-center gap-12 mt-20 hero-stats">
          {[
            { target: 50,  suffix: "+", label: "Proyectos entregados" },
            { target: 100, suffix: "%", label: "Clientes satisfechos" },
            { target: 3,   suffix: "x", label: "Más tráfico orgánico" },
          ].map((s) => (
            <div key={s.label} className="text-center hero-stat-item">
              <div className="text-4xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "#3D7EFF" }}>
                <CountUp target={s.target} suffix={s.suffix} />
              </div>
              <div className="text-sm text-[#8892A4] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-hidden="true"
      >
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

/* ─────────────────────────── Feature Cards ─────────────────────────── */

function FeatureCards() {
  const { ref, inView } = useScrollInView();
  const topThree = services.slice(0, 3);

  return (
    <section className="py-20 px-6" style={{ background: "#0A0A18" }}>
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topThree.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: EASE_OUT as never }}
            >
              <TiltCard className="group relative p-8 rounded-2xl border border-[#141C35] bg-[#0F0F1E] overflow-hidden h-full cursor-default">
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 50% 0%, #3D7EFF12, transparent 70%)" }}
                />
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "#3D7EFF18" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <s.icon size={26} style={{ color: "#3D7EFF" }} />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>{s.title}</h3>
                <p className="text-[#8892A4] text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-5 flex items-center gap-1 text-xs font-medium" style={{ color: "#3D7EFF" }}>
                  Saber más <ArrowUpRight size={13} />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Nosotros ─────────────────────────── */

function Nosotros() {
  const { ref, inView } = useScrollInView();

  return (
    <section id="nosotros" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>
              Nosotros
            </span>
            <AnimatedHeading
              text="Somos más que solo una Agencia Digital"
              className="text-3xl md:text-5xl font-bold text-white mt-3 leading-tight"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-[#8892A4] mt-4 max-w-2xl mx-auto leading-relaxed"
            >
              Somos un equipo apasionado que trabaja para hacer realidad las ideas de nuestros clientes.
              No somos una agencia enorme donde sos un número — sos un cliente al que conocemos,
              y eso se nota en cada detalle del trabajo.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-4">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.15, ease: EASE_OUT as never }}
                className="text-center group"
                whileHover={{ y: -4 }}
              >
                <motion.div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: "#3D7EFF18", border: "1px solid #3D7EFF22" }}
                  whileHover={{ scale: 1.1, rotate: 8 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <p.icon size={28} style={{ color: "#3D7EFF" }} />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>{p.title}</h3>
                <p className="text-[#8892A4] text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="flex justify-center mt-14"
          >
            <motion.a
              href="https://wa.me/5491160148890?text=Hola!%20Quiero%20una%20consulta%20gratuita."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium"
              style={{ color: "#3D7EFF", border: "1px solid #3D7EFF33" }}
              whileHover={{ scale: 1.04, borderColor: "#3D7EFF88", backgroundColor: "#3D7EFF0D" }}
              whileTap={{ scale: 0.97 }}
            >
              Consultá sin cargo <ArrowRight size={14} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Services ─────────────────────────── */

function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.from(".services-head > *", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".service-card", {
        y: 56,
        opacity: 0,
        rotateX: 8,
        transformOrigin: "50% 100%",
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="servicios" ref={sectionRef} className="py-28 px-6 services-section" style={{ background: "#0A0A18" }}>
      <div className="max-w-6xl mx-auto">
        <div>
          <div className="text-center mb-16 services-head">
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>
              Servicios
            </span>
            <AnimatedHeading
              text="Todo lo que tu negocio necesita"
              className="text-3xl md:text-5xl font-bold text-white mt-3"
            />
            <p className="text-[#8892A4] mt-4 max-w-lg mx-auto">
              De la idea al lanzamiento. Soluciones digitales completas en un solo lugar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={s.title} className="service-card">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Stats Bar ─────────────────────────── */

function StatsBar() {
  const { ref, inView } = useScrollInView(0.3);

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="py-16 px-6 border-y border-[#141C35]"
      style={{ background: "#070A14" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-bold" style={{ fontFamily: "var(--font-heading)", color: "#3D7EFF" }}>
                <CountUp target={s.target} suffix={s.suffix} />
              </div>
              <div className="text-sm text-[#8892A4] mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

/* ─────────────────────────── Testimonials ─────────────────────────── */

function Testimonials() {
  const { ref, inView } = useScrollInView();

  return (
    <section className="py-28 px-6 relative overflow-hidden">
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
              Testimonios
            </span>
            <AnimatedHeading
              text="Lo que dicen nuestros clientes"
              className="text-3xl md:text-5xl font-bold text-white mt-3"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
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
                    <motion.div key={si} initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.3 + i * 0.1 + si * 0.05 }}>
                      <Star size={14} fill="#3D7EFF" style={{ color: "#3D7EFF" }} />
                    </motion.div>
                  ))}
                </div>
                <p className="text-[#C0C8D8] text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-auto pt-4 border-t border-[#141C35]">
                  <div className="font-semibold text-white text-sm" style={{ fontFamily: "var(--font-heading)" }}>{t.name}</div>
                  <div className="text-xs text-[#8892A4] mt-0.5">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto">
            {testimonials.slice(3).map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
                className="p-6 rounded-2xl border border-[#141C35] bg-[#0F0F1E] flex flex-col gap-4"
                whileHover={{ y: -6, borderColor: "#3D7EFF44" }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star key={si} size={14} fill="#3D7EFF" style={{ color: "#3D7EFF" }} />
                  ))}
                </div>
                <p className="text-[#C0C8D8] text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-auto pt-4 border-t border-[#141C35]">
                  <div className="font-semibold text-white text-sm" style={{ fontFamily: "var(--font-heading)" }}>{t.name}</div>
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

/* ─────────────────────────── Clientes / Portfolio ─────────────────────────── */

function ClientesPortfolio() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.from(".projects-head > *", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".project-client-card", {
        y: 28,
        opacity: 0,
        scale: 0.92,
        duration: 0.55,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      gsap.fromTo(
        ".tech-marquee-wrap",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".tech-marquee-wrap",
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="proyectos" ref={sectionRef} className="py-28 px-6 relative overflow-hidden" style={{ background: "#0A0A18" }}>
      <div className="max-w-6xl mx-auto">
        <div>
          <div className="text-center mb-16 projects-head">
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>
              Proyectos
            </span>
            <AnimatedHeading
              text="Clientes que confían en nosotros"
              className="text-3xl md:text-5xl font-bold text-white mt-3"
            />
            <p className="text-[#8892A4] mt-4 max-w-lg mx-auto">
              Negocios de distintos rubros que eligieron SaturnoPixel para crecer en el mundo digital.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
            {clients.map((c, i) => (
              <motion.div
                key={c.name}
                className="group rounded-2xl border border-[#141C35] bg-[#0F0F1E] p-5 flex flex-col items-center gap-3 text-center project-client-card"
                whileHover={{ borderColor: "#3D7EFF44", y: -4, boxShadow: "0 8px 30px #3D7EFF10" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #3D7EFF22, #7AB8FF22)", border: "1px solid #3D7EFF33" }}
                >
                  {c.mark}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{c.name}</div>
                  <div className="text-xs text-[#8892A4] mt-0.5">{c.role}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="rounded-2xl border border-[#141C35] py-2 overflow-hidden tech-marquee-wrap"
            style={{ background: "#0F0F1E" }}
          >
            <Marquee items={techStack} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Productos ─────────────────────────── */

function StickyPortfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setActive(Math.min(3, Math.floor(v * 4)));
    });
    return unsub;
  }, [scrollYProgress]);

  const p = stickyProjects[active];

  return (
    <section id="sistemas" aria-label="Sistemas en produccion">
      <div className="py-16 px-6 text-center">
        <span className="text-sm font-medium tracking-widest uppercase" style={{ color: "#3D7EFF" }}>Productos</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white" style={{ fontFamily: "var(--font-heading)" }}>
          Sistemas propios en produccion
        </h2>
      </div>

      <div ref={containerRef} style={{ height: `${stickyProjects.length * 100}vh` }} className="relative">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden px-6" style={{ background: "#060B15" }}>
          <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-10 items-center">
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
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium" style={{ background: p.accent + "18", color: p.accent }}>
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: p.accent }} />
                    En produccion
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>{p.title}</h3>
                <p className="text-sm mt-1 mb-4" style={{ color: p.accent }}>{p.subtitle}</p>
                <p className="text-[#7B8BA8] leading-relaxed mb-6 max-w-md">{p.desc}</p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs border border-[#141C35] text-[#7B8BA8]">{tag}</span>
                  ))}
                </div>

                <div className="flex items-center gap-8 mb-8">
                  <div>
                    <p className="text-2xl font-bold" style={{ color: p.accent, fontFamily: "var(--font-heading)" }}>{p.stat1.value}</p>
                    <p className="text-xs text-[#7B8BA8] mt-0.5">{p.stat1.label}</p>
                  </div>
                  <div className="w-px h-8 bg-[#141C35]" />
                  <div>
                    <p className="text-2xl font-bold" style={{ color: p.accent, fontFamily: "var(--font-heading)" }}>{p.stat2.value}</p>
                    <p className="text-xs text-[#7B8BA8] mt-0.5">{p.stat2.label}</p>
                  </div>
                </div>

                <motion.a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
                  style={{ background: p.accent }}
                  whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${p.accent}50` }}
                  whileTap={{ scale: 0.97 }}
                >
                  Ver sistema en vivo <ArrowUpRight size={14} />
                </motion.a>
              </motion.div>
            </AnimatePresence>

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
                <div className="flex items-center gap-2 px-4 py-3 border-b border-[#141C35]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#3D7EFF]" />
                    <div className="w-3 h-3 rounded-full bg-[#7AB8FF]" />
                    <div className="w-3 h-3 rounded-full bg-[#60A5FA]" />
                  </div>
                  <div className="flex-1 mx-4 px-3 py-1 rounded-md text-xs text-[#7B8BA8]" style={{ background: "#141C35" }}>
                    {p.url.replace("https://", "")}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="h-8 rounded-lg flex items-center px-3 gap-2" style={{ background: p.accent + "18" }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: p.accent }} />
                    <div className="h-2 w-24 rounded" style={{ background: p.accent + "40" }} />
                  </div>
                  {[100, 85, 70, 90, 60].map((w, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg shrink-0" style={{ background: p.accent + "22" }} />
                      <div className="flex-1 space-y-1.5">
                        <div className="h-2 rounded" style={{ width: `${w}%`, background: "#141C35" }} />
                        <div className="h-1.5 rounded" style={{ width: `${w * 0.6}%`, background: "#0E1525" }} />
                      </div>
                      <div className="px-2 py-0.5 rounded text-xs font-medium" style={{ background: p.accent + "22", color: p.accent }}>
                        {i % 2 === 0 ? "activo" : "ok"}
                      </div>
                    </div>
                  ))}

                  <div className="mt-4 flex items-end gap-1.5 h-16 pt-2">
                    {[40, 65, 50, 80, 55, 90, 70].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t"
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

          <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-2.5">
            {stickyProjects.map((proj, i) => (
              <div
                key={proj.title}
                className="rounded-full transition-all duration-400"
                style={{
                  width: 6,
                  height: i === active ? 28 : 6,
                  background: i === active ? proj.accent : "#141C35",
                }}
              />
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
    <section id="contacto" ref={containerRef} className="py-28 px-6 relative overflow-hidden" style={{ background: "#070A14" }}>
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: bgY }} aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full blur-[160px]"
          style={{ background: "#3D7EFF", opacity: 0.1 }}
        />
      </motion.div>

      <div className="max-w-3xl mx-auto text-center relative" ref={ref}>
        {/* Pulsing rings on section label */}
        <div className="relative inline-block mb-1">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium tracking-widest uppercase relative z-10"
            style={{ color: "#3D7EFF" }}
          >
            Contacto
          </motion.span>
          {inView && (
            <>
              <motion.div
                className="absolute -inset-4 rounded-full border border-[#3D7EFF33]"
                animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: 0 }}
              />
              <motion.div
                className="absolute -inset-4 rounded-full border border-[#3D7EFF22]"
                animate={{ scale: [1, 2.6], opacity: [0.5, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay: 0.9 }}
              />
            </>
          )}
        </div>

        <AnimatedHeading
          text="¿Listo para emprender este viaje juntos?"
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
          <MagneticButton
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20cotizar%20una%20web."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white"
            style={{ background: "#3D7EFF" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 50px #3D7EFF50" }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={18} />
            Escribinos por WhatsApp
          </MagneticButton>
          <MagneticButton
            href="mailto:saturnopixel@gmail.com"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-medium text-white border border-[#141C35]"
            whileHover={{ borderColor: "#3D7EFF55", backgroundColor: "#0A0E1A", scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={18} />
            saturnopixel@gmail.com
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Floating WhatsApp ─────────────────────────── */

function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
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
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
          style={{ background: "#25D366" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.12 }}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          aria-label="Contactar por WhatsApp"
        >
          <motion.div
            className="absolute w-14 h-14 rounded-full bg-blue-400 opacity-30"
            animate={{ scale: [1, 1.7], opacity: [0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white relative z-10" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.112 1.523 5.844L.057 23.428a.5.5 0 0 0 .609.61l5.717-1.453A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.87 9.87 0 0 1-5.031-1.378l-.36-.214-3.733.949.968-3.63-.235-.373A9.844 9.844 0 0 1 2.118 12C2.118 6.53 6.53 2.118 12 2.118S21.882 6.53 21.882 12 17.47 21.882 12 21.882z" />
          </svg>

          {/* Hover tooltip */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute right-16 bg-[#0F1525] border border-[#1A2442] text-white text-sm font-medium px-4 py-2.5 rounded-xl whitespace-nowrap shadow-2xl pointer-events-none"
                initial={{ opacity: 0, x: 8, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.9 }}
                transition={{ duration: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
              >
                Hablemos por WhatsApp
                <span className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#0F1525] border-r border-t border-[#1A2442] rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────── Reference Style Sections ─────────────────────────── */

function ReferenceHero() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const current = referenceHeroSlides[index];
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotBg = useMotionTemplate`radial-gradient(900px circle at ${spotX}% ${spotY}%, rgba(61,126,255,0.12), transparent 60%)`;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % referenceHeroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleHeroMouseMove = function (e: React.MouseEvent<HTMLElement>) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(".ref-hero-copy > *", { opacity: 1, y: 0, clearProps: "transform" });
      gsap.set(".ref-hero-title-word", { opacity: 1, yPercent: 0, clearProps: "transform" });

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.from(
        ".ref-hero-copy > *",
        { y: 30, opacity: 0, stagger: 0.08, duration: 0.65, ease: "power3.out", clearProps: "opacity,transform" }
      );

      gsap.from(
        ".ref-hero-title-word",
        { yPercent: 120, opacity: 0, stagger: 0.05, duration: 0.9, ease: "power4.out", clearProps: "opacity,transform" }
      );

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      })
        .to(".ref-hero-bg", { scale: 1.16, yPercent: 10, ease: "none", transformOrigin: "center center" }, 0)
        .to(".ref-hero-copy", { yPercent: -16, opacity: 0.75, ease: "none" }, 0)
        .to(".ref-hero-vignette", { opacity: 0.4, ease: "none" }, 0);
    }, sectionRef);

    return () => ctx.revert();
  }, [index]);

  return (
    <section id="inicio" ref={sectionRef} className="relative min-h-screen overflow-hidden bg-[#050913] pt-20" onMouseMove={handleHeroMouseMove}>
      {/* Mouse-follow spotlight */}
      <motion.div className="absolute inset-0 pointer-events-none z-[2]" style={{ background: spotBg }} aria-hidden="true" />

      <AnimatePresence mode="wait">
        <motion.div
          key={current.image}
          className="absolute inset-0 ref-hero-bg"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.02, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(2,5,12,0.45), rgba(2,5,12,0.82)), url(${current.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none ref-hero-vignette" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.18]" style={{ background: "radial-gradient(circle at 65% 40%, #7AB8FF55, transparent 44%)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto h-[78vh] px-6 grid lg:grid-cols-[1fr_280px] items-center gap-8">
        <div className="ref-hero-copy text-center lg:text-left max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs tracking-[0.4em] uppercase rounded-full border border-[#7AB8FF44] text-[#7AB8FF] bg-[#7AB8FF0E]">
            Saturno Pixel
          </span>
          <h1 className="mt-6 text-5xl md:text-7xl font-bold text-white leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            {current.title.split(" ").map((word, i) => (
              <span key={`${word}-${i}`} className="inline-block overflow-hidden mr-[0.2em]">
                <span className="inline-block ref-hero-title-word">{word}</span>
              </span>
            ))}
          </h1>
          <p className="mt-5 text-lg md:text-2xl text-[#D4DEEE] max-w-2xl">
            {current.subtitle}
          </p>
          <MagneticButton
            href="#contacto"
            className="mt-8 inline-flex items-center justify-center px-10 py-4 border border-white/50 text-white text-lg font-semibold tracking-[0.08em] uppercase hover:bg-white hover:text-[#081022] transition-colors"
            whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(255,255,255,0.12)" }}
            whileTap={{ scale: 0.97 }}
          >
            Contactanos
          </MagneticButton>
        </div>

      </div>

      <button
        onClick={() => setIndex((prev) => (prev - 1 + referenceHeroSlides.length) % referenceHeroSlides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-[#ffffff55] text-white hover:border-[#7AB8FF] hover:text-[#7AB8FF] transition-colors"
        aria-label="Slide anterior"
      >
        <ChevronRight size={24} className="-scale-x-100 mx-auto" />
      </button>

      <button
        onClick={() => setIndex((prev) => (prev + 1) % referenceHeroSlides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-[#ffffff55] text-white hover:border-[#7AB8FF] hover:text-[#7AB8FF] transition-colors"
        aria-label="Slide siguiente"
      >
        <ChevronRight size={24} className="mx-auto" />
      </button>
    </section>
  );
}

/* ─────────────────────────── BentoFeatures ─────────────────────────── */

function BentoFeatures() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const [seoBarsVisible, setSeoBarsVisible] = useState(false);
  const [typeText, setTypeText] = useState("");
  const [stackVisible, setStackVisible] = useState(false);

  const seoBars = [
    { label: "Competidor B", pct: 38 },
    { label: "Competidor A", pct: 57 },
    { label: "Tu sitio",     pct: 94, highlight: true },
  ];

  const stackTech = [
    { name: "Next.js",    color: "#EEF2FF" },
    { name: "React",      color: "#60A5FA" },
    { name: "TypeScript", color: "#3D7EFF" },
    { name: "Node.js",    color: "#4A9EFF" },
    { name: "Firebase",   color: "#FFB800" },
    { name: "Tailwind",   color: "#7AB8FF" },
    { name: "PostgreSQL", color: "#93C5FD" },
    { name: "Stripe",     color: "#20C997" },
    { name: "Vercel",     color: "#EEF2FF" },
    { name: "WordPress",  color: "#7AB8FF" },
    { name: "SEO Técnico",color: "#4ABEFF" },
    { name: "REST APIs",  color: "#60A5FA" },
  ];

  const codeSnippet = `// diseño 100% original\nconst tu_sitio = create({\n  template: null,\n  diseño: "único",\n  seo: true,\n});`;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".bento-card", {
        y: 44, opacity: 0, duration: 0.75, stagger: 0.09, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 74%", toggleActions: "play none none reverse" },
      });
    }, sectionRef);

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 68%",
      once: true,
      onEnter: () => {
        setTimeout(() => setSeoBarsVisible(true), 400);
        setTimeout(() => setStackVisible(true), 200);
        let idx = 0;
        const interval = setInterval(() => {
          idx++;
          setTypeText(codeSnippet.slice(0, idx));
          if (idx >= codeSnippet.length) clearInterval(interval);
        }, 28);
      },
    });

    return () => { ctx.revert(); st.kill(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-[#06080F]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-[0.35em] uppercase text-[#3D7EFF] mb-4">Por qué elegirnos</p>
          <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black text-white leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            Lo que nos hace <span style={{ WebkitTextStroke: "1.5px #3D7EFF", WebkitTextFillColor: "transparent", color: "transparent" }}>distintos</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">

          {/* ── Card 1: Stack tecnológico animado (2/3 width) ── */}
          <div className="bento-card md:col-span-2 rounded-3xl border border-[#141C35] bg-[#0A0E1A] p-8 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 80% 50%, #3D7EFF09, transparent 70%)" }} />
            <p className="text-[#3D7EFF] text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-3">Tecnología</p>
            <h3 className="text-white text-2xl font-black mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              Stack moderno,<br />resultados <span style={{ color: "#3D7EFF" }}>reales</span>
            </h3>
            <p className="text-[#7B8BA8] text-sm mb-8 max-w-md leading-relaxed">
              Usamos las herramientas más actuales del mercado para construir productos rápidos, escalables y fáciles de mantener.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {stackTech.map((tech, i) => (
                <motion.span
                  key={tech.name}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold border"
                  style={{ borderColor: `${tech.color}30`, color: tech.color, background: `${tech.color}0D` }}
                  initial={{ opacity: 0, scale: 0.7, y: 10 }}
                  animate={stackVisible ? { opacity: 1, scale: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.055, ease: [0.22, 0.61, 0.36, 1] }}
                  whileHover={{ scale: 1.08, background: `${tech.color}20` }}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>
          </div>

          {/* ── Card 2: Counter 50+ ── */}
          <div className="bento-card rounded-3xl border border-[#141C35] bg-[#0A0E1A] p-8 flex flex-col justify-between min-h-[280px]">
            <p className="text-[#3D7EFF] text-[0.65rem] font-bold tracking-[0.3em] uppercase">Experiencia</p>
            <div className="text-center">
              <span className="block font-black leading-none text-white" style={{ fontFamily: "var(--font-heading)", fontSize: "5.5rem" }}>
                <CountUp target={50} suffix="+" />
              </span>
              <p className="text-[#7B8BA8] text-sm mt-3 leading-snug">Proyectos entregados con éxito</p>
            </div>
            <div className="flex justify-center gap-1.5">
              {[0,1,2,3,4].map((i) => (
                <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-[#3D7EFF]"
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.25 }}
                />
              ))}
            </div>
          </div>

          {/* ── Card 3: SEO bars ── */}
          <div className="bento-card rounded-3xl border border-[#141C35] bg-[#0A0E1A] p-7 flex flex-col gap-5">
            <div>
              <p className="text-[#3D7EFF] text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-2">Posicionamiento</p>
              <h3 className="text-white text-lg font-black" style={{ fontFamily: "var(--font-heading)" }}>SEO desde el día 1</h3>
            </div>
            <div className="flex flex-col gap-3 flex-1 justify-end">
              {seoBars.map((bar, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className={`text-xs ${bar.highlight ? "text-white font-semibold" : "text-[#4A5568]"}`}>{bar.label}</span>
                    <motion.span
                      className="text-xs font-bold"
                      style={{ color: bar.highlight ? "#3D7EFF" : "#4A5568" }}
                      animate={{ opacity: seoBarsVisible ? 1 : 0 }}
                    >
                      {bar.pct}%
                    </motion.span>
                  </div>
                  <div className="h-2 rounded-full bg-[#0D1628] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full origin-left"
                      style={{ background: bar.highlight ? "linear-gradient(90deg, #3D7EFF, #7AB8FF)" : "#1A2442" }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: seoBarsVisible ? bar.pct / 100 : 0 }}
                      transition={{ duration: 1.1, delay: i * 0.15 + 0.2, ease: [0.22, 0.61, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Card 4: Código original (typewriter) ── */}
          <div className="bento-card rounded-3xl border border-[#141C35] bg-[#0A0E1A] p-7 flex flex-col gap-5">
            <div>
              <p className="text-[#3D7EFF] text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-2">Calidad</p>
              <h3 className="text-white text-lg font-black" style={{ fontFamily: "var(--font-heading)" }}>100% original<br />sin templates</h3>
            </div>
            <div className="flex-1 rounded-xl bg-[#060C18] border border-[#0D1628] p-4 font-mono text-xs leading-relaxed overflow-hidden">
              <pre className="whitespace-pre-wrap" style={{ color: "#7AB8FF" }}>
                {typeText.split("").map((ch, i) => {
                  if (ch === "n" && typeText[i-1] === "\\") return null;
                  if (ch === "\\" && typeText[i+1] === "n") return null;
                  if (ch === "n" && i > 0 && codeSnippet[i-1] === "\\") return "\n";
                  return <span key={i} style={{ color: ch === "/" || ch === "{" || ch === "}" ? "#60A5FA" : ch === '"' ? "#FFB800" : ch === "=" ? "#7AB8FF" : undefined }}>{ch}</span>;
                })}
                <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} className="inline-block w-0.5 h-3 bg-[#3D7EFF] align-middle ml-0.5" />
              </pre>
            </div>
          </div>

          {/* ── Card 5: Soporte online ── */}
          <div className="bento-card rounded-3xl border border-[#141C35] bg-[#0A0E1A] p-7 flex flex-col gap-5">
            <div>
              <p className="text-[#3D7EFF] text-[0.65rem] font-bold tracking-[0.3em] uppercase mb-2">Soporte</p>
              <h3 className="text-white text-lg font-black" style={{ fontFamily: "var(--font-heading)" }}>Soporte real,<br />no tickets</h3>
            </div>
            <div className="flex-1 flex flex-col gap-2 justify-end">
              <div className="flex items-center gap-2 mb-1">
                <motion.span className="w-2 h-2 rounded-full bg-[#22C55E]"
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-[#22C55E] text-xs font-semibold">En línea ahora</span>
              </div>
              {[
                { from: "client", text: "Necesito un cambio urgente" },
                { from: "us",     text: "¡En 10 minutos lo tenés! 🚀" },
              ].map((msg, i) => (
                <motion.div key={i} className={`flex ${msg.from === "us" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.6 + 0.5, duration: 0.4 }}>
                  <div className="text-xs px-3 py-2 rounded-xl max-w-[85%]"
                    style={msg.from === "us"
                      ? { background: "linear-gradient(135deg, #3D7EFF, #1A54CC)", color: "#fff", borderBottomRightRadius: 4 }
                      : { background: "#141C35", color: "#CBD5E1", borderBottomLeftRadius: 4 }
                    }>
                    {msg.text}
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

function ReferenceAbout() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.set(".ref-about-image", { clipPath: "inset(14% 10% 14% 10% round 18px)" });

      gsap.to(".ref-about-image", {
        clipPath: "inset(0% 0% 0% 0% round 14px)",
        duration: 1,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 76%",
          end: "top 30%",
          scrub: 1,
        },
      });

      gsap.to(".ref-about-parallax", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.fromTo(
        ".ref-about-copy > *",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "top 40%",
            scrub: 1,
          },
        }
      );

      /* Word-split reveal for the About heading */
      gsap.fromTo(
        ".ref-about-word-inner",
        { yPercent: 112, rotation: 3 },
        {
          yPercent: 0,
          rotation: 0,
          duration: 0.75,
          stagger: 0.045,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".ref-about-heading",
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="nosotros" ref={sectionRef} className="py-24 px-6 bg-[#040B18]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
        <div className="grid grid-cols-2 gap-4 ref-about-parallax">
          <div className="rounded-xl overflow-hidden col-span-2 h-72 md:h-80 ref-about-image">
            <img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80" alt="equipo trabajando" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden h-56 ref-about-image">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80" alt="equipo creativo" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden h-56 ref-about-image">
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80" alt="colaboracion" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="ref-about-copy">
          <p className="text-[#7AB8FF] text-sm tracking-[0.4em] uppercase">Un poco de nosotros</p>
          <h2 className="text-4xl md:text-6xl text-white font-bold mt-4 leading-tight ref-about-heading" style={{ fontFamily: "var(--font-heading)" }}>
            {"Somos mas que solo una Agencia Digital".split(" ").map((word, i) => (
              <span key={i} className="ref-about-word inline-block overflow-hidden" style={{ marginRight: "0.22em" }}>
                <span className="ref-about-word-inner inline-block">{word}</span>
              </span>
            ))}
          </h2>
          <p className="text-[#9EA9BF] mt-6 text-lg leading-relaxed max-w-2xl">
            Somos SATURNO PIXEL, un equipo apasionado por el diseño y la estrategia digital. Priorizamos que cada marca cumpla su objetivo y te acompañamos en todo el proceso.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: "IDEAS", icon: Zap },
              { title: "diseño CREATIVO", icon: Star },
              { title: "METAS CUMPLIDAS", icon: CheckCircle2 },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-[#1A233D] bg-[#0C1325] p-6 min-h-36 flex flex-col justify-center items-center text-center">
                <item.icon size={24} className="text-[#7AB8FF]" />
                <p className="mt-4 text-sm tracking-[0.18em] text-white leading-relaxed">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReferenceServices() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;
      const cleanupFns: Array<() => void> = [];

      gsap.fromTo(
        ".ref-services-head > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "top 46%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".ref-service-card",
        { y: 110, rotateX: 12, opacity: 0, transformOrigin: "50% 100%" },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "top 34%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".ref-services-stat",
        { y: 30, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".ref-services-stats-wrap",
            start: "top 88%",
            end: "top 60%",
            scrub: 1,
          },
        }
      );

      const serviceCards = gsap.utils.toArray<HTMLElement>(".ref-service-card");
      serviceCards.forEach((card) => {
        const onMove = function (event: MouseEvent) {
          const rect = card.getBoundingClientRect();
          const relX = (event.clientX - rect.left) / rect.width - 0.5;
          const relY = (event.clientY - rect.top) / rect.height - 0.5;
          const pctX = (relX + 0.5) * 100;
          const pctY = (relY + 0.5) * 100;
          /* Dynamic mouse-follow inner glow */
          card.style.setProperty("--glow-x", `${pctX}%`);
          card.style.setProperty("--glow-y", `${pctY}%`);
          const glowEl = card.querySelector<HTMLElement>(".ref-card-glow");
          if (glowEl) gsap.to(glowEl, { opacity: 1, duration: 0.3, ease: "power2.out" });
          gsap.to(card, {
            rotateY: relX * 8,
            rotateX: -relY * 8,
            y: -8,
            scale: 1.02,
            duration: 0.35,
            ease: "power2.out",
            transformPerspective: 800,
            transformOrigin: "center",
          });
        };

        const onLeave = function () {
          const glowEl = card.querySelector<HTMLElement>(".ref-card-glow");
          if (glowEl) gsap.to(glowEl, { opacity: 0, duration: 0.5, ease: "power2.out" });
          gsap.to(card, {
            rotateY: 0,
            rotateX: 0,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: "power3.out",
          });
        };

        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);

        ScrollTrigger.addEventListener("refreshInit", onLeave);
        cleanupFns.push(() => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
          ScrollTrigger.removeEventListener("refreshInit", onLeave);
        });
      });

      return () => {
        cleanupFns.forEach((fn) => fn());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="servicios" ref={sectionRef} className="py-24 px-6 bg-[#081021]">
      <div className="max-w-7xl mx-auto">
        <div className="ref-services-head">
          <p className="text-center text-[#7AB8FF] text-sm tracking-[0.45em] uppercase">Nuestras caracteristicas</p>
          <h2 className="text-center text-6xl md:text-7xl text-white font-extrabold mt-3" style={{ fontFamily: "var(--font-heading)" }}>
            SERVICIOS.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {[
            { icon: Globe, title: "Desarrollo Web", desc: "Dinamico, responsive y optimizado para alto rendimiento." },
            { icon: Star, title: "Diseño e ilustracion", desc: "Equipo creativo con experiencia para piezas de alto impacto." },
            { icon: ShoppingCart, title: "Impresion Digital", desc: "Tu marca entra primero por los ojos, cuidamos cada detalle." },
            { icon: Search, title: "Postproduccion", desc: "Edicion, color y sonido en calidad profesional." },
          ].map((item) => (
            <div key={item.title} className="bg-[#2A3347] rounded-sm px-7 py-10 text-center border border-[#3B4661] ref-service-card relative overflow-hidden">
              {/* Mouse-follow inner glow overlay */}
              <div
                className="ref-card-glow absolute inset-0 pointer-events-none opacity-0"
                style={{ background: "radial-gradient(circle 220px at var(--glow-x, 50%) var(--glow-y, 50%), rgba(126,231,207,0.16), transparent 75%)" }}
              />
              <item.icon size={28} className="mx-auto text-[#7AB8FF] relative" />
              <h3 className="mt-7 text-white text-3xl font-semibold leading-tight" style={{ fontFamily: "var(--font-heading)" }}>{item.title}</h3>
              <p className="mt-4 text-[#C3CBDA] text-lg leading-relaxed relative">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 mt-12 border-t border-[#1A2442] pt-8 ref-services-stats-wrap">
          {[
            ["1285", "Tazas de cafe"],
            ["55", "Proyectos completados"],
            ["281", "Impresiones"],
            ["35", "Trabajos de diseño"],
          ].map(([n, l]) => (
            <div key={l} className="text-center ref-services-stat">
              <p className="text-5xl text-white/90" style={{ fontFamily: "var(--font-heading)" }}>{n}</p>
              <p className="text-[#AAB5CB] mt-2 text-lg">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReferenceTestimonials() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;
      const cleanupFns: Array<() => void> = [];

      gsap.fromTo(
        ".ref-test-quote",
        { x: -70, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 74%",
            end: "top 32%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".ref-test-panel",
        { clipPath: "inset(100% 0% 0% 0%)", y: 90, opacity: 0.6 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "top 38%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % referenceTestimonialsData.length);
    }, 4800);

    return () => clearInterval(timer);
  }, []);

  const active = referenceTestimonialsData[activeIndex];

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-[#050D1B]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="py-10 lg:py-20 ref-test-quote">
          <h3 className="text-5xl md:text-7xl text-white font-bold leading-[1.15]" style={{ fontFamily: "var(--font-heading)" }}>
            La unica manera de hacer un gran trabajo es amar lo que haces.
          </h3>
          <p className="mt-6 text-[#D3DAE8] text-2xl uppercase">- Steve Jobs</p>
        </div>

        <div className="text-white p-10 md:p-12 min-h-[420px] flex flex-col justify-between ref-test-panel" style={{ background: "linear-gradient(145deg, #1A3A8A 0%, #0F2260 60%, #0A1640 100%)" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <p className="text-xs tracking-[0.35em] uppercase text-[#7AB8FF] opacity-80">Nuestros clientes satisfechos</p>
              <h4 className="mt-4 text-5xl font-bold leading-tight text-white" style={{ fontFamily: "var(--font-heading)" }}>¿Qué dicen nuestros clientes?</h4>
              <p className="mt-10 text-3xl leading-relaxed text-[#C8DEFF]">{active.quote}</p>
              <div className="mt-8 border-t border-white/15 pt-8">
                <p className="font-bold tracking-[0.2em] uppercase text-lg text-white">{active.name}</p>
                <p className="mt-2 text-lg uppercase text-[#7AB8FF]">{active.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-end gap-3 mt-10">
            {referenceTestimonialsData.map((_, dot) => (
              <button
                key={dot}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${dot === activeIndex ? "bg-white" : "bg-white/25"}`}
                onClick={() => setActiveIndex(dot)}
                aria-label={`Ir al testimonio ${dot + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const processKpis = [
  { value: 90, suffix: "+", label: "Proyectos entregados" },
  { value: 3, suffix: "x", label: "Retorno promedio" },
  { value: 97, suffix: "%", label: "Clientes satisfechos" },
  { value: 5, suffix: "k+", label: "Horas de motion" },
];

function KpiCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const obj = { n: 0 };
      const el = ref.current!;

      ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        onEnter: () => {
          if (hasRun.current) return;
          hasRun.current = true;
          gsap.to(obj, {
            n: value,
            duration: reduceMotion ? 0 : 1.6,
            ease: "power3.out",
            onUpdate: () => {
              el.textContent = Math.round(obj.n) + suffix;
            },
          });
        },
      });
    });

    return () => ctx.revert();
  }, [value, suffix]);

  return (
    <div className="flex flex-col items-center gap-1">
      <span ref={ref} className="text-5xl md:text-6xl font-bold text-white ref-kpi-num" style={{ fontFamily: "var(--font-heading)" }}>
        {"0" + suffix}
      </span>
      <p className="text-[#7AB8FF] text-sm tracking-widest uppercase">{label}</p>
    </div>
  );
}

function ReferenceProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.fromTo(
        ".ref-process-head > *",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "top 56%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".ref-kpi-block",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".ref-kpi-row",
            start: "top 86%",
            end: "top 60%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".ref-process-card",
        { y: 60, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".ref-process-grid",
            start: "top 82%",
            end: "top 42%",
            scrub: 1,
          },
        }
      );

      /* Animated connector line — fills left to right with scroll */
      gsap.fromTo(
        ".process-connector-fill",
        { width: 0 },
        {
          width: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".ref-process-grid",
            start: "top 82%",
            end: "center 40%",
            scrub: 1.2,
          },
        }
      );

      /* Step dots light up sequentially once in view */
      ScrollTrigger.create({
        trigger: ".ref-process-grid",
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.to(".process-step-dot", {
            borderColor: "#7AB8FF",
            backgroundColor: "#0C2040",
            duration: 0.4,
            stagger: { each: 0.28, from: "start" },
            ease: "power2.out",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-[#081022]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center ref-process-head">
          <p className="text-[#7AB8FF] text-sm tracking-[0.4em] uppercase">Metodo</p>
          <h3 className="mt-4 text-5xl md:text-6xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            Como llevamos tu proyecto
          </h3>
          <p className="mt-4 text-[#AEB9CF] text-lg max-w-2xl mx-auto">
            Un proceso claro, creativo y medible para pasar de una idea a un activo digital que venda.
          </p>
        </div>

        {/* KPI row */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-[#1A2442] pb-14 ref-kpi-row">
          {processKpis.map((kpi) => (
            <div key={kpi.label} className="ref-kpi-block text-center">
              <KpiCounter value={kpi.value} suffix={kpi.suffix} label={kpi.label} />
            </div>
          ))}
        </div>

        {/* Step connector — desktop only */}
        <div className="hidden lg:block relative mt-14 mb-0 h-5">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-[#1A2442]" style={{ top: "calc(50% - 0.5px)" }} />
          <div
            className="absolute left-0 h-px bg-gradient-to-r from-[#7AB8FF] to-[#3D7EFF] process-connector-fill"
            style={{ top: "calc(50% - 0.5px)", width: 0 }}
          />
          <div className="absolute top-0 bottom-0 left-0 right-0 flex justify-between items-center">
            {referenceProcessSteps.map((_, i) => (
              <div
                key={i}
                className="w-3.5 h-3.5 rounded-full border-2 bg-[#081022] process-step-dot"
                style={{ borderColor: "#1A2442" }}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 grid md:grid-cols-2 lg:grid-cols-4 gap-5 ref-process-grid">
          {referenceProcessSteps.map((step) => (
            <article key={step.id} className="ref-process-card rounded-xl border border-[#1A2442] bg-[#0A1226] p-6 relative overflow-hidden">
              <span className="text-[#7AB8FF44] text-6xl font-bold leading-none" style={{ fontFamily: "var(--font-heading)" }}>{step.id}</span>
              <h4 className="mt-6 text-2xl text-white font-semibold leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
                {step.title}
              </h4>
              <p className="mt-4 text-[#9AA6C1] text-base leading-relaxed">{step.desc}</p>
              <span className="absolute -right-12 -bottom-12 w-28 h-28 rounded-full blur-2xl" style={{ background: "#3D7EFF33" }} />
            </article>
          ))}
        </div>

        {/* KPIs animados */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-[#1A2442] pt-10">
          {[
            { target: 50,  suffix: "+",  label: "Proyectos entregados",   color: "#7AB8FF" },
            { target: 100, suffix: "%",  label: "Clientes satisfechos",   color: "#3D7EFF" },
            { target: 3,   suffix: "x",  label: "Más tráfico orgánico",   color: "#FFB800" },
            { target: 24,  suffix: "/7", label: "Soporte disponible",     color: "#20C997" },
          ].map((kpi) => (
            <motion.div
              key={kpi.label}
              className="text-center py-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-5xl font-bold tabular-nums" style={{ fontFamily: "var(--font-heading)", color: kpi.color }}>
                <CountUp target={kpi.target} suffix={kpi.suffix} />
              </div>
              <p className="mt-2 text-[#9AA6C1] text-sm">{kpi.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReferenceFaq() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState("");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.fromTo(
        ".ref-faq-head > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.09,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            end: "top 58%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".ref-faq-item",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.07,
          ease: "none",
          scrollTrigger: {
            trigger: ".ref-faq-list",
            start: "top 86%",
            end: "top 48%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-[#060D1C]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center ref-faq-head">
          <p className="text-[#7AB8FF] text-sm tracking-[0.4em] uppercase">FAQ</p>
          <h3 className="mt-4 text-5xl md:text-6xl text-white font-bold" style={{ fontFamily: "var(--font-heading)" }}>
            Preguntas frecuentes
          </h3>
          <p className="mt-4 text-[#9AA6C1] text-lg">Respuestas rapidas para tomar decisiones con claridad.</p>
        </div>

        {/* Buscador rápido */}
        <div className="mt-8 relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7AB8FF] pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpenIndex(-1); }}
            placeholder="Buscar pregunta..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#091126] border border-[#1A2442] text-white placeholder-[#4A5568] text-sm focus:outline-none focus:border-[#7AB8FF55] transition-colors"
            aria-label="Buscar en preguntas frecuentes"
          />
        </div>

        <div className="mt-5 space-y-4 ref-faq-list">
          {referenceFaqItems
            .filter((item) =>
              query.trim() === "" ||
              item.q.toLowerCase().includes(query.toLowerCase()) ||
              item.a.toLowerCase().includes(query.toLowerCase())
            )
            .map((item, idx) => (
            <div key={item.q} className="ref-faq-item rounded-xl border border-[#1A2442] bg-[#091126] overflow-hidden">
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                onClick={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
                aria-expanded={openIndex === idx}
              >
                <span className="text-white text-xl font-medium" style={{ fontFamily: "var(--font-heading)" }}>{item.q}</span>
                <span className={`text-[#7AB8FF] text-2xl transition-transform ${openIndex === idx ? "rotate-45" : "rotate-0"}`}>+</span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-[#A8B3CB] text-base leading-relaxed">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          {referenceFaqItems.filter((item) =>
            query.trim() === "" ||
            item.q.toLowerCase().includes(query.toLowerCase()) ||
            item.a.toLowerCase().includes(query.toLowerCase())
          ).length === 0 && (
            <p className="text-center text-[#4A5568] py-8 text-sm">Sin resultados para &ldquo;<span className="text-[#7AB8FF]">{query}</span>&rdquo;</p>
          )}
        </div>

        <div className="mt-12 rounded-2xl border border-[#7AB8FF44] bg-[#0A172E] p-8 md:p-10 flex flex-col md:flex-row gap-5 md:items-center md:justify-between">
          <div>
            <p className="text-[#7AB8FF] text-xs tracking-[0.35em] uppercase">Siguiente paso</p>
            <p className="mt-3 text-3xl text-white font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
              Agenda una reunion y empecemos hoy.
            </p>
          </div>
          <a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20coordinar%20una%20reunion."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-white font-semibold"
            style={{ background: "linear-gradient(120deg, #3D7EFF, #7AB8FF)", minWidth: 240 }}
          >
            Coordinar reunion <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ReferenceProjectsWall() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const getMonogram = function (name: string) {
    const words = name.split(" ").filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;
      const cleanupFns: Array<() => void> = [];

      gsap.fromTo(
        ".ref-logo-card",
        { scale: 0.88, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: { each: 0.04, from: "center" },
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            end: "top 52%",
            scrub: 1,
          },
        }
      );

      const logoCards = gsap.utils.toArray<HTMLElement>(".ref-logo-card");
      logoCards.forEach((card) => {
        const logoLayer = card.querySelector<HTMLElement>(".ref-logo-layer");
        const nameLayer = card.querySelector<HTMLElement>(".ref-name-layer");
        const nameChars = card.querySelectorAll<HTMLElement>(".ref-name-char");
        const scanLine = card.querySelector<HTMLElement>(".ref-scan-line");

        gsap.set(nameLayer, { y: 16, opacity: 0, filter: "blur(8px)" });
        gsap.set(nameChars, { y: 12, opacity: 0, filter: "blur(4px)" });
        gsap.set(scanLine, { xPercent: -140, opacity: 0 });

        const hoverTl = gsap.timeline({ paused: true, defaults: { duration: 0.35, ease: "power3.out" } });
        hoverTl
          .to(card, { scale: 1.03, borderColor: "#7AB8FF66", boxShadow: "0 0 0 1px rgba(126,231,207,0.25) inset" }, 0)
          .to(logoLayer, { y: -14, opacity: 0, filter: "blur(6px)" }, 0)
          .to(nameLayer, { y: 0, opacity: 1, filter: "blur(0px)" }, 0.08);
        hoverTl.fromTo(
          nameChars,
          { y: 14, opacity: 0, filter: "blur(5px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.02, duration: 0.28, ease: "power3.out" },
          0.1
        );
        hoverTl.to(scanLine, { xPercent: 140, opacity: 1, duration: 0.55, ease: "power2.out" }, 0.02);
        hoverTl.to(scanLine, { opacity: 0, duration: 0.2, ease: "none" }, 0.42);

        const onEnter = function () { hoverTl.play(); };
        const onLeave = function () { hoverTl.reverse(); };

        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        cleanupFns.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
          hoverTl.kill();
        });
      });

      return () => {
        cleanupFns.forEach((fn) => fn());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="proyectos" ref={sectionRef} className="py-24 px-6 bg-[#070E1C]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.7fr_1.3fr] gap-10 items-start">
        <div className="lg:sticky lg:top-32 ref-wall-title">
          <p className="text-[#7AB8FF] text-sm tracking-[0.45em] uppercase">Proyectos</p>
          <h3 className="mt-4 text-5xl md:text-6xl text-white font-bold leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            Se parte de nuestro muro de proyectos!
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {referenceLogos.map((logo) => (
            <div key={logo} className="h-28 md:h-32 rounded-xl border border-[#1A233D] bg-[#060D1A] flex items-center justify-center text-center px-3 ref-logo-card relative overflow-hidden">
              <span className="ref-scan-line absolute inset-y-0 -left-1/4 w-1/3 bg-gradient-to-r from-transparent via-[#7AB8FF88] to-transparent blur-md pointer-events-none" />
              <span className="ref-logo-layer text-white/70 text-3xl tracking-[0.16em] font-semibold" style={{ fontFamily: "var(--font-heading)" }}>{getMonogram(logo)}</span>
              <span className="ref-name-layer absolute inset-0 flex items-center justify-center text-white/90 text-xl tracking-[0.08em] font-semibold" style={{ fontFamily: "var(--font-heading)" }}>
                {logo.split("").map((char, idx) => (
                  <span key={`${logo}-${idx}`} className="ref-name-char inline-block whitespace-pre">{char}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── MarqueeTextBanner ─────────────────────────── */

function MarqueeTextBanner() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Row 1 → moves left (0 → -50%); Row 2 → moves right (-50% → 0%)
    // Content is doubled so both loops are visually seamless
    const tl1 = gsap.fromTo(row1Ref.current, { x: "0%" },   { x: "-50%", duration: 25, ease: "none", repeat: -1 });
    const tl2 = gsap.fromTo(row2Ref.current, { x: "-50%" }, { x: "0%",   duration: 30, ease: "none", repeat: -1 });
    return () => { tl1.kill(); tl2.kill(); };
  }, []);

  const words1 = ["DISEÑO WEB", "·", "BRANDING", "·", "SEO", "·", "ECOMMERCE", "·", "MOTION", "·", "SISTEMAS", "·"];
  const words2 = ["RESULTADOS REALES", "·", "ESTRATEGIA", "·", "CREATIVIDAD", "·", "IMPACTO DIGITAL", "·", "CONVERSIÓN", "·"];
  const repeat1 = [...words1, ...words1];
  const repeat2 = [...words2, ...words2];

  return (
    <section className="py-10 overflow-hidden select-none" aria-hidden="true">
      <div className="overflow-hidden mb-3">
        <div ref={row1Ref} className="flex whitespace-nowrap will-change-transform" style={{ width: "200%" }}>
          {repeat1.map((w, i) => (
            <span
              key={i}
              className="text-[clamp(2.2rem,5vw,4rem)] font-black tracking-tight mr-6 shrink-0"
              style={
                w === "·"
                  ? { color: "#3D7EFF", fontWeight: 900 }
                  : {
                      WebkitTextStroke: "1.5px #3D7EFF",
                      WebkitTextFillColor: "transparent",
                      color: "transparent",
                      fontFamily: "var(--font-heading)",
                    }
              }
            >
              {w}
            </span>
          ))}
        </div>
      </div>
      <div className="overflow-hidden">
        <div ref={row2Ref} className="flex whitespace-nowrap will-change-transform" style={{ width: "200%" }}>
          {repeat2.map((w, i) => (
            <span
              key={i}
              className="text-[clamp(1.6rem,3.5vw,3rem)] font-bold tracking-tight mr-6 shrink-0"
              style={
                w === "·"
                  ? { color: "#7AB8FF", fontWeight: 900 }
                  : { color: "#ffffff26", fontFamily: "var(--font-heading)" }
              }
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── HorizontalScrollSection ─────────────────────────── */

function HorizontalScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const totalWidth = trackRef.current!.scrollWidth - sectionRef.current!.offsetWidth;

      gsap.to(trackRef.current, {
        x: () => `-${totalWidth}px`,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden relative bg-[#06080F]">
      <div className="px-6 pt-20 pb-8 max-w-6xl mx-auto">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#3D7EFF] mb-3">Nuestros Servicios</p>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black text-white leading-[1.05]" style={{ fontFamily: "var(--font-heading)" }}>
          Todo lo que<br />
          <span style={{ WebkitTextStroke: "1.5px #3D7EFF", WebkitTextFillColor: "transparent", color: "transparent" }}>
            necesitás
          </span>
        </h2>
      </div>
      <div ref={trackRef} className="flex gap-5 px-6 pb-16 will-change-transform" style={{ width: "max-content" }}>
        {horizontalCards.map((card, i) => (
          <div
            key={i}
            className="relative shrink-0 w-[clamp(260px,28vw,340px)] h-[420px] rounded-3xl flex flex-col justify-between p-8 overflow-hidden border border-[#141C35] hover:border-opacity-60 transition-all duration-500 group"
            style={{ background: "linear-gradient(160deg, #0A0E1A 0%, #06080F 100%)" }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
              style={{ background: `radial-gradient(circle 280px at 50% 0%, ${card.accent}18, transparent 70%)` }}
            />
            <div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `${card.accent}15`, border: `1px solid ${card.accent}30` }}
              >
                <card.icon size={22} color={card.accent} strokeWidth={1.6} />
              </div>
              <span className="text-[0.65rem] font-bold tracking-[0.25em] uppercase mb-2 block" style={{ color: card.accent }}>
                {card.num}
              </span>
              <h3 className="text-xl font-black text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
                {card.title}
              </h3>
              <p className="text-[#7B8BA8] text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
        <div
          className="relative shrink-0 w-[clamp(260px,28vw,340px)] h-[420px] rounded-3xl flex flex-col items-center justify-center p-8 overflow-hidden border border-[#3D7EFF44]"
          style={{ background: "linear-gradient(160deg, #0A1428, #06080F)" }}
        >
          <div className="text-center">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 mx-auto" style={{ background: "#3D7EFF18", border: "1px solid #3D7EFF30" }}>
              <Sparkles size={22} color="#3D7EFF" strokeWidth={1.6} />
            </div>
            <h3 className="text-xl font-black text-white mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              ¿Tenés un proyecto?
            </h3>
            <p className="text-[#7B8BA8] text-sm mb-6 leading-relaxed">
              Contanos tu idea y armamos una propuesta a medida.
            </p>
            <a
              href="https://wa.me/5491160148890?text=Hola!%20Quiero%20cotizar%20un%20proyecto."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #3D7EFF, #7AB8FF)" }}
            >
              Empezar <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── MaskRevealSection ─────────────────────────── */

function MaskRevealSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wordsRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current || !wordsRef.current) return;

    const ctx = gsap.context(() => {
      const wordEls = wordsRef.current!.querySelectorAll<HTMLElement>(".mask-word-inner");

      gsap.fromTo(
        wordEls,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 25%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        sectionRef.current!.querySelector(".mask-label"),
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headline = "TRANSFORMAMOS IDEAS EN PRODUCTOS DIGITALES QUE GENERAN RESULTADOS REALES";
  const words = headline.split(" ");

  return (
    <section ref={sectionRef} className="relative py-28 px-6 overflow-hidden bg-[#06080F]">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, #3D7EFF0D, transparent 70%)" }}
      />
      <div className="max-w-6xl mx-auto">
        <p className="mask-label text-xs font-semibold tracking-[0.3em] uppercase text-[#3D7EFF] mb-10 opacity-0">
          Nuestra Promesa
        </p>
        <div ref={wordsRef} className="flex flex-wrap gap-x-[0.35em] gap-y-2">
          {words.map((word, i) => (
            <span key={i} className="mask-word overflow-hidden inline-block">
              <span
                className="mask-word-inner inline-block text-[clamp(1.9rem,4.5vw,4rem)] font-black leading-[1.1] tracking-[-0.02em]"
                style={{
                  fontFamily: "var(--font-heading)",
                  color:
                    ["IDEAS", "DIGITALES", "REALES"].includes(word)
                      ? "#3D7EFF"
                      : "#EEF2FF",
                  clipPath: "inset(0 100% 0 0)",
                }}
              >
                {word}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── InstagramSection ─────────────────────────── */

function InstagramSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".ig-card", {
        y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".ig-card", start: "top 82%", toggleActions: "play none none reverse" },
      });
      gsap.from(".ig-feature-row", {
        x: 28, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".ig-feature-row", start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const igFeatures = [
    "Casos reales y lanzamientos",
    "Ideas para vender más online",
    "Contacto directo por mensaje",
  ];

  return (
    <section ref={sectionRef} className="py-16 px-6 bg-[#06080F]">
      <div className="max-w-5xl mx-auto">
        <div className="ig-card rounded-3xl border border-[#141C35] bg-[#0A0E1A] p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 80% at 90% 50%, #3D7EFF08, transparent 70%)" }} />
          <div className="relative">
            <p className="text-xs font-bold tracking-[0.35em] uppercase text-[#3D7EFF] mb-4">Instagram</p>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Seguinos y mirá<br />trabajos reales
            </h2>
            <p className="text-[#7B8BA8] text-sm leading-relaxed mb-8 max-w-sm">
              En Instagram compartimos avances, proyectos publicados, ideas para negocios y novedades de SaturnoPixel.
            </p>
            <motion.a
              href="https://instagram.com/saturnopixel"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-semibold text-white text-sm group relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #3D7EFF 0%, #7AB8FF 100%)" }}
              whileHover={{ boxShadow: "0 0 28px rgba(61,126,255,0.45)", scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] pointer-events-none" style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.2) 50%, transparent 65%)", transition: "transform 0.6s ease" }} />
              <Camera size={16} />
              Ver Instagram
            </motion.a>
          </div>
          <div className="relative flex flex-col gap-3">
            {igFeatures.map((text, i) => (
              <div key={i} className="ig-feature-row flex items-center gap-4 p-4 rounded-2xl border border-[#141C35] bg-[#060C1A] group hover:border-[#3D7EFF33] transition-colors duration-300">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-[#3D7EFF18]" style={{ background: "#3D7EFF10", border: "1px solid #3D7EFF25" }}>
                  <Camera size={17} color="#7AB8FF" strokeWidth={1.6} />
                </div>
                <span className="text-white text-sm font-medium">{text}</span>
                <ChevronRight size={14} className="ml-auto text-[#3D4A6A] group-hover:text-[#3D7EFF] transition-colors duration-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── AIAgentsSection ─────────────────────────── */

function AIAgentsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let step = 0;
    let timer: ReturnType<typeof setTimeout>;

    const advance = () => {
      if (step < chatConversation.length) {
        if (chatConversation[step].from === "bot") {
          setTyping(true);
          timer = setTimeout(() => {
            setTyping(false);
            step++;
            setVisibleMessages(step);
            timer = setTimeout(advance, 1400);
          }, 1200);
        } else {
          step++;
          setVisibleMessages(step);
          timer = setTimeout(advance, 900);
        }
      } else {
        timer = setTimeout(() => { step = 0; setVisibleMessages(0); setTyping(false); timer = setTimeout(advance, 600); }, 3500);
      }
    };

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 70%",
      once: true,
      onEnter: () => { timer = setTimeout(advance, 600); },
    });

    return () => { clearTimeout(timer); st.kill(); };
  }, []);

  return (
    <section ref={sectionRef} id="agentes-ia" className="py-24 px-6 bg-[#070E1C]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-[0.35em] uppercase text-[#3D7EFF] mb-4">Inteligencia Artificial</p>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black text-white leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            Agentes de IA para<br />tu negocio
          </h2>
          <p className="text-[#7B8BA8] mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Un chatbot entrenado con la información de tu negocio. Responde, filtra y convierte clientes mientras vos dormís.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-4">
            {aiFeatures.map((f, i) => (
              <motion.div
                key={i}
                className="p-5 rounded-2xl border border-[#141C35] bg-[#0A0E1A] group hover:border-[#3D7EFF33] transition-colors duration-300"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "#3D7EFF14", border: "1px solid #3D7EFF28" }}>
                  <f.icon size={18} color="#7AB8FF" strokeWidth={1.6} />
                </div>
                <h3 className="text-white font-bold text-sm mb-2" style={{ fontFamily: "var(--font-heading)" }}>{f.title}</h3>
                <p className="text-[#7B8BA8] text-xs leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Chat demo */}
          <motion.div
            className="rounded-3xl border border-[#1A2442] bg-[#0A0E1A] p-5 flex flex-col gap-3 min-h-[320px]"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 pb-3 border-b border-[#141C35]">
              <div className="w-9 h-9 rounded-xl bg-[#3D7EFF18] border border-[#3D7EFF30] flex items-center justify-center">
                <Bot size={16} color="#7AB8FF" strokeWidth={1.6} />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">Asistente IA</p>
                <p className="text-[0.65rem] text-[#22C55E] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] inline-block" />
                  En línea
                </p>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-2.5 justify-end overflow-hidden">
              <AnimatePresence>
                {chatConversation.slice(0, visibleMessages).map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                    initial={{ opacity: 0, y: 12, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    <div
                      className="max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed"
                      style={
                        msg.from === "user"
                          ? { background: "linear-gradient(135deg, #3D7EFF, #1A54CC)", color: "#fff", borderBottomRightRadius: "4px" }
                          : { background: "#141C35", color: "#CBD5E1", borderBottomLeftRadius: "4px" }
                      }
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
                {typing && (
                  <motion.div key="typing" className="flex justify-start" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <div className="bg-[#141C35] rounded-2xl rounded-bl-[4px] px-4 py-3 flex gap-1.5 items-center">
                      {[0, 1, 2].map((d) => (
                        <motion.span key={d} className="w-1.5 h-1.5 rounded-full bg-[#7AB8FF]"
                          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.2 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <div className="text-center mt-14">
          <motion.a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20un%20agente%20IA%20para%20mi%20negocio."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-white text-base relative overflow-hidden group"
            style={{ background: "linear-gradient(135deg, #3D7EFF 0%, #1A54CC 100%)" }}
            whileHover={{ boxShadow: "0 0 40px rgba(61,126,255,0.5)", scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] pointer-events-none" style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)", transition: "transform 0.65s ease" }} />
            <Bot size={18} />
            Quiero mi agente IA
          </motion.a>
          <p className="text-[#4A5568] text-xs mt-3">Consultá precio según el alcance del proyecto</p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── PricingSection ─────────────────────────── */

function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".pricing-card", {
        y: 48, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 72%", toggleActions: "play none none reverse" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="precios" className="py-24 px-6 bg-[#06080F]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-[0.35em] uppercase text-[#3D7EFF] mb-4">Precios</p>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-black text-white leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            ¿Cuánto cuesta<br />tu próxima web?
          </h2>
          <p className="text-[#7B8BA8] mt-4 max-w-md mx-auto text-sm leading-relaxed">
            Precios claros, sin vueltas. Sabés lo que incluye cada proyecto antes de arrancar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              className={`pricing-card relative rounded-3xl border flex flex-col h-full ${
                plan.featured
                  ? "border-[#3D7EFF55] shadow-[0_0_60px_-10px_#3D7EFF33]"
                  : "border-[#141C35]"
              }`}
              style={{ background: plan.featured ? "linear-gradient(160deg, #0D1628, #060C1E)" : "#0A0E1A" }}
              whileHover={plan.featured ? {} : { borderColor: "#3D7EFF33", transition: { duration: 0.3 } }}
            >
              {/* ── Inner wrapper con padding ── */}
              <div className="flex flex-col flex-1 p-7">

                {/* Badges — altura fija 36px */}
                <div className="flex flex-wrap gap-2 h-9 items-center mb-5">
                  {plan.badge && plan.badge !== "Más elegido" && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase bg-[#FF3B5C22] text-[#FF5C75] border border-[#FF3B5C33]">
                      <Flame size={10} />
                      {plan.badge}
                    </span>
                  )}
                  {plan.badge === "Más elegido" && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase bg-[#3D7EFF] text-white">
                      <Star size={10} />
                      Más elegido
                    </span>
                  )}
                  {plan.badge2 && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase bg-[#FF3B5C22] text-[#FF5C75] border border-[#FF3B5C33]">
                      <Flame size={10} />
                      {plan.badge2}
                    </span>
                  )}
                </div>

                {/* Category */}
                <p className="text-[0.65rem] font-bold tracking-[0.28em] uppercase text-[#3D7EFF] mb-4">{plan.category}</p>

                {/* Price block — altura fija 88px, siempre ocupa lo mismo */}
                <div className="h-[88px] flex flex-col justify-end mb-5">
                  {plan.originalPrice && (
                    <p className="text-[#4A5568] line-through text-sm mb-1">{plan.originalPrice} USD</p>
                  )}
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className="font-black leading-none"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: plan.price === "A medida" ? "2.8rem" : "3.2rem",
                        color: plan.price === "A medida" ? "#EEF2FF" : "#FF3B5C",
                      }}
                    >
                      {plan.price}
                    </span>
                    {plan.currency && <span className="text-[#7B8BA8] text-sm">{plan.currency}</span>}
                  </div>
                </div>

                {/* Desc — altura mínima 72px para que features empiecen igual */}
                <p className="text-[#7B8BA8] text-sm leading-relaxed min-h-[72px] mb-5">{plan.desc}</p>

                {/* Features — crece para llenar el espacio disponible */}
                <ul className="flex flex-col gap-2.5 flex-1 mb-6">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                      <Check size={14} className="shrink-0 mt-0.5" style={{ color: "#3D7EFF" }} strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA — siempre pegado al fondo */}
                <motion.a
                  href="https://wa.me/5491160148890?text=Hola!%20Me%20interesa%20un%20plan."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200"
                  style={
                    plan.featured
                      ? { background: "linear-gradient(135deg, #3D7EFF, #1A54CC)", color: "#fff" }
                      : { background: "transparent", border: "1px solid #1A2442", color: "#CBD5E1" }
                  }
                  whileHover={
                    plan.featured
                      ? { boxShadow: "0 0 28px rgba(61,126,255,0.4)", scale: 1.01 }
                      : { borderColor: "#3D7EFF44", color: "#fff", scale: 1.01 }
                  }
                  whileTap={{ scale: 0.97 }}
                >
                  {plan.cta}
                  <ArrowRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-[#4A5568] text-xs mt-8">
          Precios en USD · Transferencias en ARS al cambio del día · Pago en cuotas disponible
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────── Footer ─────────────────────────── */

function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!footerRef.current) return;
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;
      gsap.from(".footer-row", {
        y: 22,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: { trigger: footerRef.current, start: "top 96%", once: true },
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="border-t border-[#141C35] py-10 px-6" style={{ background: "#06080F" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 footer-row">
          <motion.div whileHover={{ scale: 1.03 }}>
            <SaturnoLogo size={34} showText={true} textSize="text-lg" />
          </motion.div>

          <nav aria-label="Links del footer">
            <ul className="flex flex-wrap justify-center gap-6" role="list">
              {[
                { href: "#inicio",    label: "Inicio"    },
                { href: "#nosotros",  label: "Nosotros"  },
                { href: "#servicios", label: "Servicios" },
                { href: "#proyectos", label: "Proyectos" },
                { href: "#contacto",  label: "Contacto"  },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-[#8892A4] hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://www.instagram.com/martindivv/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#141C35] text-[#8892A4] hover:text-white hover:border-[#3D7EFF44] transition-colors"
              whileHover={{ scale: 1.1, y: -2 }}
              aria-label="Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#141C35] text-[#8892A4] hover:text-white hover:border-[#3D7EFF44] transition-colors"
              whileHover={{ scale: 1.1, y: -2 }}
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </motion.a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#141C35] flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[#8892A4] footer-row">
          <span>© 2025, SATURNO PIXEL — Todos los derechos reservados</span>
          <div className="flex items-center gap-4">
            <a href="mailto:saturnopixel@gmail.com" className="hover:text-white transition-colors">saturnopixel@gmail.com</a>
            <span>·</span>
            <a href="https://wa.me/5491160148890" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">+54 9 11 6014-8890</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────── Sticky Lateral CTA ─────────────────────────── */

function StickySideCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      setVisible(ratio >= 0.35);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed right-4 bottom-24 z-[95]"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 60, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 26 }}
        >
          <motion.a
            href="https://wa.me/5491160148890?text=Hola!%20Quiero%20cotizar%20una%20web."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white shadow-2xl"
            style={{ background: "linear-gradient(160deg, #3D7EFF, #1A54CC)" }}
            whileHover={{ scale: 1.04, boxShadow: "0 0 40px #3D7EFF50" }}
            whileTap={{ scale: 0.96 }}
            aria-label="Cotizar proyecto por WhatsApp"
          >
            <MessageCircle size={18} />
            <span className="text-xs font-semibold tracking-widest uppercase">
              Cotizá gratis
            </span>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────── Sticky CTA ─────────────────────────── */

function StickyCta() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = function () {
      const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setVisible(scrolled >= 0.7);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        right: "1.5rem",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 90,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "0.75rem",
        pointerEvents: visible ? "auto" : "none",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease",
      }}
    >
      <a
        href="https://wa.me/5491160148890?text=Hola!%20Quiero%20arrancar%20un%20proyecto."
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: hovered ? "0.75rem 1.25rem" : "0.75rem",
          borderRadius: "9999px",
          background: "linear-gradient(135deg, #3D7EFF, #7AB8FF)",
          color: "#fff",
          fontWeight: 700,
          fontSize: "0.875rem",
          letterSpacing: "0.04em",
          boxShadow: "0 8px 32px #3D7EFF55",
          transition: "padding 0.3s ease, box-shadow 0.3s ease",
          whiteSpace: "nowrap",
          overflow: "hidden",
          maxWidth: hovered ? "220px" : "48px",
          textDecoration: "none",
        }}
        aria-label="Empezar proyecto"
      >
        <span style={{ flexShrink: 0, display: "flex" }}>
          <ArrowRight size={18} />
        </span>
        <span style={{
          opacity: hovered ? 1 : 0,
          maxWidth: hovered ? "160px" : "0px",
          overflow: "hidden",
          transition: "opacity 0.25s ease 0.05s, max-width 0.3s ease",
          display: "inline-block",
          whiteSpace: "nowrap",
        }}>
          Empezar proyecto
        </span>
      </a>
    </div>
  );
}

/* ─────────────────────────── Page ─────────────────────────── */

export default function SaturnoPage() {
  return (
    <>
      <LoaderCurtain />
      <Navbar />
      <div className="scene-section"><ReferenceHero /></div>
      <MarqueeTextBanner />
      <div className="scene-section"><ReferenceAbout /></div>
      <BentoFeatures />
      <div className="scene-section"><ReferenceServices /></div>
      <HorizontalScrollSection />
      <AIAgentsSection />
      <div className="scene-section"><ReferenceTestimonials /></div>
      <MaskRevealSection />
      <div className="scene-section"><ReferenceProcess /></div>
      <StickyPortfolio />
      <div className="scene-section"><ReferenceProjectsWall /></div>
      <InstagramSection />
      <PricingSection />
      <div className="scene-section"><ReferenceFaq /></div>
      <div className="scene-section"><Contact /></div>
      <Footer />
      <FloatingWhatsApp />
      <StickySideCTA />
    </>
  );
}



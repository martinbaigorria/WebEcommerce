# SaturnoPixel Landing Page - Guía Completa

## 📋 Descripción General

Landing page moderna y animada para agencia de desarrollo web. Diseño premium con animaciones Framer Motion, tema oscuro, y secciones optimizadas para conversión.

**Características principales:**
- Navbar con scroll dinámico + menú móvil
- Hero con typewriter, particles y efectos mouse
- 6 servicios con cards tilt
- Portfolio sticky con scroll progresivo (3 proyectos)
- Pricing con descuentos en vivo
- Sección AI Agents/Chatbot
- Testimonios animados
- FAQ desplegable
- WhatsApp flotante
- Footer con links

---

## 🛠️ Stack Tecnológico

```
Frontend:
- Next.js 14+ (App Router, SSR)
- React 18+
- TypeScript
- Tailwind CSS (estilos)
- Framer Motion (animaciones)
- Lucide React (iconos)

Hosting:
- Vercel (deploy automático)

Herramientas:
- Claude Code (desarrollo)
- Git + GitHub (versionado)
```

---

## 📁 Estructura del Proyecto

```
site/
├── src/
│   ├── components/
│   │   └── SaturnoPage.tsx (ARCHIVO PRINCIPAL - todo el código)
│   ├── app/
│   │   └── page.tsx (referencia al componente)
│   └── globals.css (estilos globales + fuentes)
├── public/ (imágenes, favicons)
├── package.json
└── tailwind.config.ts
```

**IMPORTANTE:** Todo está en UN SOLO ARCHIVO: `SaturnoPage.tsx` (1600+ líneas)

---

## 🚀 Clonar para Otro Negocio

### Paso 1: Clonar el repositorio
```bash
git clone https://github.com/martinbaigorria/landingstpxsclaude.git
cd landingstpxsclaude
cd site
npm install
```

### Paso 2: Cambiar datos de la empresa

**En `SaturnoPage.tsx`, busca y reemplaza:**

1. **Nombre/branding (línea ~273)**
   ```tsx
   <span style={{ color: "#3D7EFF" }}>NombreEmpresa</span>
   <span className="text-white">Servicio</span>
   ```

2. **WhatsApp (múltiples ubicaciones)**
   - Busca: `wa.me/549XXXXXXXXXX`
   - Reemplaza con tu número

3. **Email (línea ~988)**
   - Busca: `saturnopixel@gmail.com`
   - Reemplaza

4. **Array `services` (línea ~206)**
   - Edita títulos, descripciones, iconos
   - Puedes cambiar iconos importando de lucide-react

5. **Array `plans` (línea ~1203)**
   - Edita nombres, precios, características
   - `originalPrice` para mostrar descuentos

6. **Array `testimonials` (línea ~228)**
   - Reemplaza con testimonios reales
   - Cambia nombres, roles

7. **Array `projects` (línea ~998)**
   - Edita títulos, descripciones, URLs
   - Cambiar colores `accent`

8. **Array `techStack` (línea ~234)**
   - Tecnologías que usas

9. **Array `steps` (línea ~221)**
   - Proceso de trabajo

10. **Array `faqs` (línea ~1393)**
    - Preguntas frecuentes

### Paso 3: Personalizar colores

**Color principal:** `#3D7EFF` (azul)
- Busca y reemplaza por tu color brand
- Alternativa oscura: `#7AB8FF`

**Sección AI:** `#7C3AED` (púrpura) - puedes cambiar

**Tema oscuro:**
```
Fondo: #06080F, #070710, #0A0E1A
Bordes: #141C35
Texto secundario: #8892A4
```

### Paso 4: Actualizar SEO

En `app/page.tsx` (o donde uses el componente):
```tsx
export const metadata = {
  title: "Tu Empresa - Desarrollo Web",
  description: "Tu descripción aquí",
};
```

### Paso 5: Cambiar logo

En función `SaturnoLogo` (línea ~189):
- Reemplaza SVG con tu logo
- O usa una imagen: `<img src="/logo.svg" />`

### Paso 6: Deploy en Vercel

```bash
# Opción 1: Desde CLI
npm install -g vercel
vercel --prod

# Opción 2: Conectar GitHub
# 1. Push a tu repo
# 2. Ve a vercel.com
# 3. Conecta tu repo
# 4. Deploy automático
```

---

## 🎨 Secciones Principales

### Hero
- Typewriter con texto
- Partículas flotantes
- Efectos mouse parallax
- Stats con contador animado

### Services (6 cards)
- Cards con efecto tilt
- Iconos de lucide
- Hover effects

### Portfolio (Sticky Scroll)
- 3 proyectos
- Scroll progresivo
- Mock browser UI

### Pricing
- 3 planes
- Descuentos con tachar
- Badge "Más elegido"

### AI Agents
- 4 features con iconos
- Chat demo con mensajes
- Animaciones sincronizadas

### FAQ
- Acordeón colapsable
- Animaciones smooth

---

## 🔧 Customización Rápida

**Cambiar duración de animaciones:**
Busca `transition={{ duration: X }}`

**Cambiar velocidad scrolls:**
- Marquee: `duration: 20`
- Sticky portfolio: `offset: ["start start", "end end"]`

**Cambiar gaps/espacios:**
Modifica `gap-X` en className (Tailwind)

**Agregar nueva sección:**
1. Crea función `function MiSeccion() { ... }`
2. Agrega en export default dentro de `<main>`
3. Agrega link en navbar array `links`

---

## 📊 Datos Editables

| Sección | Array | Línea |
|---------|-------|-------|
| Servicios | `services` | 206 |
| Testimonios | `testimonials` | 228 |
| Proceso | `steps` | 221 |
| Razones | `reasons` | 215 |
| Tech Stack | `techStack` | 234 |
| Planes | `plans` | 1203 |
| Proyectos | `projects` | 998 |
| FAQ | `faqs` | 1393 |
| Features IA | `agentFeatures` | ~1375 |

---

## 🎯 Tips de Conversión

1. **WhatsApp directo:** Los botones van al chat
2. **Pricing con oferta:** Destaca el plan más elegido
3. **Testimonios reales:** Aumentan credibilidad
4. **Portfolio visible:** Muestra trabajos anteriores
5. **CTA claro:** "Hablemos" es mejor que "Contacto"

---

## 📱 Responsive

✅ Mobile (sm: 640px)
✅ Tablet (md: 768px)
✅ Desktop (lg: 1024px)

Usa `hidden md:block` para ocultar en móvil
Usa `flex flex-col sm:flex-row` para dirección

---

## ⚡ Performance

- Animaciones solo en viewport (IntersectionObserver)
- Componentes memoizados
- Lazy loading de imágenes
- Vercel CDN automático

---

## 🚦 Checklist Pre-Deploy

- [ ] WhatsApp actualizado
- [ ] Email actualizado
- [ ] Servicios/planes editados
- [ ] Testimonios reales
- [ ] Logo cambiadoColores personalizados
- [ ] SEO metadata actualizado
- [ ] Nombres de proyecto en portfolio
- [ ] Links a URLs reales
- [ ] FAQ con tus preguntas
- [ ] Test en móvil

---

## 🆘 Soporte

- Framer Motion: https://www.framer.com/motion/
- Tailwind: https://tailwindcss.com/docs
- Next.js: https://nextjs.org/docs
- Lucide Icons: https://lucide.dev/

---

**Versión:** 1.0
**Última actualización:** 2026-03-31

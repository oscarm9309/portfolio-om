# Portfolio de Oscar Andres Melo Oliveros

## 📋 Descripción del Proyecto

Portfolio profesional desarrollado con **Astro** y **Tailwind CSS**, diseñado para mostrar el perfil profesional de un Desarrollador Full Stack. El proyecto es un sitio web estático (SSG) con alto rendimiento, completamente responsive y con soporte para modo oscuro/claro.

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Astro** | 5.x | Framework principal para generación estática |
| **Tailwind CSS** | 3.x | Framework de estilos utility-first |
| **TypeScript** | - | Tipado opcional (usado en algunos archivos) |
| **Sharp** | - | Optimización de imágenes |
| **Vercel/Netlify** | - | Despliegue (recomendado) |

### Dependencies principales
```json
{
  "astro": "^5.0.0",
  "@astrojs/tailwind": "latest",
  "tailwindcss": "latest",
  "sharp": "latest"
}
```

---

## 📁 Estructura del Proyecto

```
app-prueba-open-code/
├── public/
│   ├── files/
│   │   ├── FOTO.jpg          # Foto de perfil optimizada
│   │   └── HV - OSCAR MELO.pdf # CV descargable
│   └── favicon.svg           # Favicon personalizado
├── src/
│   ├── components/
│   │   ├── Header.astro       # Navegación fija + menú móvil
│   │   ├── Hero.astro        # Sección principal con foto
│   │   ├── Stats.astro       # Estadísticas del perfil
│   │   ├── About.astro       # Información personal
│   │   ├── Experience.astro  # Timeline de experiencia laboral
│   │   ├── Projects.astro    # Portafolio de proyectos
│   │   ├── Skills.astro      # Habilidades técnicas
│   │   ├── Blog.astro        # Artículos del blog
│   │   ├── Testimonials.astro # Recomendaciones
│   │   ├── Contact.astro     # Información de contacto
│   │   ├── Footer.astro      # Pie de página
│   │   └── ThemeToggle.astro # Botón cambio tema claro/oscuro
│   ├── data/
│   │   └── profile.json     # Datos centrales del perfil
│   ├── layouts/
│   │   └── Layout.astro      # Plantilla base + animaciones
│   ├── pages/
│   │   └── index.astro       # Página principal
│   └── styles/               # (No usado - Tailwind代替)
├── scripts/
│   └── optimize-image.mjs    # Script para optimizar imágenes
├── astro.config.mjs          # Configuración de Astro
├── tailwind.config.mjs       # Configuración de Tailwind
├── tsconfig.json             # Configuración de TypeScript
└── package.json              # Dependencias del proyecto
```

---

## 📄 Explicación de Archivos

### 🔧 Configuración Principal

#### `astro.config.mjs`
Configuración base de Astro con integración de Tailwind CSS.
```javascript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
});
```

#### `tailwind.config.mjs`
Configuración de Tailwind con:
- Soporte para modo oscuro (`darkMode: 'class'`)
- Paletas de colores personalizadas
- Configuración de fuentes

#### `package.json`
Define las dependencias y scripts:
- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Genera archivos estáticos
- `npm run preview` - Previsualiza el build

---

### 📦 Componentes

#### `src/layouts/Layout.astro`
**Función**: Plantilla base del sitio web.

**Lógica**:
- Define el HTML base con soporte para idioma español
- Carga fuentes de Google (Inter)
- Inicializa el tema oscuro por defecto
- Maneja la persistencia del tema en localStorage
- Incluye script para animaciones Intersection Observer
- Define estilos globales CSS (fuente, animaciones)

**Elementos clave**:
```html
<!-- Soporte para tema oscuro/claro -->
<html lang="es" class="dark">
  <!-- Script inline para evitar flash -->
  <script is:inline>
    if (localStorage.getItem('theme') === 'light') {
      document.documentElement.classList.remove('dark');
    }
  </script>
```

---

#### `src/components/Header.astro`
**Función**: Navegación fija con menú adaptativo.

**Lógica**:
- Muestra logo/nombre a la izquierda
- Navegación horizontal en desktop (md+)
- Menú hamburguesa con animación en móvil/tablet
- Toggle de tema accesible tanto en móvil como desktop
- Menú móvil se despliega con overlay completo
- Animaciones de entrada escalonada para enlaces

**Variables del componente**:
```javascript
const links = [
  { label: "Sobre mí", href: "#about" },
  { label: "Experiencia", href: "#experience" },
  { label: "Proyectos", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contacto", href: "#contact" },
];
```

**Scripts**:
- Toggle del menú hamburguesa con animaciones
- Cierre automático del menú al seleccionar enlace

---

#### `src/components/Hero.astro`
**Función**: Sección principal de presentación.

**Lógica**:
- Muestra foto de perfil con efecto de gradiente animado
- Nombre, título profesional y descripción
- Botones de llamada a la acción (Contactarme, Descargar CV, Ver Skills)
- Fondo con gradiente y elementos decorativos animados

**Efectos visuales**:
- Contenedor de foto con gradiente que rota alrededor
- Botones con efecto slide al hover
- Fondo con blobs animados (pulse animation)

---

#### `src/components/Stats.astro`
**Función**: Muestra estadísticas del perfil.

**Lógica**:
- Grid de 4 métricas: Años de experiencia, Proyectos, Tecnologías, Clientes
- Diseño adaptativo: 2 columnas en móvil, 4 en desktop

**Datos** (desde profile.json):
```json
{
  "yearsExperience": "3+",
  "projectsCompleted": "15+",
  "technologies": "20+",
  "happyClients": "8+"
}
```

---

#### `src/components/About.astro`
**Función**: Sección "Sobre mí" con información personal.

**Lógica**:
- Descripción del perfil
- Información de formación (universidad)
- Rol actual
- Ubicación
- Años de experiencia

**Diseño**: Card con fondo, adaptativo para ambos temas.

---

#### `src/components/Experience.astro`
**Función**: Timeline de experiencia laboral.

**Lógica**:
- Línea vertical central (desktop) / lateral (móvil)
- Puntos de conexión en la línea
- Cards alternadas en desktop (izquierda/derecha)
- Tecnologías usadas por cada trabajo

**Datos** (desde profile.json):
```json
{
  "company": "Empresa",
  "role": "Desarrollador Full Stack",
  "period": "2023 - Actualidad",
  "description": "...",
  "technologies": ["React", ".NET", "SQL Server"]
}
```

---

#### `src/components/Projects.astro`
**Función**: Portafolio de proyectos.

**Lógica**:
- Grid adaptativo: 1 col (móvil), 2 col (tablet), 3 col (desktop)
- Cada card muestra:
  - Imagen placeholder con gradiente
  - Título del proyecto
  - Descripción
  - Tecnologías usadas
  - Enlace al proyecto

**Efectos hover**:
- Zoom en el emoji/ícono
- Rotación sutil
- Slide del enlace
- Sombra y elevación

---

#### `src/components/Skills.astro`
**Función**:展示 habilidades técnicas por categoría.

**Lógica**:
- Grid adaptativo de tarjetas por categoría
- Iconos SVG personalizados para cada categoría:
  - Lenguajes
  - Frontend
  - Backend
  - Bases de Datos
  - Cloud & DevOps
  - Herramientas

**Efectos**:
- Gradiente de fondo al hacer hover
- Cambio de color en las tags de tecnologías

---

#### `src/components/Blog.astro`
**Función**: Sección de artículos/blog.

**Lógica**:
- Grid de 2 columnas (desktop) / 1 columna (móvil)
- Cards con fecha, título, descripción y enlace
- Fecha formateada en español

**Nota**: Los enlaces dirigen a `/blog/[slug]` (por implementar)

---

#### `src/components/Testimonials.astro`
**Función**: Muestra recomendaciones de colegas.

**Lógica**:
- Grid de 2 columnas
- Avatar generado con iniciales
- Nombre, rol y empresa
- Cita en formato de testimonio

---

#### `src/components/Contact.astro`
**Función**: Información de contacto.

**Lógica**:
- Email con enlace mailto
- Placeholders para GitHub/LinkedIn
- Diseño centrado y limpio

---

#### `src/components/Footer.astro`
**Función**: Pie de página.

**Lógica**:
- Copyright con año dinámico
- Mención del stack tecnológico usado

---

#### `src/components/ThemeToggle.astro`
**Función**: Botón para cambiar entre modo claro/oscuro.

**Lógica**:
- Usa clase `.dark` en el elemento html
- Persiste la preferencia en localStorage
- Iconos: 🌙 (claro) / ☀️ (oscuro)
- Soporte para múltiples instancias (evita conflictos de ID)

```javascript
// Soporte para múltiples botones
document.querySelectorAll('.theme-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
});
```

---

### 📊 Datos

#### `src/data/profile.json`
**Función**: Almacena toda la información del perfil en un solo lugar.

**Estructura**:
```json
{
  "name": "Oscar Andres Melo Oliveros",
  "title": "Desarrollador Full Stack",
  "email": "oscar.meloo19@gmail.com",
  "location": "Colombia",
  "about": "Descripción profesional...",
  "university": "Universidad Cooperativa de Colombia",
  "experience": "3-5 años",
  "currentRole": "Desarrollador Full Stack en empresa establecida",
  "resumeUrl": "/files/HV - OSCAR MELO.pdf",
  "skills": { ... },
  "social": { ... },
  "stats": { ... },
  "experience": [ ... ],
  "projects": [ ... ],
  "blog": [ ... ],
  "testimonials": [ ... ]
}
```

**Propósito**: Permite actualizar el contenido sin modificar el código de los componentes.

---

### 📄 Página Principal

#### `src/pages/index.astro`
**Función**: Ensambla todos los componentes en la página de inicio.

**Lógica**:
1. Importa el Layout base
2. Importa todos los componentes
3. Los organiza en orden secuencial
4. Pasa el título para el SEO

```astro
<Layout title="Oscar Melo | Desarrollador Full Stack">
  <Header />
  <main>
    <Hero />
    <Stats />
    <About />
    <Experience />
    <Projects />
    <Skills />
    <Blog />
    <Testimonials />
    <Contact />
  </main>
  <Footer />
</Layout>
```

---

### 🔧 Scripts

#### `scripts/optimize-image.mjs`
**Función**: Optimiza imágenes para producción.

**Proceso**:
1. Lee la imagen original de `src/pages/files/FOTO.jpg`
2. Redimensiona a 400x400 (cover)
3. Convierte a JPEG con calidad 80%
4. Guarda en `public/files/FOTO.jpg`
5. Muestra estadísticas de reducción

**Resultado**: Imagen reducida ~81% (de 56KB a 10KB)

---

### 🖼️ Archivos Públicos

#### `public/favicon.svg`
Favicon personalizado con las iniciales "OM" en gradiente azul-indigo.

#### `public/files/`
- `FOTO.jpg` - Foto de perfil optimizada
- `HV - OSCAR MELO.pdf` - CV descargable

---

## 🎨 Sistema de Diseño

### Colores

| Color | Light Mode | Dark Mode |
|-------|-------------|------------|
| Fondo | `slate-50` | `slate-900` |
| Texto | `slate-900` | `slate-100` |
| Primario | `blue-600` | `blue-400` |
| Secundario | `slate-600` | `slate-300` |

### Responsive Breakpoints

| Breakpoint | Ancho | Comportamiento |
|------------|-------|-----------------|
| Mobile | < 640px | 1 columna, menú hamburguesa |
| Tablet | 640px - 1024px | 2 columnas, menú expandido |
| Desktop | > 1024px | 3-4 columnas, navegación completa |

### Animaciones

1. **Scroll animations**: Elementos aparecen al hacer scroll (`animate-on-scroll`)
2. **Hover effects**: Escalado, sombras, cambios de color
3. **Gradiente animado**: Rotation en la foto del Hero
4. **Transiciones suaves**: Cambio de tema claro/oscuro

---

## 🚀 Despliegue

### Opciones recomendadas

1. **Vercel** (recomendado)
   - Conectar repositorio GitHub
   - Deploy automático en push
   - SSL automático

2. **Netlify**
   - Arrastrar carpeta `dist`
   - o conectar GitHub

### Build para producción

```bash
# Generar archivos estáticos
npm run build

# Previsualizar build local
npm run preview

# Archivos generados en /dist
```

---

## 🔄 Actualización de Contenido

### Para modificar datos del perfil:

Editar `src/data/profile.json`:
- Nombre, email, ubicación
- Descripción "about"
- Experiencia laboral
- Proyectos
- Skills
- Blog posts
- Testimonios

### Para cambiar la foto:

1. Reemplazar `src/pages/files/FOTO.jpg`
2. Ejecutar: `node scripts/optimize-image.mjs`

### Para agregar más proyectos:

Agregar objetos al array `projects` en `profile.json`:
```json
{
  "title": "Nuevo Proyecto",
  "description": "Descripción...",
  "technologies": ["React", "Node.js"],
  "link": "https://..."
}
```

---

## 📝 Notas de Desarrollo

- El proyecto usa **SSG** (Static Site Generation) para máximo rendimiento
- **No usa JavaScript del lado del cliente** excepto para interacciones (menú, theme toggle, animaciones)
- Las animaciones se cargan de forma progresiva
- El cambio de tema es instantánea pero con transición CSS suave
- Los iconos en Skills son SVGs inline para evitar dependencias

---

## ✅ Estado del Proyecto

| Funcionalidad | Estado |
|---------------|--------|
| Modo oscuro/claro | ✅ Implementado |
| Responsive (móvil/tablet/desktop) | ✅ Implementado |
| Menú hamburguesa animado | ✅ Implementado |
| Animaciones al scroll | ✅ Implementado |
| Gradiente animado en Hero | ✅ Implementado |
| Efectos hover sofisticados | ✅ Implementado |
| Iconos en Skills | ✅ Implementado |
| Favicon personalizado | ✅ Implementado |
| Optimización de imágenes | ✅ Implementado |
| Blog (estructura) | ✅ Implementado |
| SEO básico | ✅ Implementado |
| Formulario de contacto | ❌ Pendiente |
| PWA | ❌ Pendiente |
| sitemap.xml | ❌ Pendiente |

---

## 📬 Contacto

Para preguntas o contribuciones, contacta al desarrollador del proyecto.
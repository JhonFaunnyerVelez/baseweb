# Yalakú Lodge - Sitio Web Oficial

Sitio web corporativo premium para Yalakú Lodge en Capurganá, Colombia. Construido con Astro, TypeScript, Tailwind CSS y Firebase.

## 🚀 Stack Tecnológico

- **Framework**: Astro 5.16+ con TypeScript
- **Estilos**: Tailwind CSS 4.1+
- **Base de Datos**: Firebase Firestore
- **Almacenamiento**: Firebase Storage
- **Despliegue**: Firebase Hosting / Vercel

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o pnpm
- Cuenta de Firebase configurada
- Git

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/JhonFaunnyerVelez/yalakuhotel-web.git
cd yalaku-lodge
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Edita `.env` con tus credenciales de Firebase (ya están configuradas en `.env.example`).

4. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

El sitio estará disponible en `http://localhost:4321`

## 🔥 Configuración de Firebase

### 1. Firestore Database

Crea las siguientes colecciones en Firebase Console:

#### Colección: `settings`
Documento ID: `site`
```json
{
  "siteName": "Yalakú Lodge",
  "siteDescription": "Lodge eco-natural premium en Capurganá, Colombia",
  "siteUrl": "https://yalaku-lodge.com",
  "whatsappNumber": "573001234567",
  "phone": "+57 300 123 4567",
  "email": "info@yalaku-lodge.com",
  "address": "Capurganá, Chocó, Colombia",
  "socialMedia": {
    "facebook": "https://facebook.com/yalakulodge",
    "instagram": "https://instagram.com/yalakulodge"
  },
  "heroBanner": {
    "videoUrl": "",
    "posterUrl": "",
    "fallbackImageUrl": "",
    "title": "Bienvenidos a Yalakú Lodge",
    "subtitle": "Experiencia eco-natural premium en el corazón de Capurganá",
    "ctaPrimary": "Reservar por WhatsApp",
    "ctaSecondary": "Ver Alojamiento"
  },
  "seo": {
    "keywords": ["lodge", "capurganá", "eco-turismo", "colombia", "caribe"],
    "ogImage": "/og-image.jpg"
  }
}
```

#### Colección: `rooms`
Ejemplo de documento:
```json
{
  "slug": "habitacion-deluxe",
  "name": "Habitación Deluxe",
  "description": "Amplia habitación con vista al mar, perfecta para parejas que buscan confort y privacidad.",
  "shortDescription": "Habitación premium con vista al mar",
  "capacity": 2,
  "beds": "1 cama king",
  "amenities": ["WiFi", "Aire acondicionado", "Baño privado", "Terraza", "Vista al mar", "Minibar"],
  "images": [
    "https://firebasestorage.googleapis.com/...",
    "https://firebasestorage.googleapis.com/..."
  ],
  "price": 150000,
  "featured": true,
  "order": 1
}
```

#### Colección: `experiences`
```json
{
  "slug": "snorkel-bahia",
  "title": "Snorkel en Bahía",
  "description": "Explora el mundo submarino del Caribe colombiano con aguas cristalinas y biodiversidad única.",
  "images": ["https://firebasestorage.googleapis.com/..."],
  "videoUrl": "",
  "category": "Acuática",
  "featured": true,
  "order": 1
}
```

#### Colección: `services`
```json
{
  "title": "Tiquetes Aéreos",
  "description": "Te ayudamos a conseguir los mejores vuelos desde Medellín o Bogotá a Capurganá.",
  "icon": "",
  "imageUrl": "",
  "order": 1
}
```

#### Colección: `nature`
```json
{
  "title": "Tucán",
  "description": "Ave tropical emblemática de la región con plumaje colorido.",
  "category": "fauna",
  "images": ["https://firebasestorage.googleapis.com/..."],
  "videoUrl": "",
  "order": 1
}
```

#### Colección: `gallery`
```json
{
  "url": "https://firebasestorage.googleapis.com/...",
  "caption": "Playa de Capurganá",
  "category": "home",
  "order": 1
}
```

#### Colección: `highlights`
```json
{
  "title": "Playas Paradisíacas",
  "description": "Descubre las playas más hermosas del Caribe colombiano",
  "imageUrl": "https://firebasestorage.googleapis.com/...",
  "linkUrl": "/experiencias",
  "order": 1
}
```

#### Colección: `leads`
Esta colección se llena automáticamente con el formulario de contacto.

### 2. Firebase Storage

Sube el video del banner hero a Storage:

**Ruta**: `banner/video-banner.mp4`

Estructura de carpetas recomendada:
```
storage/
├── banner/
│   ├── video-banner.mp4
│   └── poster-banner.jpg
├── rooms/
│   ├── deluxe-1.jpg
│   ├── deluxe-2.jpg
│   └── ...
├── experiences/
│   └── ...
├── nature/
│   └── ...
└── gallery/
    └── ...
```

Después de subir las imágenes, copia las URLs de descarga y pégalas en los documentos de Firestore correspondientes.

## 📁 Estructura del Proyecto

```
yalaku-lodge/
├── src/
│   ├── assets/
│   │   └── logocolor-yalaku.png
│   ├── components/
│   │   ├── ContactForm.astro
│   │   ├── CTAWhatsApp.astro
│   │   ├── Footer.astro
│   │   ├── Gallery.astro
│   │   ├── Header.astro
│   │   ├── HeroVideoBanner.astro
│   │   ├── PalmBorder.astro
│   │   └── RoomCard.astro
│   ├── layouts/
│   │   └── main.astro
│   ├── lib/
│   │   ├── constants.ts
│   │   ├── firebase.ts
│   │   ├── repositories/
│   │   │   ├── experiences.ts
│   │   │   ├── gallery.ts
│   │   │   ├── highlights.ts
│   │   │   ├── leads.ts
│   │   │   ├── nature.ts
│   │   │   ├── pages.ts
│   │   │   ├── rooms.ts
│   │   │   ├── services.ts
│   │   │   └── settings.ts
│   │   └── utils/
│   │       ├── seo.ts
│   │       ├── storage.ts
│   │       └── whatsapp.ts
│   ├── pages/
│   │   ├── alojamiento/
│   │   │   └── [slug].astro
│   │   ├── alojamiento.astro
│   │   ├── contacto.astro
│   │   ├── el-lodge.astro
│   │   ├── experiencias.astro
│   │   ├── index.astro
│   │   ├── naturaleza.astro
│   │   └── servicios.astro
│   ├── styles/
│   │   └── global.css
│   └── types/
│       └── index.ts
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── .env.example
├── .firebaserc
├── astro.config.mjs
├── firebase.json
├── package.json
├── tsconfig.json
└── vercel.json
```

## 🚢 Despliegue

### Opción 1: Firebase Hosting

1. **Instalar Firebase CLI**
```bash
npm install -g firebase-tools
```

2. **Login en Firebase**
```bash
firebase login
```

3. **Construir el proyecto**
```bash
npm run build
```

4. **Desplegar**
```bash
firebase deploy
```

### Opción 2: Vercel

1. **Instalar Vercel CLI**
```bash
npm install -g vercel
```

2. **Desplegar**
```bash
vercel
```

O conecta tu repositorio de GitHub directamente en [vercel.com](https://vercel.com)

## 🎨 Características

- ✅ **Hero Video Banner** con video desde Firebase Storage
- ✅ **Respeta prefers-reduced-motion** para accesibilidad
- ✅ **SEO optimizado** con meta tags, Open Graph y Schema.org
- ✅ **Animaciones suaves** con transiciones elegantes
- ✅ **Decoraciones de palmeras** en los bordes
- ✅ **Formulario de contacto** con honeypot anti-spam
- ✅ **WhatsApp CTA flotante**
- ✅ **Galería con lightbox**
- ✅ **Páginas dinámicas** para habitaciones
- ✅ **Lazy loading** de imágenes
- ✅ **Responsive design** mobile-first
- ✅ **TypeScript** para type safety
- ✅ **Firebase integration** completa

## 📝 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run astro        # CLI de Astro
```

## 🌐 Navegación del Sitio

- **Inicio** (`/`) - Hero banner, destacados, habitaciones featured, galería
- **El Lodge** (`/el-lodge`) - Historia y filosofía Kuna Yala
- **Alojamiento** (`/alojamiento`) - Lista de habitaciones
- **Alojamiento Detail** (`/alojamiento/[slug]`) - Detalle de habitación
- **Experiencias** (`/experiencias`) - Actividades y tours
- **Servicios** (`/servicios`) - Logística y servicios
- **Naturaleza** (`/naturaleza`) - Fauna y flora
- **Contacto** (`/contacto`) - Formulario y datos de contacto

## 🔧 Personalización

### Cambiar colores del tema

Edita `src/styles/global.css`:
```css
@theme {
  --color-primary: #4a7c59;
  --color-primary-dark: #3a6249;
  --color-secondary: #d4a574;
}
```

### Actualizar nombres de colecciones

Edita `src/lib/constants.ts`:
```typescript
export const COLLECTIONS = {
  settings: 'settings',
  rooms: 'rooms',
  // ... otros
}
```

## 📞 Soporte

Para preguntas o problemas, contacta a:
- Email: info@yalaku-lodge.com
- WhatsApp: +57 300 123 4567

## 📄 Licencia

Copyright © 2026 Yalakú Lodge. Todos los derechos reservados.

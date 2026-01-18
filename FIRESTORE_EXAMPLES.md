# Ejemplos de Estructura de Firestore

Este documento contiene ejemplos completos de cómo estructurar los documentos en Firebase Firestore para el sitio web de Yalakú Lodge.

## Colección: `settings`

**Documento ID**: `site`

```json
{
  "siteName": "Yalakú Lodge",
  "siteDescription": "Lodge eco-natural premium en Capurganá, Colombia. Experiencia única inspirada en la cultura Kuna Yala.",
  "siteUrl": "https://yalaku-lodge.com",
  "whatsappNumber": "573001234567",
  "phone": "+57 300 123 4567",
  "email": "info@yalaku-lodge.com",
  "address": "Capurganá, Chocó, Colombia",
  "socialMedia": {
    "facebook": "https://facebook.com/yalakulodge",
    "instagram": "https://instagram.com/yalakulodge",
    "twitter": "",
    "youtube": ""
  },
  "heroBanner": {
    "videoUrl": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/banner%2Fvideo-banner.mp4?alt=media",
    "posterUrl": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/banner%2Fposter.jpg?alt=media",
    "fallbackImageUrl": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/banner%2Ffallback.jpg?alt=media",
    "title": "Bienvenidos a Yalakú Lodge",
    "subtitle": "Experiencia eco-natural premium en el corazón de Capurganá",
    "ctaPrimary": "Reservar por WhatsApp",
    "ctaSecondary": "Ver Alojamiento"
  },
  "seo": {
    "keywords": [
      "lodge",
      "capurganá",
      "eco-turismo",
      "colombia",
      "caribe",
      "hotel",
      "naturaleza",
      "playa",
      "kuna yala"
    ],
    "ogImage": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/og-image.jpg?alt=media"
  }
}
```

## Colección: `rooms`

### Ejemplo 1: Habitación Deluxe
```json
{
  "slug": "habitacion-deluxe",
  "name": "Habitación Deluxe",
  "description": "Nuestra habitación más espaciosa con vista panorámica al mar Caribe. Perfecta para parejas que buscan privacidad y confort premium. Cuenta con terraza privada, baño de lujo y decoración inspirada en la cultura Kuna Yala.",
  "shortDescription": "Habitación premium con vista panorámica al mar",
  "capacity": 2,
  "beds": "1 cama king size",
  "amenities": [
    "WiFi de alta velocidad",
    "Aire acondicionado",
    "Baño privado con ducha de lluvia",
    "Terraza privada con hamaca",
    "Vista al mar",
    "Minibar",
    "Caja fuerte",
    "Ventilador de techo",
    "Mosquitero",
    "Toallas premium"
  ],
  "images": [
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Fdeluxe-1.jpg?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Fdeluxe-2.jpg?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Fdeluxe-3.jpg?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Fdeluxe-4.jpg?alt=media"
  ],
  "price": 180000,
  "featured": true,
  "order": 1
}
```

### Ejemplo 2: Habitación Estándar
```json
{
  "slug": "habitacion-estandar",
  "name": "Habitación Estándar",
  "description": "Habitación confortable y acogedora, ideal para viajeros que buscan una experiencia auténtica sin renunciar a las comodidades básicas. Vista al jardín tropical.",
  "shortDescription": "Habitación confortable con vista al jardín",
  "capacity": 2,
  "beds": "1 cama queen",
  "amenities": [
    "WiFi",
    "Ventilador de techo",
    "Baño privado",
    "Vista al jardín",
    "Mosquitero",
    "Toallas"
  ],
  "images": [
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Festandar-1.jpg?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Festandar-2.jpg?alt=media"
  ],
  "price": 120000,
  "featured": false,
  "order": 2
}
```

### Ejemplo 3: Habitación Familiar
```json
{
  "slug": "habitacion-familiar",
  "name": "Habitación Familiar",
  "description": "Amplio espacio diseñado para familias, con capacidad para 4 personas. Incluye área de estar y terraza compartida. Perfecta para crear recuerdos inolvidables en familia.",
  "shortDescription": "Espacio amplio ideal para familias",
  "capacity": 4,
  "beds": "1 cama king + 2 camas individuales",
  "amenities": [
    "WiFi",
    "Aire acondicionado",
    "Baño privado amplio",
    "Área de estar",
    "Terraza compartida",
    "Minibar",
    "Caja fuerte",
    "Ventilador",
    "Mosquiteros"
  ],
  "images": [
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Ffamiliar-1.jpg?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Ffamiliar-2.jpg?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/rooms%2Ffamiliar-3.jpg?alt=media"
  ],
  "price": 250000,
  "featured": true,
  "order": 3
}
```

## Colección: `experiences`

### Ejemplo 1: Snorkel
```json
{
  "slug": "snorkel-caribe",
  "title": "Snorkel en el Caribe",
  "description": "Explora el mundo submarino del Caribe colombiano. Descubre arrecifes de coral, peces tropicales y la increíble biodiversidad marina de Capurganá. Incluye equipo completo y guía certificado.",
  "images": [
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/experiences%2Fsnorkel-1.jpg?alt=media",
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/experiences%2Fsnorkel-2.jpg?alt=media"
  ],
  "videoUrl": "",
  "category": "Acuática",
  "featured": true,
  "order": 1
}
```

### Ejemplo 2: Caminata Ecológica
```json
{
  "slug": "caminata-selva",
  "title": "Caminata por la Selva",
  "description": "Recorre senderos naturales acompañado de guías expertos. Observa flora y fauna endémica, aprende sobre plantas medicinales y conecta con la naturaleza virgen de la región.",
  "images": [
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/experiences%2Fcaminata-1.jpg?alt=media"
  ],
  "videoUrl": "",
  "category": "Naturaleza",
  "featured": true,
  "order": 2
}
```

## Colección: `services`

```json
{
  "title": "Tiquetes Aéreos",
  "description": "Te ayudamos a conseguir los mejores vuelos desde Medellín o Bogotá a Capurganá. Asesoría personalizada para encontrar las mejores tarifas y horarios.",
  "icon": "",
  "imageUrl": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/services%2Fvuelos.jpg?alt=media",
  "order": 1
}
```

```json
{
  "title": "Transporte Terrestre",
  "description": "Coordinamos tu transporte desde Turbo o Necoclí hasta el puerto. Servicio confiable y seguro con conductores de confianza.",
  "icon": "",
  "imageUrl": "",
  "order": 2
}
```

## Colección: `nature`

### Fauna
```json
{
  "title": "Tucán",
  "description": "El tucán es una de las aves más emblemáticas de la región. Su pico colorido y plumaje vibrante lo hacen inconfundible. Común en las mañanas cerca del lodge.",
  "category": "fauna",
  "images": [
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/nature%2Ftucan.jpg?alt=media"
  ],
  "videoUrl": "",
  "order": 1
}
```

### Flora
```json
{
  "title": "Orquídeas Silvestres",
  "description": "Capurganá alberga más de 50 especies de orquídeas silvestres. Estas flores exóticas adornan la selva con sus colores y formas únicas.",
  "category": "flora",
  "images": [
    "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/nature%2Forquideas.jpg?alt=media"
  ],
  "videoUrl": "",
  "order": 1
}
```

## Colección: `gallery`

```json
{
  "url": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/gallery%2Fplaya-1.jpg?alt=media",
  "caption": "Playa de Capurganá al atardecer",
  "category": "home",
  "order": 1
}
```

```json
{
  "url": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/gallery%2Flodge-exterior.jpg?alt=media",
  "caption": "Vista exterior del lodge",
  "category": "lodge",
  "order": 1
}
```

## Colección: `highlights`

```json
{
  "title": "Playas Paradisíacas",
  "description": "Descubre las playas más hermosas del Caribe colombiano a pocos pasos del lodge",
  "imageUrl": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/highlights%2Fplayas.jpg?alt=media",
  "linkUrl": "/experiencias",
  "order": 1
}
```

```json
{
  "title": "Biodiversidad Única",
  "description": "Explora la increíble fauna y flora de la región con guías especializados",
  "imageUrl": "https://firebasestorage.googleapis.com/v0/b/yalakuhotel-web.appspot.com/o/highlights%2Fnaturaleza.jpg?alt=media",
  "linkUrl": "/naturaleza",
  "order": 2
}
```

## Colección: `leads`

Esta colección se llena automáticamente cuando los usuarios envían el formulario de contacto. Ejemplo de documento creado:

```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "telefono": "+57 300 123 4567",
  "fechaInicio": "2026-02-15",
  "fechaFin": "2026-02-20",
  "numPersonas": 2,
  "mensaje": "Me gustaría reservar una habitación deluxe para estas fechas.",
  "idioma": "es",
  "paginaOrigen": "/contacto",
  "createdAt": "2026-01-16T20:30:00.000Z",
  "honeypot": ""
}
```

## Notas Importantes

1. **URLs de Storage**: Reemplaza todas las URLs de ejemplo con las URLs reales de tus archivos en Firebase Storage.

2. **Orden**: El campo `order` determina el orden de visualización en el sitio. Números menores aparecen primero.

3. **Featured**: El campo `featured` marca elementos destacados que aparecen en la página de inicio.

4. **Slugs**: Los slugs deben ser únicos, en minúsculas, sin espacios (usar guiones).

5. **Categorías**: Mantén consistencia en los nombres de categorías para filtrado correcto.

6. **Imágenes**: Optimiza las imágenes antes de subirlas (WebP recomendado, máximo 1MB por imagen).

7. **Video Banner**: El video debe ser formato MP4, máximo 10MB, optimizado para web.

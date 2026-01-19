# 📋 Configuración Centralizada de Yalakú Lodge

## 🎯 ¿Qué es este sistema?

Hemos centralizado toda la información de contacto y configuración del lodge en un solo archivo para que puedas modificar todo fácilmente sin tener que buscar en múltiples archivos.

## 📁 Archivo Principal

**`src/config/contact.ts`** - Este es el único archivo que necesitas modificar.

## 🔧 ¿Qué puedes configurar?

### 📧 Información del Lodge
```typescript
lodge: {
  name: 'Yalakú Lodge',                    // Nombre del lodge
  description: 'Lodge eco-natural...',          // Descripción
  website: 'https://yalaku-lodge.com',       // Sitio web
  address: 'Capurganá, Chocó, Colombia',      // Dirección
}
```

### 📞 Contacto
```typescript
contact: {
  email: 'yalakulodge@gmail.com',           // Correo electrónico
  phone: '+57 350 689 3717',               // Teléfono principal
  phoneSecondary: '+57 350 473 5769',     // Teléfono secundario
}
```

### 📱 WhatsApp
```typescript
whatsapp: {
  primary: '573506893717',                // WhatsApp principal
  secondary: '573504735769',              // WhatsApp secundario
  messages: {
    general: 'Hola%20Yalakú%20Lodge...',  // Mensaje por defecto
    availability: 'Hola%20Yalakú%20Lodge...', // Mensaje para disponibilidad
    room: (roomNumber) => `...${roomNumber}`, // Mensaje dinámico por habitación
    lodge: 'Hola%20Yalakú%20Lodge...',    // Mensaje para lodge
  },
}
```

### 🌐 Redes Sociales
```typescript
socialMedia: {
  facebook: 'https://facebook.com/yalakulodge',
  instagram: 'https://www.instagram.com/yalakulodge/',
  tiktok: 'https://www.tiktok.com/@yalakulodge',
  twitter: '',                              // Agrega si necesitas
  youtube: '',                              // Agrega si necesitas
}
```

### 🎨 SEO y Metadatos
```typescript
seo: {
  keywords: ['lodge', 'capurganá', 'eco-turismo'],
  ogImage: '/og-image.jpg',
}
```

### 🎥 Banner Principal
```typescript
heroBanner: {
  videoUrl: '...',                        // URL del video
  posterUrl: '',                           // Imagen de portada
  fallbackImageUrl: '',                    // Imagen de respaldo
  title: 'Bienvenidos a Yalakú Lodge',
  subtitle: 'Experiencia eco-natural...',
  ctaPrimary: 'Reservar por WhatsApp',
  ctaSecondary: 'Ver Alojamiento',
}
```

## 🔄 ¿Cómo se reflejan los cambios?

Cuando modificas cualquier valor en `src/config/contact.ts`, los cambios se aplican automáticamente en:

✅ **Header** - Botón "Reservar"  
✅ **Footer** - Teléfonos, email, redes sociales  
✅ **Página de Alojamiento** - Todos los botones de reserva  
✅ **Lightbox** - Botones de reserva en las imágenes  
✅ **SEO** - Metadatos de la página  
✅ **Banner** - Títulos y textos principales  

## 🚀 ¿Cómo usarlo?

1. **Abre el archivo**: `src/config/contact.ts`
2. **Modifica los valores** que necesites
3. **Guarda el archivo**
4. **Recarga la página** - ¡Listo! Los cambios están aplicados

## 📝 Ejemplos de cambios comunes

### Cambiar número de WhatsApp:
```typescript
whatsapp: {
  primary: '573123456789',  // Nuevo número principal
  secondary: '573987654321', // Nuevo número secundario
}
```

### Agregar Twitter:
```typescript
socialMedia: {
  twitter: 'https://twitter.com/yalakulodge',
  // ... otras redes
}
```

### Cambiar nombre del lodge:
```typescript
lodge: {
  name: 'Nuevo Nombre del Lodge',
  description: 'Nueva descripción...',
  // ... otros datos
}
```

### Cambiar mensaje de WhatsApp:
```typescript
whatsapp: {
  messages: {
    general: 'Hola%20Nuevo%20Lodge,%20quiero%20reservar',
    // ... otros mensajes
  }
}
```

## ⚡ Funciones Helper

El archivo también incluye funciones útiles:

```typescript
// Obtener enlace de WhatsApp
getWhatsAppLink('primary', 'mensaje personalizado')

// Obtener información de contacto
getContactInfo()

// Obtener enlaces de redes sociales
getSocialLinks()
```

## 🎯 Beneficios

- ✅ **Un solo lugar** para modificar todo
- ✅ **Sin errores** de inconsistencia
- ✅ **Fácil mantenimiento**
- ✅ **Actualización instantánea** en toda la web
- ✅ **Código limpio** y organizado

## 🔍 ¿Dónde más?

Este sistema de configuración se usa en:

- `src/lib/repositories/settings.ts` - Para generar los settings del sitio
- `src/components/Header.astro` - Para el botón de reserva
- `src/components/Footer.astro` - Para información de contacto
- `src/pages/alojamiento.astro` - Para botones de reserva
- Y en cualquier otra página que necesite datos de contacto

---

**💡 Tip:** Si necesitas agregar nueva información de contacto, simplemente agrégala al archivo `src/config/contact.ts` y estará disponible en toda la web automáticamente.

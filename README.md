# Sabor Urbano - React

Una landing page moderna y responsiva para el restaurante Sabor Urbano, construida con React, Tailwind CSS y Framer Motion.

## 🚀 Características

- **Diseño Responsivo**: Optimizado para todos los dispositivos
- **Animaciones Fluidas**: Implementadas con Framer Motion
- **Paleta de Colores Centralizada**: Fácil personalización desde un solo archivo
- **Componentes Reutilizables**: Arquitectura modular y escalable
- **Navegación SPA**: Enrutamiento dinámico con React Router
- **Visor de Menú PDF**: Página dedicada para mostrar el menú en formato PDF
- **Optimización de Imágenes**: Carga lazy y optimización automática
- **Accesibilidad**: Cumple con estándares de accesibilidad web

## 🛠️ Tecnologías

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción rápida
- **Tailwind CSS** - Framework de CSS utilitario
- **Framer Motion** - Biblioteca de animaciones
- **React Router** - Enrutamiento del lado del cliente

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone [url-del-repositorio]
cd sabor-urbano-react
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:3000`

## 🎨 Personalización de Colores

Los colores se pueden cambiar fácilmente desde dos ubicaciones:

### 1. CSS Custom Properties (src/styles/globals.css)
```css
:root {
  --primary-color: #ff6b00;
  --secondary-color: #362d26;
  --accent-color: #ffd700;
  /* ... más colores */
}
```

### 2. Tailwind Config (tailwind.config.js)
```javascript
colors: {
  primary: {
    DEFAULT: '#ff6b00',
    50: '#fff7ed',
    // ... más variantes
  }
}
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── common/          # Componentes globales (Header, Footer, etc.)
│   ├── ui/              # Componentes de interfaz reutilizables
│   └── sections/        # Secciones específicas de páginas
├── pages/               # Páginas principales
│   ├── Home/           # Página de inicio
│   ├── Menu/           # Página del menú PDF
│   ├── About/          # Página nosotros
│   └── Contact/        # Página de contacto
├── styles/              # Estilos globales
└── utils/               # Utilidades y helpers
```

## 🚀 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la construcción de producción
- `npm run lint` - Ejecuta el linter

## 📱 Páginas

- **Inicio** (`/`) - Página principal con hero, galería de Instagram y características
- **Menú** (`/menu`) - Visor de menú en formato PDF con opciones de descarga
- **Nosotros** (`/nosotros`) - Historia, valores y eventos del restaurante
- **Contacto** (`/contacto`) - Información de contacto y formulario

## 📄 Configuración del Menú PDF

Para actualizar el menú:

1. Reemplaza el archivo `public/menu.pdf` con tu nuevo menú
2. El visor PDF se actualizará automáticamente
3. Incluye opciones para descargar y abrir en nueva pestaña
4. Responsive y compatible con dispositivos móviles

## 🎯 Características Técnicas

### Componentes Reutilizables
- **Button**: Botón con múltiples variantes y tamaños
- **Card**: Tarjeta con efectos hover personalizables
- **ImageGallery**: Galería de imágenes con efectos de overlay

### Animaciones
- Animaciones de entrada suaves
- Efectos hover interactivos
- Transiciones de página fluidas
- Indicadores de carga y estados

### Optimización
- Lazy loading de imágenes
- Code splitting automático
- Optimización de bundle
- SEO friendly

## 🌐 Despliegue

Para desplegar en producción:

1. Construye la aplicación:
```bash
npm run build
```

2. Los archivos estáticos se generarán en la carpeta `dist/`

3. Despliega en tu plataforma preferida (Vercel, Netlify, etc.)

## 📞 Contacto

Para más información sobre Sabor Urbano:
- WhatsApp: +57 324 502 23 69
- Instagram: @saborurbano219
- Ubicación: Calle 111 # 46 -08, Medellín

---

Desarrollado con ❤️ para Sabor Urbano
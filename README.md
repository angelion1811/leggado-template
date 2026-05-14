# Legaddo - Frontend Application

### Template Armado (Single Page Application con react-router-dom)

Este proyecto es una aplicación frontend construida con **React**, **TypeScript**, **Vite** y **Tailwind CSS**. Es un **template armado** que empaqueta múltiples vistas, funcionalidades y paneles de administración bajo un solo dominio. La página principal (`/`) es la puerta de entrada que conecta con todas las demás secciones del sistema.

---

## Estructura del Proyecto

| Archivo / Carpeta | Descripción |
| :--- | :--- |
| `src/Router.tsx` | Definición central de todas las rutas de la aplicación. |
| `src/main.tsx` | Punto de entrada principal de la aplicación React. |
| `src/App.tsx` | Componente raíz que envuelve el `Router`. |
| `src/app/modules/` | Módulos de la aplicación (home, DashBoardUser). |
| `src/_core/layout/` | Layouts reutilizables (Admin, SuperAdmin, User, etc.). |
| `src/app/data/` | Archivos de datos, tablas informativas y configuraciones. |

---

## 🚀 Tecnologías Principales

- **React 18** - Librería de UI
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de desarrollo y build
- **Tailwind CSS** - Framework de estilos
- **React Router DOM v6** - Navegación SPA
- **Formik + Yup** - Manejo de formularios y validaciones
- **Chart.js** - Gráficos y visualizaciones de datos
- **react-i18next** - Soporte multiidioma (i18n)

---

## 📦 Instalación y Uso

```bash
# Instalación de dependencias
npm install
# o
yarn install

# Iniciar servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## 🗺️ Navegación

### Página Principal (`/`)

La **Landing Page** es la puerta de entrada del sistema y la primera vista que carga la aplicación. Desde allí, los usuarios pueden:

- Navegar a la sección de autenticación (Login/Registro).
- Explorar las páginas legales (Privacidad, Aviso legal, etc.).
- Acceder a los diferentes dashboards (Usuario, Admin, Super Admin, Afiliados).

> 💡 **Funcionalidad especial:** También incluye un **botón flotante** en la esquina inferior derecha que lleva al "Mapa de Navegación" (`/design`) para acceso rápido a todas las rutas internas.

---

## 📍 Rutas y Páginas Disponibles

### 1. Página Principal y Landing

| Ruta | Descripción |
| :--- | :--- |
| `/` | **Landing Page principal** - Vista del cliente final |
| `/despacho` | Landing Page especializada para despachos |

### 2. Páginas Legales y de Información

| Ruta | Descripción |
| :--- | :--- |
| `/aviso-legal` | Aviso Legal |
| `/legal-warning` | Aviso Legal (versión en inglés) |
| `/privacy` | Política de Privacidad |
| `/cookies-policy` | Política de Cookies |
| `/terms-and-conditions` | Términos y Condiciones |

### 3. Autenticación

| Ruta | Descripción |
| :--- | :--- |
| `/login` | Login General |
| `/login-Email` | Login con correo electrónico |
| `/Register` | Registro de nueva cuenta |
| `/prueba` | Página de pruebas (componente `EditProfile`) |

### 4. Dashboard de Usuario (`Layout`)

| Ruta | Descripción |
| :--- | :--- |
| `/dashboard/usuario/summary` | Resumen / Dashboard del usuario |
| `/dashboard/usuario/summary.` | Guía del Summary (versión tutorial) |
| `/dashboard/usuario/faith-of-life` | Fe de Vida (documentos de verificación) |
| `/dashboard/usuario/faith-of-life.` | Guía de Fe de Vida |
| `/dashboard/usuario/properties` | Gestión de propiedades del usuario |
| `/dashboard/usuario/properties.` | Guía de propiedades |
| `/dashboard/usuario/beneficiaries` | Gestión de beneficiarios |
| `/dashboard/usuario/beneficiaries.` | Guía de beneficiarios |

> **Nota:** Las rutas con punto final (`.`) representan versiones de guía o tutoriales de los módulos principales.

### 5. Dashboard de Administrador (`LayoutAdmin`)

| Ruta | Descripción |
| :--- | :--- |
| `/dashboard/admin` | Panel principal del administrador (vacío o dashboard base) |
| `/dashboard/admin/start` | Inicio del panel de administrador |
| `/dashboard/admin/affiliates` | Gestión de afiliados |
| `/dashboard/admin/users` | Gestión de usuarios |
| `/dashboard/admin/Payments` | Gestión de pagos |
| `/dashboard/admin/suggestions` | Sugerencias y feedback |
| `/dashboard/admin/settings` | Ajustes y configuración del sistema |
| `/dashboard/admin/plans` | Gestión de planes del sistema |

### 6. Dashboard de Super Administrador (`LayoutSuperAdmin`)

| Ruta | Descripción |
| :--- | :--- |
| `/dashboard/superadmin/start` | Inicio del panel de Super Admin |
| `/dashboard/superadmin/users` | Gestión de usuarios |
| `/dashboard/superadmin/Payments` | Gestión de pagos |
| `/dashboard/superadmin/settings` | Ajustes del sistema |
| `/dashboard/superadmin/plans` | Gestión de planes |

### 7. Dashboard de Afiliados (`Layoutdashboard`)

| Ruta | Descripción |
| :--- | :--- |
| `/dashboard/affiliates` | Panel de afiliados (scroll automático) |

### 8. Mapa de Navegación (Herramienta de Desarrollo)

| Ruta | Descripción |
| :--- | :--- |
| `/design` | **Mapa de Navegación** - Página con todos los enlaces disponibles |

> La vista `/design` es una herramienta de desarrollo que contiene enlaces a todas las rutas internas de la aplicación. Facilita el acceso rápido a los diferentes módulos durante el desarrollo y testing.

---

## 🗂️ Estructura de Componentes y Layouts

### Layouts Disponibles

| Layout | Uso |
| :--- | :--- |
| `Layout` (`_core/layout/core/index.tsx`) | Dashboard del usuario normal |
| `LayoutAdmin` (`_core/layout/core/index2.tsx`) | Panel de administrador |
| `LayoutSuperAdmin` (`_core/layout/core/index3.tsx`) | Panel de super administrador |
| `Layoutdashboard` (`_core/layout/core/index4.tsx`) | Panel de afiliados |

### Componentes Principales del Dashboard

- **Start / StartSuperAdmin**: Página inicial de cada rol
- **Users**: Gestión de usuarios en plataforma
- **Affiliates**: Gestión de miembros afiliados
- **Payments**: Administración de pagos
- **Suggestions**: Sección de sugerencias y feedback
- **Plans**: Configuración de planes
- **Settings**: Ajustes generales (rol, idioma, configuración de cuenta)
- **Summary**: Panel de resumen visual del usuario
- **FaithOfLife**: Gestión y verificación de fe de vida
- **Properties**: Activos y propiedades del usuario
- **Beneficiaries**: Administración de beneficiarios

---

## 🏛️ Arquitectura de la Aplicación

```
├── LandingPage (/)           ← Página Principal / Template Armado
│   ├── Legales              ← Aviso Legal, Privacidad, Cookies, Términos
│   ├── Auth                 ← Login, Registro
│   └── Design (/design)     ← Mapa de Navegación
│
├── Dashboard Usuario
│   └── /dashboard/usuario/...
│       ├── summary
│       ├── faith-of-life
│       ├── properties
│       └── beneficiaries
│
├── Dashboard Admin
│   └── /dashboard/admin/...
│       ├── start
│       ├── affiliates
│       ├── users
│       ├── payments
│       ├── suggestions
│       ├── settings
│       └── plans
│
├── Dashboard Super Admin
│   └── /dashboard/superadmin/...
│       ├── start
│       ├── users
│       ├── payments
│       ├── settings
│       └── plans
│
└── Dashboard Afiliados
    └── /dashboard/affiliates
```

---

## ⚙️ Configuración Adicional

### Soporte Multidioma (i18n)
La aplicación cuenta con soporte para múltiples idiomas usando `react-i18next`. Los archivos de traducción se encuentran en el directorio `/public/locales`.

### Estilos Utilitarios
El proyecto utiliza **Tailwind CSS** para estilos rápidos y personalizables. La configuración se encuentra en `tailwind.config.js`. Estilos globales estándar se definen en `src/index.css`.

---

> 📄 **Nota:** Para la lista detallada de todas las rutas implementadas, consulta el archivo `ENLACES_ROUTE.md`.

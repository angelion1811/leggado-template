# 📍 Navegación de la Aplicación Legacy

> **Nota importante:** Este proyecto es un **template armado (Single Page Application con React Router)** que empaqueta todas las secciones de la aplicación bajo un mismo dominio.  
> La pasta raíz (`/`) es la **Landing Page (página principal)**, que funciona como la puerta de entrada y contiene enlaces a todas las demás páginas del sistema.

---

## 📋 Resumen General

- **Total de rutas definidas en Router.tsx**: 25 rutas
- **Estructura principal**: `/` es la landing principal. Todos los demás paths son rutas hijas para diferentes michas y secciones del sistema.
- **Layouts utilizados**:
  - `Layout` → Para el dashboard del usuario normal
  - `LayoutAdmin` → Para la vista de administrador
  - `LayoutSuperAdmin` → Para la vista de super admin
  - `Layoutdashboard` → Para la vista de afiliados

---

## 🌐 Enlaces y Rutas Disponibles

### 1. Página Principal (Landing / Homepage)
| Ruta                         | Descripción                                            |
| :--------------------------- | :----------------------------------------------------- |
| `/`                          | **Página Principal / Landing Page** — Es la portada del proyecto. Desde aquí se navega a todo el resto de la aplicación. |
| `/despacho`                  | Landing Page alternativa o específica para despacho      |

---

### 2. Páginas Legales y de Información
| Ruta                         | Componente / Descripción                               |
| :--------------------------- | :----------------------------------------------------- |
| `/aviso-legal`               | Aviso Legal                                            |
| `/legal-warning`             | Aviso Legal (Versión en inglés / alterna)              |
| `/privacy`                   | Política de Privacidad                                 |
| `/cookies-policy`            | Política de Cookies                                    |
| `/terms-and-conditions`      | Términos y Condiciones                                 |

---

### 3. Autenticación (Login / Registro)
| Ruta                         | Descripción                                            |
| :--------------------------- | :----------------------------------------------------- |
| `/login-Email`               | Login con correo electrónico                           |
| `/login`                     | Login general                                          |
| `/Register`                  | Registro de cuenta                                     |
| `/prueba`                    | Página de referencias (EditProfile) — probablemente para testing   |

---

### 4. Dashboard Usuario (Layout normal)
| Ruta                                         | Descripción                                        |
| :------------------------------------------- | :------------------------------------------------- |
| `/dashboard/usuario/summary`                 | Resumen / Dashboard del usuario                    |
| `/dashboard/usuario/summary.` (con punto)    | Guía del Resumen (versión tutorial/ayuda)          |
| `/dashboard/usuario/faith-of-life`           | Fe de vida (documentos de verificación)            |
| `/dashboard/usuario/faith-of-life.` (punto)  | Guía de Fe de vida                               |
| `/dashboard/usuario/properties`              | Propiedades del usuario                            |
| `/dashboard/usuario/properties.` (punto)     | Guía de Propiedades                                |
| `/dashboard/usuario/beneficiaries`           | Beneficiarios                                      |
| `/dashboard/usuario/beneficiaries.` (punto)  | Guía de Beneficiarios                              |

---

### 5. Dashboard Administrador (LayoutAdmin)
| Ruta                                         | Descripción                                        |
| :------------------------------------------- | :------------------------------------------------- |
| `/dashboard/admin`                           | Panel principal del administrador (vacío)          |
| `/dashboard/admin/start`                     | Inicio / Dashboard del admin                       |
| `/dashboard/admin/affiliates`                | Gestión de Afiliados                               |
| `/dashboard/admin/users`                     | Gestión de Usuarios                                |
| `/dashboard/admin/Payments`                  | Gestión de Pagos                                   |
| `/dashboard/admin/suggestions`               | Sugerencias / Feedback                             |
| `/dashboard/admin/settings`                  | Ajustes / Configuración                            |
| `/dashboard/admin/plans`                     | Planes del sistema                                 |

---

### 6. Dashboard Super Administrador (LayoutSuperAdmin)
| Ruta                                         | Descripción                                        |
| :------------------------------------------- | :------------------------------------------------- |
| `/dashboard/superadmin/start`                | Inicio / Dashboard del super admin                 |
| `/dashboard/superadmin/users`                | Gestión de Usuarios                                |
| `/dashboard/superadmin/Payments`           | Gestión de Pagos                                   |
| `/dashboard/superadmin/settings`            | Ajustes / Configuración                            |
| `/dashboard/superadmin/plans`                | Planes del sistema                                 |

---

### 7. Dashboard Afiliados (Layoutdashboard)
| Ruta                         | Descripción                                            |
| :--------------------------- | :----------------------------------------------------- |
| `/dashboard/affiliates`      | Dashboard para afiliados (con scroll especial)         |

---

## 🗺️ Esquema de Navegación

```
/
├── /                          ← 🏠 PÁGINA PRINCIPAL / LANDING PAGE
├── /despacho                  ← Landing Page de despacho
│
├─[ LEGALES ]─
│   ├── /aviso-legal
│   ├── /legal-warning
│   ├── /privacy
│   ├── /cookies-policy
│   └── /terms-and-conditions
│
├─[ AUTENTICACIÓN ]─
│   ├── /login
│   ├── /login-Email
│   └── /Register
│
├─[ USUARIO ]─ /dashboard/usuario/ ────────
│   ├── /summary
│   ├── /faith-of-life
│   ├── /properties
│   └── /beneficiaries
│
├─[ ADMIN ]─ /dashboard/admin/ ─────────────
│   ├── (root / vacío)
│   ├── /start
│   ├── /affiliates
│   ├── /users
│   ├── /Payments
│   ├── /suggestions
│   ├── /settings
│   └── /plans
│
├─[ SUPER ADMIN ]─ /dashboard/superadmin/ ─
│   ├── /start
│   ├── /users
│   ├── /Payments
│   ├── /settings
│   └── /plans
│
└─[ AFILIADOS ]─ /dashboard/affiliates ───
    └── (dashboard)
```

---

## 💡 Notas Técnicas

- **Rutas con punto (`.`)**: Existen versiones duplicadas con un punto al final del path (por ejemplo: `/summary.`, `/faith-of-life.`, etc.). Estas corresponden a guías o versiones de prueba/tutorial dentro del sistema.
- **`/prueba`**: Es una ruta de pruebas que redirige al componente `EditProfile`.
- **Separación por roles**: Las rutas están separadas según el tipo de usuario (usuario normal, admin, super admin, afiliados), cada uno con su propio componente de diseño (`Layout`, `LayoutAdmin`, `LayoutSuperAdmin`, `Layoutdashboard`).
- **Formato**: El sistema está construido con **React + React Router DOM (v6+)** en un entorno de desarrollo con Vite (`vite.config.ts`).

---

## 📚 Archivo Fuente

El mapeo completo de rutas se encuentra en:

> `src/Router.tsx`

Consultar dicho archivo para ver la implementación exacta y las importaciones de cada componente.

---

> Documento generado para facilitar la navegación y comprensión de la estructura de la aplicación Legacy.

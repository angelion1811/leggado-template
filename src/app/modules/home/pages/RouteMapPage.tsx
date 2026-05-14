import { Link } from "react-router-dom";

const RouteMapPage = () => {
  const sections = [
    {
      title: "🏠 Página Principal",
      description: "La página principal (Landing Page) del proyecto. Es la portada que funciona como el template armado conectando a todas las secciones internas.",
      links: [
        { label: "Landing Page (Página Principal)", path: "/" },
        { label: "Landing Page Despacho", path: "/despacho" }
      ]
    },
    {
      title: "📄 Páginas Legales y de Información",
      description: "Páginas legales e informativas de la aplicación.",
      links: [
        { label: "Aviso Legal", path: "/aviso-legal" },
        { label: "Legal Warning (Inglés)", path: "/legal-warning" },
        { label: "Privacidad", path: "/privacy" },
        { label: "Política de Cookies", path: "/cookies-policy" },
        { label: "Términos y Condiciones", path: "/terms-and-conditions" }
      ]
    },
    {
      title: "🔐 Autenticación",
      description: "Acceso al sistema, registro de usuarios y pruebas.",
      links: [
        { label: "Login (Correo)", path: "/login-Email" },
        { label: "Login General", path: "/login" },
        { label: "Registro de cuenta", path: "/Register" },
        { label: "Prueba (EditProfile)", path: "/prueba" }
      ]
    },
    {
      title: "👤 Dashboard Usuario",
      description: "Panel principal para usuarios registrados del sistema.",
      links: [
        { label: "Resumen / Summary", path: "/dashboard/usuario/summary" },
        { label: "Guía Summary", path: "/dashboard/usuario/summary." },
        { label: "Fe de Vida", path: "/dashboard/usuario/faith-of-life" },
        { label: "Guía Fe de Vida", path: "/dashboard/usuario/faith-of-life." },
        { label: "Propiedades", path: "/dashboard/usuario/properties" },
        { label: "Guía Propiedades", path: "/dashboard/usuario/properties." },
        { label: "Beneficiarios", path: "/dashboard/usuario/beneficiaries" },
        { label: "Guía Beneficiarios", path: "/dashboard/usuario/beneficiaries." }
      ]
    },
    {
      title: "🛠️ Dashboard Administrador",
      description: "Panel de administración del sistema.",
      links: [
        { label: "Inicio Admin", path: "/dashboard/admin/start" },
        { label: "Afiliados", path: "/dashboard/admin/affiliates" },
        { label: "Usuarios", path: "/dashboard/admin/users" },
        { label: "Pagos", path: "/dashboard/admin/Payments" },
        { label: "Sugerencias", path: "/dashboard/admin/suggestions" },
        { label: "Ajustes", path: "/dashboard/admin/settings" },
        { label: "Planes", path: "/dashboard/admin/plans" }
      ]
    },
    {
      title: "🌟 Dashboard Super Admin",
      description: "Panel de super administrador para control y gestión avanzada.",
      links: [
        { label: "Inicio Super Admin", path: "/dashboard/superadmin/start" },
        { label: "Usuarios", path: "/dashboard/superadmin/users" },
        { label: "Pagos", path: "/dashboard/superadmin/Payments" },
        { label: "Ajustes", path: "/dashboard/superadmin/settings" },
        { label: "Planes", path: "/dashboard/superadmin/plans" }
      ]
    },
    {
      title: "🤝 Dashboard Afiliados",
      description: "Panel especial para afiliados del sistema.",
      links: [ { label: "Afiliados", path: "/dashboard/affiliates" } ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50" style={{ paddingLeft: "1.5rem", paddingRight: "1.5rem", paddingTop: "3rem", paddingBottom: "3rem" }}>
      <div className="mx-auto max-w-5xl space-y-3">
        
        <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-indigo-600">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">MAPA DE NAVEGACIÓN INTERNO</h2>
          <p className="text-gray-600 mb-4">
            <strong>¿Qué es esta página?</strong> Es el template armado del proyecto. La página principal es el centro de conexión que tiene enlaces a toda la aplicación.
          </p>
          <p className="text-gray-600">
            Desde aquí puedes navegar rápidamente a cualquier sección del sistema sin necesidad de memorizar las URLs.
          </p>
        </div>

        {sections.map((section, index) => (
          <div 
            key={index} 
            className="bg-white shadow-sm rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              <div className="mb-3">
                <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{section.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {section.links.map((link, idx) => (
                  <Link 
                    key={idx} 
                    to={link.path} 
                    className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 active:bg-indigo-700 transition select-none"
                  >
                    {link.label} 
                    <span className="text-xs opacity-70 ml-2 border-l border-indigo-400 pl-2">Ir</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}

        <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50 p-5 text-sm text-blue-900">
          <h4 className="font-semibold mb-2">💡 Notas Técnicas</h4>
          <ul className="list-disc list-inside space-y-1">
            <li>Las rutas con punto al final (por ejemplo, <code>/summary.</code>) son versiones guía o tutoriales internos.</li>
            <li>Cada sección (Usuario, Admin, Super Admin, Afiliados) usa su propio Layout para mantener consistencia visual.</li>
            <li>Esta página es completamente navegable: haz clic en cualquier botón para acceder directamente.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RouteMapPage;

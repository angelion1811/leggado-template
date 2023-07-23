
export interface InfoTable {
  title: string;
  details1: string;
  details2: string;
  details3: string;
  link: string;
  link2: string;
  description: string;
  table: object;
}
export const InfoTable :InfoTable[] = [
  /*{
    title: "WordPress", 
    details1: "Estos datos no se comparten con terceros. Para más información, por favor, lee la política de privacidad de Complianz.",
    details3: "",
    link: "#", 
    description: "Funcional",

    table: [
      {
        title: "complianz_policy_id",
        link: "#",
        expiration: "365 Dias",
        func: "Función Almacenar la ID de la política de cookies aceptada"
      },
      {
        title: "complianz_consent_status",
        link: "#",
        expiration: "365 Dias",
        func: "Guardar preferencias de consentimiento de cookies"
      },
      {
        title: "cmplz_marketing",
        link: "#",
        expiration: "365 Dias",
        func: "Guardar preferencias de consentimiento de cookies"
      },
      {
        title: "cmplz_policy_id",
        link: "#",
        expiration: "365 Dias",
        func: "To store accepted cookie policy ID"
      },
      {
        title: "cmplz_functional",
        link: "#",
        expiration: "365 Dias",
        func: "Guardar preferencias de consentimiento de cookies"
      },
      {
        title: "cmplz_statistics-anonymous",
        link: "#",
        expiration: "365 Dias",
        func: "Guardar preferencias de consentimiento de cookies"
      },
      {
        title: "cmplz_event_*",
        link: "#",
        expiration: "365 Dias",
        func: "Guardar preferencias de consentimiento de cookies"
      },
      {
        title: "cmplz_consent_status",
        link: "#",
        expiration: "365 Dias",
        func: "Guardar preferencias de consentimiento de cookies"
      }
    ]
  },*/

  {
    title: "Instagram", 
    details1: "Usamos Instagram para mostrar publicaciones sociales recientes y/o botones sociales para compartir en redes sociales",
    details2: "Para más información, por favor, lee la ",
    details3: "política de privacidad de Instagram.",
    link: "https://cookiedatabase.org/service/instagram/", 
    link2: "https://privacycenter.instagram.com/policy/?entry_point=ig_help_center_data_policy_redirect",
    description: "Marketing/Seguimiento",

    table: [
      {
        SubTitle:"Marketing/Seguimiento",
        InfoTable: [
          {
            title: "actppresence",
            link: "https://cookiedatabase.org/cookie/instagram/actppresence-2/",
            expiration: "1 año",
            func: "Administrar la frecuencia de visualización de anuncios"
          },
        ]
      }
    ]
  },

  {
    title: "Facebook", 
    details1: "Usamos Facebook para mostrar publicaciones sociales recientes y/o botones sociales para compartir en redes sociales",
    details2: "Para más información, por favor, lee la ",
    details3: "política de privacidad de Facebook.",
    link: "https://cookiedatabase.org/service/facebook/", 
    link2: "https://www.facebook.com/policy/cookies",
    description: "Marketing/Seguimiento, Funcional",

    table: [
      {
      SubTitle:"Marketing/Seguimiento",
      InfoTable: [
      {
        title: "_fbc",
        link: "https://cookiedatabase.org/cookie/facebook/_fbc/",
        expiration: "2 años",
        func: "Almacenar la última visita"
      },
      {
        title: "fbm*",
        link: "https://cookiedatabase.org/cookie/facebook/fbm_/",
        expiration: "1 año",
        func: "Guardar detalles de la cuenta"
      },
      {
        title: "xs",
        link: "https://cookiedatabase.org/cookie/facebook/xs/",
        expiration: "3 meses",
        func: "Almacena una ID de sesión única"
      },
      {
        title: "fr",
        link: "https://cookiedatabase.org/cookie/facebook/fr/",
        expiration: "3 meses",
        func: "Habilitar la publicación de anuncios o retargeting"
      },
      {
        title: "_fbp",
        link: "https://cookiedatabase.org/cookie/facebook/_fbp/",
        expiration: "3 meses",
        func: "Almacenar y realizar un seguimiento de las visitas a través de múltiples sitios web"
      },
      {
        title: "datr",
        link: "https://cookiedatabase.org/cookie/facebook/datr/",
        expiration: "2 años",
        func: "Proporcionar prevención de fraude"
      },
      {
        title: "sb",
        link: "https://cookiedatabase.org/cookie/facebook/sb/",
        expiration: "2 años",
        func: "Guardar detalles del navegador"
      },
      {
        title: "*_fbm_",
        link: "https://cookiedatabase.org/cookie/facebook/_fbm_/",
        expiration: "1 año",
        func: "Guardar detalles de la cuenta"
      }
    ]
      },
      
      {
        SubTitle:"Funcional",
        InfoTable: [
        {
          title: "wd",
          link: "https://cookiedatabase.org/cookie/facebook/wd/",
          expiration: "1 semana",
          func: "Determinar la resolución de pantalla"
        },
        {
          title: "act",
          link: "https://cookiedatabase.org/cookie/facebook/act/",
          expiration: "90 días",
          func: "Mantener los usuarios logeados"
        },
        {
          title: "c_user",
          link: "https://cookiedatabase.org/cookie/facebook/c_user/",
          expiration: "90 días",
          func: "Almacenar un ID de usuario único"
        },
        {
          title: "csm",
          link: "https://cookiedatabase.org/cookie/facebook/csm/",
          expiration: "90 días",
          func: "Proporcionar prevención de fraude"
        },
        {
          title: "presence",
          link: "https://cookiedatabase.org/cookie/facebook/actppresence/",
          expiration: "sesión",
          func: "Almacenar y rastrear si la pestaña del navegador está activa"
        },
      ]
      },

      {
        SubTitle:"Propósito pendiente de investigación",
        InfoTable: [
        {
          title: "actppresence",
          link: "",
          expiration: "",
          func: ""
        },
      ]
      }
  ]
  },

  {
    title: "Complianz", 
    details1: "",
    details2: "Estos datos no se comparten con terceros. Para más información, por favor, lee la ",
    details3: "política de privacidad de Complianz.",
    link: "https://cookiedatabase.org/service/complianz/", 
    link2: "https://complianz.io/legal/privacy-statement/",
    description: "Funcional",

    table: [
      {
        SubTitle:"Funcional",
        InfoTable: [
          {
            title: "complianz_policy_id",
            link: "https://cookiedatabase.org/cookie/complianz/complianz_policy_id/",
            expiration: "365 días",
            func: "Almacenar la ID de la política de cookies aceptada"
          },

          {
            title: "complianz_consent_status",
            link: "https://cookiedatabase.org/cookie/complianz/complianz_consent_status/",
            expiration: "365 días",
            func: "Guardar preferencias de consentimiento de cookies"
          },

          {
            title: "cmplz_marketing",
            link: "https://cookiedatabase.org/cookie/complianz/cmplz_marketing/",
            expiration: "365 días",
            func: "Guardar preferencias de consentimiento de cookies"
          },

          {
            title: "cmplz_policy_id",
            link: "https://cookiedatabase.org/cookie/complianz/cmplz_policy_id/",
            expiration: "365 días",
            func: "To store accepted cookie policy ID"
          },

          {
            title: "cmplz_functional",
            link: "https://cookiedatabase.org/cookie/complianz/cmplz_functional/",
            expiration: "365 días",
            func: "Guardar preferencias de consentimiento de cookies"
          },

          {
            title: "cmplz_statistics-anonymous",
            link: "https://cookiedatabase.org/cookie/complianz/cmplz_statistics-anonymous/",
            expiration: "365 días",
            func: "Guardar preferencias de consentimiento de cookies"
          },

          {
            title: "cmplz_event_*",
            link: "https://cookiedatabase.org/cookie/complianz/cmplz_event_/",
            expiration: "365 días",
            func: "Guardar preferencias de consentimiento de cookies"
          },

          {
            title: "cmplz_consent_status",
            link: "https://cookiedatabase.org/cookie/complianz/cmplz_consent_status/",
            expiration: "365 días",
            func: "Guardar preferencias de consentimiento de cookies"
          },
        ]
      }
    ]
  },

  {
    title: "Google Analytics", 
    details1: "Usamos Google Analytics para estadísticas del sitio web",
    details2: "Para más información, por favor, lee la ",
    details3: "política de privacidad de Google Analytics.",
    link: "https://cookiedatabase.org/service/google-analytics/", 
    link2: "https://policies.google.com/privacy",
    description: "Estadísticas, Funcional",

    table: [
      {
        SubTitle:"Estadísticas",
        InfoTable: [
          {
            title: "_ga",
            link: "https://cookiedatabase.org/cookie/google-analytics/_ga/",
            expiration: "2 años",
            func: "Contar y rastrear páginas vistas"
          },
          {
            title: "_gid",
            link: "https://cookiedatabase.org/cookie/google-analytics/_gid/",
            expiration: "1 día",
            func: "Contar y rastrear páginas vistas"
          },
          {
            title: "_ga_*",
            link: "https://cookiedatabase.org/cookie/google-analytics/_ga_/",
            expiration: "1 año",
            func: "Contar y rastrear páginas vistas"
          },
        ]
      },

      {
        SubTitle:"Funcional",
        InfoTable: [
          {
            title: "_gat_UA-*",
            link: "https://cookiedatabase.org/cookie/google-analytics/_gat_ua-2/",
            expiration: "sesión",
            func: ""
          },
        ]
      }
    ]
  },

  {
    title: "MailOptin", 
    details1: "Usamos MailOptin para marketing automatizado (marketing por email automático)",
    details2: "Estos datos no se comparten con terceros.",
    details3: "",
    link: "https://cookiedatabase.org/service/mailoptin/", 
    link2: "",
    description: "Propósito pendiente de investigación",

    table: [
      {
        SubTitle:"Propósito pendiente de investigación",
        InfoTable: [
          {
            title: "mailoptin_settings_active-tab",
            link: "https://cookiedatabase.org/cookie/mailoptin/mailoptin_settings_active-tab/",
            expiration: "",
            func: ""
          },
        ]
      }
    ]

    
  },

  {
    title: "Google Adsense", 
    details1: "Usamos Google Adsense para mostrar anuncios.",
    details2: "Para más información, por favor, lee la ",
    details3: "política de privacidad de Google Adsense.",
    link: "https://cookiedatabase.org/service/google-adsense/", 
    link2: "https://policies.google.com/privacy",
    description: "Marketing/Seguimiento",

    table: [
      {
        SubTitle:"Marketing/Seguimiento",
        InfoTable: [
          {
            title: "_gcl_au",
            link: "https://cookiedatabase.org/cookie/google-adsense/_gcl_au/",
            expiration: "persistente",
            func: "Almacenar y realizar un seguimiento de las conversiones"
          },
          {
            title: "google_adsense_settings",
            link: "https://cookiedatabase.org/cookie/google-adsense/google_adsense_settings/",
            expiration: "persistente",
            func: "Habilitar la publicación de anuncios o retargeting"
          },
        ]
      }
    ]
  },

  {
    title: "Google Maps", 
    details1: "Usamos Google Maps para mostrar mapas.",
    details2: "Para más información, por favor, lee la ",
    details3: "política de privacidad de Google Maps.",
    link: "https://cookiedatabase.org/service/google-maps/", 
    link2: "https://policies.google.com/privacy",
    description: "Marketing/Seguimiento",

    table: [
      {
        SubTitle:"Marketing/Seguimiento",
        InfoTable: [
          {
            title: "Google Maps API",
            link: "https://cookiedatabase.org/cookie/google-maps/google-maps-api/",
            expiration: "nada",
            func: "Solicitar la dirección IP del usuario"
          },
        ]
      }
    ]
  },

  {
    title: "Varios", 
    details1: "",
    details2: "El intercambio de datos está pendiente de investigación",
    details3: "",
    link: "", 
    link2: "",
    description: "Propósito pendiente de investigación",

    table: [
      {
        SubTitle:"Propósito pendiente de investigación",
        InfoTable: [
          {
            title: "kadenceInfoboxStyle",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tTf",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tADu",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "t3D",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tTE",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tMQ",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tAE",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tTDe",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tADe",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tnsApp",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tPL",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tC",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "tTDu",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "mailoptin_connections_active-tab",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "ls.widget",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "kadenceColumnStyle",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "autience-displayed-visitor-*",
            link: "https://cookiedatabase.org/cookie/unknown-service/autience-displayed-visitor/",
            expiration: "",
            func: ""
          },
          {
            title: "session_id",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "email_id",
            link: "",
            expiration: "",
            func: ""
          },
          {
            title: "optinly_campaign_rule_6dcac44a-f0ff-47d4-9caf-3139bfb5166a",
            link: "",
            expiration: "",
            func: ""
          },
          
          {
            title: "sib_cuid",
            link: "",
            expiration: "",
            func: ""
          },
          
          {
            title: "optinly_campaign_rule_496dec3b-c82d-4027-8e63-0fef20283093",
            link: "",
            expiration: "",
            func: ""
          },
          
          {
            title: "optinly_shown_*",
            link: "https://cookiedatabase.org/cookie/unknown-service/optinly_shown_383c12d9-7bb5-457b-ba3a-366189b64cdb/",
            expiration: "",
            func: ""
          },
          
          {
            title: "optinly_campaign_rule_1b14be7e-0d24-45d3-8a05-db00719b467a",
            link: "",
            expiration: "",
            func: ""
          },
          
          {
            title: "id_page:::/cita-online/",
            link: "",
            expiration: "",
            func: ""
          },
        ]
      }
    ]
  },

];
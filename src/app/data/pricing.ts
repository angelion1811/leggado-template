export interface Opt {
  title: string;
  notPermited?: true;
}

export interface Pricing {
  title: string;
  price: number;
  top?: boolean;
  opt: Opt[];
  ribbon?:string;
}

export const PricingData: Pricing[] = [
  {
    title: "Plan Gratis",
    price: 0,
    opt: [
      {
        title: "Inventario actualizado",
      },
      {
        title: "Comunicación personal",
      },
      {
        title: "Abogados especialistas en sucesiones.",
      },
      {
        title: "Soporte técnico.",
        notPermited: true,
      },
      {
        title: "Acceso 24/7.",
        notPermited: true,
      },
      {
        title: "Opción extra de testamento",
        notPermited: true,
      },
      {
        title: "y Albacea Digital.",
        notPermited: true,
      },
    ],
  },
  {
    title: "Plan de inicio",
    price: 19,
    top: true,
    opt: [
      {
        title: "Inventario actualizado",
      },
      {
        title: "Comunicación personal",
      },
      {
        title: "Abogados especialistas en sucesiones.",
      },
      {
        title: "Soporte técnico.",
      },
      {
        title: "Acceso 24/7.",
      },
      {
        title: "Opción extra de testamento",
      },
      {
        title: "y Albacea Digital.",
      },
    ],
    ribbon: 'Premium'
  },
  {
    title: "Plan de Negocios",
    price: 29,
    opt: [
      {
        title: "Inventario actualizado",
      },
      {
        title: "Comunicación personal",
      },
      {
        title: "Abogados especialistas en sucesiones.",
      },
      {
        title: "Soporte técnico.",
      },
      {
        title: "Acceso 24/7.",
      },
      {
        title: "Opción extra de testamento",
        notPermited:true
      },
      {
        title: "y Albacea Digital.",
        notPermited:true
      },
    ],
  },
];

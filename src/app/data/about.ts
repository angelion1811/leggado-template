import { IconType } from "react-icons";
import { FaUserCog } from "react-icons/fa";
export interface About {
  title: string;
  Icon: IconType;
  details: string;
  secondary?: boolean;
}
export const AboutData: About[] = [
  {
    title: "Protege el futuro de tus hijos",
    details: `Tienes un periodo de prueba de 14
días para trastear y ver por dentro la
aplicación. No te pediremos datos
bancarios`,
    Icon: FaUserCog,
  },
  {
    title: "Registra y ordena cada uno de tus bienes digitales",
    details: `Existen más de 18 tipos de bienes. Creas
un inventario actualizado de todo tu
patrimonio online (emails, cuentas
bancarias, crypto, webs, hosting,
dominios, empresas y sociedades,
fondos indexados, deudas,
RRSS, clientes…)`,
    Icon: FaUserCog,
  },
  {
    title: "Activa la Fe de Vida",
    details: `Tenemos que saber si has abandonado esa
mala costumbre de seguir viviendo. Indica
la periodicidad de los avisos (mensual,
trimestral o anual). Si no contestas, te
llamaremos. Si no respondes a la llamada,
nos pondremos en contacto con el
beneficiario principal q`,
    Icon: FaUserCog,
  },
  {
    title: "Como opción extra,nombra a tu Albacea Digital.",
    details: `Si quieres ir más allá y designar a un miembro de
Leggado.Digital en tu testamento como responsable
de intermediar entre los beneficiarios y distribuir tu
herencia digital (contador-partidor), solo tienes que
rellenar el documento de “Generar Voluntades”,
hacer testamento y entregarlo ante notario.
Cuenta con nuestro asesoramiento
legal en el proceso.
`,
    Icon: FaUserCog,
  },
  {
    title: "Configura tu perfil",
    details: `Con tus datos personales.
Aceptamos cualquier foto, incluso la
de la boda de tu primo.
`,
    Icon: FaUserCog,
    secondary: true,
  },
  {
    title: "Designa a tus beneficiarios",
    details: `Serán avisados e informados, en caso de
fallecimiento o incapacidad invalidante.
Puedes nombrar a una o varias
personas, por bien concreto o por todo
tu patrimonio`,
    Icon: FaUserCog,
    secondary: true,
  },
  {
    title:
      "Accede y actualiza tu planificación patrimonial digital cuándo y dónde quieras",
    details: `Si te peleas con tu hermano, lo
eliminas del registro y listo. Añade,
cambia o elimina bienes digitales o
beneficiarios tantas veces como
quieras.`,
    Icon: FaUserCog,
    secondary: true,
  },
];

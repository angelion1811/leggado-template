import { ReactComponent as Security } from "../../assets/media/svg/Seguridad.svg";
export interface AboutDetails {
  title: string;
  details: string;
  Icon: any;
}
export const AboutDetailsData :AboutDetails[] = [
  {
    Icon: Security,
    title: "Abogados que aseguran tu pasta digital",
    details: `Leggado.Digital no es un simple software donde ordenar,
registrar y planificar tus bienes. Eso lo puedes hacer con
cualquier otra aplicación del mercado. La gran diferencia
es que esa información patrimonial está asegurada y
protegida por un equipo de abogados especialistas en
sucesiones que se encargarán de trasladarla a tus seres
queridos. Profesionales que hacen testamentos todos los
días, dividen herencias como grandes matemáticos y
median en conflictos familiares como solo lo hacen los
mejores negociadores`,
  },
  {
    Icon: Security,
    title: "Informamos como humanos, no como máquinas",
    details: `En el momento que no respondas a la Fe de Vida, nuestro
equipo de abogados expertos en sucesiones se pondrán
en contacto, de forma inmediata, con el beneficiario
principal que hayas señalado en la aplicación. Tanto por
email como por teléfono, insistiremos hasta lograr una
respuesta. Una vez localizado, le haremos llegar toda la
información de tus bienes digitales. No habrá ni robots, ni
chats, ni automatizaciones frías y deshumanizadas que
pueden fallar. Solo una voz amiga al otro lado del
teléfono.`,
  },
  {
    Icon: Security,
    title: "Tecnología segura con cabeza",
    details: `Casi ninguna tecnología está libre de hackeo. Que se lo
digan a Zuckerberg o a la NASA. Por eso, además de
aplicar un sistema de encriptación en Leggado.Digital y
una capa de seguridad extra con restricciones de IPs,
también usamos la cabeza.
Al registrar el catálogo de bienes, no se incluyen las
contraseñas ni claves de acceso, solo la ubicación física
de las mismas. De esta forma, mantenemos la puerta
lejos de la llave que la abre.
`,
  },
];

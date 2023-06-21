import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
import { ReactComponent as Afiliados } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Afiliados.svg"
import { ReactComponent as Usuarios } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Usuarios.svg"
import { ReactComponent as Pagos } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Pagos.svg"
import { ReactComponent as Sugerencias } from "../../assets/media/svg/ADMIN Y SUPERADMIN/sugerencias.svg"






export interface SidebarOption {
  id: number;
  title: string;
  Icon: IconType;
  url: string;
}

export const sidebarDataSuperAdmin: SidebarOption[] = [
  {
    id: 10,
    title: "Inicio",
    url: "/dashboard/superadmin/start",
    Icon: MdDashboard,
  },
  {
    id: 20,
    title: "Afiliados",
    url: "/dashboard/superadmin/affiliates",
    Icon: Afiliados,
  },
  {
    id: 30,
    title: "Usuarios",
    url: "/dashboard/superadmin/users",
    Icon: Usuarios,
  },
  {
    id: 40,
    title: "Pagos",
    url: "/dashboard/superadmin/Payments",
    Icon: Pagos,
  },
  {
    id: 50,
    title: "Sugerencias",
    url: "/dashboard/superadmin/suggestions",
    Icon: Sugerencias,
  },
];

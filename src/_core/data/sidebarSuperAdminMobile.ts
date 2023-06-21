import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
//import { ReactComponent as Afiliados } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Afiliados.svg"
import { ReactComponent as Usuarios } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Usuarios.svg"
import { ReactComponent as Pagos } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Pagos.svg"
//import { ReactComponent as Sugerencias } from "../../assets/media/svg/ADMIN Y SUPERADMIN/sugerencias.svg"
import { ReactComponent as Ajustes } from '../../assets/media/svg/ADMIN Y SUPERADMIN/ajustes.svg'






export interface SidebarOption {
  id: number;
  title: string;
  Icon: IconType;
  url: string;
}

export const sidebarDataSuperAdminMobile: SidebarOption[] = [
  {
    id: 10,
    title: "inicio",
    url: "/dashboard/superadmin/start",
    Icon: MdDashboard,
  },
  {
    id: 20,
    title: "usuarios",
    url: "/dashboard/superadmin/users",
    Icon: Usuarios,
  },
  {
    id: 30,
    title: "pagos",
    url: "/dashboard/superadmin/Payments",
    Icon: Pagos,
  },
  {
    id: 40,
    title: "Ajustes",
    url: "/dashboard/superadmin/settings",
    Icon: Ajustes,
  },
];

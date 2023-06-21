import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
import { ReactComponent as Usuarios } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Usuarios.svg"
import { ReactComponent as Pagos } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Pagos.svg"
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
    url: "/dashboard/start",
    Icon: MdDashboard,
  },
  {
    id: 30,
    title: "usuarios",
    url: "/dashboard/",
    Icon: Usuarios,
  },
  {
    id: 40,
    title: "pagos",
    url: "/dashboard/",
    Icon: Pagos,
  },
  {
    id: 50,
    title: "Ajustes",
    url: "/dashboard/",
    Icon: Ajustes,
  },
];

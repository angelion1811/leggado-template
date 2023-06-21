import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
import { ReactComponent as Usuarios } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Usuarios.svg"
import { ReactComponent as Pagos } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Pagos.svg"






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
    url: "/dashboard/",
    Icon: MdDashboard,
  },
  {
    id: 20,
    title: "Usuarios",
    url: "/dashboard/",
    Icon: Usuarios,
  },
  {
    id: 30,
    title: "Pagos",
    url: "/dashboard/",
    Icon: Pagos,
  },
];

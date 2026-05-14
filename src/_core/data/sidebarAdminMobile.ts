import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
import { ReactComponent as Afiliados } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Afiliados.svg"
import { ReactComponent as Usuarios } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Usuarios.svg"
import { ReactComponent as Pagos } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Pagos.svg"
import { ReactComponent as Sugerencias } from "../../assets/media/svg/ADMIN Y SUPERADMIN/sugerencias.svg"
import { ReactComponent as Ajustes } from '../../assets/media/svg/ADMIN Y SUPERADMIN/ajustes.svg'






export interface SidebarOption {
  id: number;
  title: string;
  Icon: IconType;
  url: string;
}

export const sidebarDataAdminMobile: SidebarOption[] = [
  {
    id: 10,
    title: "inicio",
    url: "/dashboard/admin/start",
    Icon: MdDashboard,
  },
  {
    id: 20,
    title: "afiliados",
    url: "/dashboard/admin/affiliates",
    Icon: Afiliados,
  },
  {
    id: 30,
    title: "usuarios",
    url: "/dashboard/admin/users",
    Icon: Usuarios,
  },
  {
    id: 40,
    title: "pagos",
    url: "/dashboard/admin/Payments",
    Icon: Pagos,
  },
  {
    id: 50,
    title: "sugerencias",
    url: "/dashboard/admin/suggestions",
    Icon: Sugerencias,
  },
  {
    id: 60,
    title: "Ajustes",
    url: "/dashboard/admin/settings",
    Icon: Ajustes,
  },
];

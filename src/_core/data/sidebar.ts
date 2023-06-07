import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
import { ReactComponent as Beneficiaries } from "../../assets/media/svg/ADMIN Y SUPERADMIN/Usuarios.svg";

export interface SidebarOption {
  id: number;
  title: string;
  Icon: IconType;
  url: string;
}

export const sidebarData: SidebarOption[] = [
  {
    id: 10,
    title: "Resumen",
    url: "/dashboard/summary",
    Icon: MdDashboard,
  },
  {
    id: 20,
    title: "Beneficiarios",
    url: "/dashboard/beneficiaries",
    Icon: MdDashboard,
  },
  {
    id: 30,
    title: "Bienes",
    url: "/dashboard/properties",
    Icon: MdDashboard,
  },
  {
    id: 40,
    title: "Fe de vida",
    url: "/dashboard/faith-of-life",
    Icon: MdDashboard,
  },
];

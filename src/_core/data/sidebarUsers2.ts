import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
export interface SidebarOption {
  id: number;
  title: string;
  Icon: IconType;
  url: string;
}

export const sidebarDataUsers2: SidebarOption[] = [
  {
    id: 10,
    title: "inicio",
    url: "/dashboard/start",
    Icon: MdDashboard,
  },
  {
    id: 20,
    title: "afiliados",
    url: "/dashboard/affiliates",
    Icon: MdDashboard,
  },
  {
    id: 30,
    title: "usuarios",
    url: "/dashboard/users",
    Icon: MdDashboard,
  },
  {
    id: 40,
    title: "pagos",
    url: "/dashboard/Payments",
    Icon: MdDashboard,
  },
  {
    id: 50,
    title: "sugerencias",
    url: "/dashboard/suggestions",
    Icon: MdDashboard,
  },
];

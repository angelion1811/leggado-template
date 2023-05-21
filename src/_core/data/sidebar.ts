import { IconType } from 'react-icons';
import { MdDashboard} from 'react-icons/md'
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
    url: "/resumen",
    Icon: MdDashboard,
  },
  {
    id: 20,
    title: "Beneficiarios",
    url: "/beneficiarios",
    Icon: MdDashboard,
  },
  {
    id: 30,
    title: "Bienes",
    url: "/bienes",
    Icon: MdDashboard,
  },
  {
    id: 40,
    title: "Fe de vida",
    url: "/fe-de-vida",
    Icon: MdDashboard,
  },
];

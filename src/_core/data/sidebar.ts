
import { ReactComponent as Inicio } from '../../assets/media/svg/DASHBOARD USUARIO/inicio.svg'
import { ReactComponent as Beneficiarios } from '../../assets/media/svg/DASHBOARD USUARIO/usuarioAgg.svg'
import { ReactComponent as Bienes } from '../../assets/media/svg/DASHBOARD USUARIO/bienes.svg'
import { ReactComponent as Fe } from '../../assets/media/svg/DASHBOARD USUARIO/corazon.svg'


export interface SidebarOption {
  id: number;
  title: string;
  Icon: any;
  url: string;
}

export const sidebarData: SidebarOption[] = [
  {
    id: 10,
    title: "Resumen",
    url: "/dashboard/usuario/summary",
    Icon: Inicio,
  },
  {
    id: 20,
    title: "Beneficiarios",
    url: "/dashboard/usuario/beneficiaries",
    Icon: Beneficiarios,
  },
  {
    id: 30,
    title: "Bienes",
    url: "/dashboard/usuario/properties",
    Icon: Bienes,
  },
  {
    id: 40,
    title: "Fe de vida",
    url: "/dashboard/usuario/faith-of-life",
    Icon: Fe,
  },
];

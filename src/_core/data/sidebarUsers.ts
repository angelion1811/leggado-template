/* eslint-disable @typescript-eslint/no-explicit-any */

import { ReactComponent as Inicio } from '../../assets/media/svg/DASHBOARD USUARIO/inicio.svg'


export interface SidebarOption {
  id: number;
  title: string;
  Icon: any;
  url: string;
}

export const sidebarDataUsers: SidebarOption[] = [
  {
    id: 10,
    title: "Dashboard",
    url: "/dashboard/usuario/dashboard",
    Icon: Inicio,
  }
];

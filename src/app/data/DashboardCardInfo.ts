import { ReactComponent as USUARIOS } from '../../assets/media/svg/ADMIN Y SUPERADMIN/USUARIOS2.svg'
import { ReactComponent as PAGOS } from '../../assets/media/svg/ADMIN Y SUPERADMIN/PAGOS2.svg'
import { ReactComponent as AFILIADOS } from '../../assets/media/svg/ADMIN Y SUPERADMIN/AFILIADOS2.svg'

export const DashboardCardInfo = {
  first: [
    {
      title: "VENTAS",
      Icon: USUARIOS,
      cantidad: "1,520",
      color: "[#312976]",
      fill: "fill-[#312976]",
      porcentaje: 12,
      signo: "+"
    },
    {
      title: "INGRESOS",
      Icon: PAGOS,
      cantidad: "1,520",
      color: "[#4B9E65]",
      fill: "fill-[#4B9E65]",
      porcentaje: 12,
      signo: "+"
    },
    {
      title: "COMPARTIDO",
      Icon: AFILIADOS,
      cantidad: "1,520",
      color: "[#F1A300]",
      fill: "fill-[#F1A300]",
      porcentaje: 12,
      signo: "-"
    },
  ]
}
  
import { ReactComponent as Bienes } from '../../assets/media/svg/DASHBOARD USUARIO/housecheck.svg'
import { ReactComponent as Euro } from '../../assets/media/svg/ADMIN Y SUPERADMIN/PAGOS2.svg'
import { ReactComponent as Beneficiarios } from '../../assets/media/svg/DASHBOARD USUARIO/House.svg'

export const SummaryCardInfo = {
  first: [
    {
      title: "TOTAL BIENES",
      Icon: Bienes,
      cantidad: "35 Bienes",
      text: "text-[#312976]"
    },
    {
      title: "VALOR DE BIENES",
      Icon: Euro,
      cantidad: "€1,520",
      text: "text-[#4B9E65]"
    },
    {
      title: "BENEFICIARIOS",
      Icon: Beneficiarios,
      cantidad: "5 Beneficiarios",
      text: "text-[#F1A300]"
    },
  ]
}
  
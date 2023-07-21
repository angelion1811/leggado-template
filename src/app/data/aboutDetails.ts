/* eslint-disable @typescript-eslint/no-explicit-any */

import  Abogado  from "../../assets/media/images/Abogados.webp";
import Informamos from "../../assets/media//images/Informamos.webp";
import Tecnología from "../../assets/media/images/Tecnologia.webp";

export interface AboutDetails {
  title: string;
  details: string;
  Icon: any;
}
export const AboutDetailsData :AboutDetails[] = [
  {
    Icon: Abogado,
    title: "title1",
    details: "details1",
  },
  {
    Icon: Informamos,
    title: "title2",
    details: "details2"
  },
  {
    Icon: Tecnología,
    title: "title3",
    details: "details3",
  },
];

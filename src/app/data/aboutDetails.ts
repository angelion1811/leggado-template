import { ReactComponent as Security } from "../../assets/media/svg/Seguridad.svg";
export interface AboutDetails {
  title: string;
  details: string;
  Icon: any;
}
export const AboutDetailsData :AboutDetails[] = [
  {
    Icon: Security,
    title: "title1",
    details: "details1",
  },
  {
    Icon: Security,
    title: "title2",
    details: "details2"
  },
  {
    Icon: Security,
    title: "title3",
    details: "details3",
  },
];

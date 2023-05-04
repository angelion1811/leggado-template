import { IconType } from "react-icons"
import { Link } from "react-router-dom";

interface Props {
  Icon: IconType,
  url: string;
}
export const LinkIconsNavigate = ({ Icon, url }: Props) => {
  return (
    <Link
      className="text-lg text-white font-normal opacity-80 hover:opacity-100 transition-colors duration-150
      no-underline mr-2 last:mr-0"
      to={url}
    >
      <Icon className="text-lg" />
    </Link>
  )
}

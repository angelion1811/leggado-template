import { Link } from "react-router-dom";

interface Props {
  title: string;
  url: string;
}
export const LinkNavigate = ({ title, url }: Props) => {
  return (
    <Link
      className="text-lg text-white font-normal opacity-80 hover:opacity-100 transition-colors duration-150
      no-underline"
      to={url}
    >
      {title}
    </Link>
  );
};

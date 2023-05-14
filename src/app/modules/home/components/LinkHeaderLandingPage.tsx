import { Link } from "react-router-dom";

interface Props {
  title: string;
  url: string;
}
export const LinkHeaderLandingPage = ({ title, url }: Props) => {
  return (
    <li className="relative">
      <Link
        to={url}
        className="hover:text-external font-semibold py-[29px] px-[25px] inline-block transition-all
      duration-300 no-underline bg-transparent cursor-pointer group text-gray-800 opacity-80 text-lg
      "
      >
        {title}
        <span className="block bg-external bg-opacity-0 h-[2px] group-hover:bg-opacity-100 transition-all duration-300" />
      </Link>
    </li>
  );
};

import { Link } from "react-router-dom";

interface Props {
  title: string;
  url: string;
  click: () => void;
}
export const MenuMobileLandingPage = ({ title, url, click }: Props) => {
  return (
    <li className="max-w-7xl w-full mx-auto">
      <Link
        to={url}
        onClick={() => click()}
        className="hover:text-external font-semibold py-[29px] px-[25px] inline-block transition-all
        duration-300 no-underline bg-transparent cursor-pointer group text-gray-800 opacity-80 text-lg"
      >
        <div className="w-full ml-3 flex items-center">{title}</div>
      </Link>
    </li>
  );
};

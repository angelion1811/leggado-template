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
        className="px-5 sm:px-10 h-12 flex items-center text-text-gray-800 no-underline bg-transparent text-2xl"
      >
        <div className="w-full ml-3 flex items-center">{title}</div>
      </Link>
    </li>
  );
};

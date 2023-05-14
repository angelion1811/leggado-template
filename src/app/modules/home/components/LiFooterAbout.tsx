import { Link } from "react-router-dom";

interface Props {
  title: string;
  url: string;
}
export const LiFooterAbout = ({ title, url }: Props) => {
  return (
    <li className="relative">
      <Link to={url} className="py-4 px-6 pl-0 lg:pl-6 last:pr-0 text-white text-lg opacity-90 hover:text-external
      transition-colors duration-200 group">
        {title}
        <span className="lg:block w-3/4 bg-external bg-opacity-0 hidden h-[2px] group-hover:bg-opacity-100 transition-all duration-300 ml-6 lg:ml-0" />
      </Link>
    </li>
  )
}

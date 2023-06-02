import { Link } from "react-router-dom";
import { SidebarOption } from "../../data/sidebar";

interface Props {
  item: SidebarOption;
  click: () => void;
}
export const MenuNavbarMobileAdmin= ({ item, click }: Props) => {
  const { Icon, title, url } = item;
  return (
    <li className="max-w-7xl w-full mx-auto">
      <Link
        to={url}
        onClick={() => click()}
        className="px-5 sm:px-10 h-12 flex items-center text-white no-underline bg-transparent text-2xl"
      >
        <svg className="w-[10%]">
          <Icon stroke={"white"} className="text-main"/>
        </svg>
        <div className="w-full ml-3 flex items-center text-main">{title}</div>
      </Link>
    </li>
  );
};

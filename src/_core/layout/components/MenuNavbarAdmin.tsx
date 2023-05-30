import { NavLink } from "react-router-dom";
import { SidebarOption } from "../../data/sidebar";

interface Props {
  item: SidebarOption;
}

export const MenuNavbarAdmin = ({ item }: Props) => {
  const { Icon, title, url } = item;
  return (
    <li>
      <NavLink
        to={url}
        className={({ isActive }) => `side-menu font-bold ${isActive ? 'side-menu--active' : 'tooltipstered'} `}
      >
        <div className="side-menu__icon__2 text-main mr-2">
          <svg className="box-container w-5 h-5">
            <Icon/>
          </svg>
        </div>
        <div className="side-menu__title__2 text-main font-bold ">
          {title}
        </div>
      </NavLink>
    </li>
  );
};

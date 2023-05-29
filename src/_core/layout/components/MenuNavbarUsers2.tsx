import { NavLink } from "react-router-dom";
import { SidebarOption } from "../../data/sidebar";

interface Props {
  item: SidebarOption;
}
const active = true;
export const MenuNavbarUsers2 = ({ item }: Props) => {
  const { Icon, title, url } = item;
  return (
    <li>
      <NavLink
        to={url}
        className={({ isActive }) => `side-menu font-bold ${isActive ? 'side-menu--active' : 'tooltipstered'} `}
      >
        <div className="side-menu__icon__2 text-main">
          <Icon />
        </div>
        <div className="side-menu__title__2 text-main font-bold ">
          {title}
        </div>
      </NavLink>
    </li>
  );
};

import { NavLink } from "react-router-dom";
import { SidebarOption } from "../../data/sidebar";

interface Props {
  item: SidebarOption;
}
const active = true;
export const MenuNavbar = ({ item }: Props) => {
  const { Icon, title, url } = item;
  return (
    <li>
      <NavLink
        to={url}
        className={({ isActive }) => `side-menu text-xl ${isActive ? 'side-menu--active' : 'tooltipstered'} `}
      >
        <div className="side-menu__icon">
          <Icon stroke={active ? 'black' : 'white'} />
        </div>
        <div className="side-menu__title">
          {title}
        </div>
      </NavLink>
    </li>
  );
};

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
        className={({isActive}) => {
          return (`${isActive ? `bg-[rgb(19,116,175,0.2)]`: ``} side-menu2 font-bold`
          )
        }
        }
      >
        <div className="side-menu__icon__2 text-main mr-2">
          <svg className="box-container w-5 h-5 fill-main">
            <Icon/>
          </svg>
        </div>
        <div className={`side-menu__title__2 text-main font-bold `}>
          {title}
        </div>
      </NavLink>
    </li>
  );
};

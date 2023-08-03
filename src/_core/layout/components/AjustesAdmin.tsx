/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactComponent as ajustes } from '../../../assets/media/svg/ADMIN Y SUPERADMIN/ajustes.svg'
import { NavLink } from "react-router-dom"

export const  AjustesAdmin = () => {
  const Icon = ajustes
  return (
    <li>
      <NavLink to="/dashboard/admin/settings" 
          className={({isActive}) => {return (`${isActive ? `bg-[rgb(19,116,175,0.2)]`: ``}  side-menu2 font-bold`)}}
        >
      <div className="relative flex dropdown">
          <div className="side-menu__icon__2 text-main mr-2">
            <svg className="box-container w-5 h-5 fill-main">
              <Icon/>
            </svg>
          </div>
          <div className={`side-menu__title__2 text-main font-bold`}>
            <div className="row">
              <div className="col col-5">
                <span>
                  Ajustes
                </span>
              </div>
            </div>
          </div>
      </div>
      </NavLink>
    </li>
  )
}

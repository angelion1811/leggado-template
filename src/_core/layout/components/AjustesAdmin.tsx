/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react"
import { ReactComponent as ajustes } from '../../../assets/media/svg/ADMIN Y SUPERADMIN/ajustes.svg'
import { RiArrowDownSFill } from "react-icons/ri"
import { Link, NavLink } from "react-router-dom"

export const AjustesAdmin = () => {
  const [show, setShow] = useState(false)
  const Icon = ajustes
  return (
    <li>
      <div className="relative flex dropdown">
        <NavLink to="/dashboard/admin/settings" 
          className={({isActive}) => {return (`${isActive ? `bg-[rgb(19,116,175,0.2)]`: ``}  side-menu2 font-bold`)}}
        >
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
              <div className="col col-2" onClick={() => setShow(prev => !prev)} >
                <div className="">
                    <span className=" text-2xl cursor-pointer text-main">
                          <RiArrowDownSFill />
                    </span>
                </div>
              </div>
              <div className={`col col-11  col-offset-1 ${show ? 'show' : ''}`}>
                <div className={`dropdown-box mt-5 absolute w-full top-3 right-0 z-20 ${show ? 'show' : ''}`}>
                  <div className="dropdown-box__content box bg-white text-main text-base">
                    <div className="pl-12 flex-cols justify-end">
                      <Link className="flex items-center pr-0 transition duration-300 ease-in-out hover:bg-[#f1f5f8] rounded-md" to="">Modificar planes</Link>
                      <Link className="flex items-center pr-0 transition duration-300 ease-in-out hover:bg-[#f1f5f8] rounded-md" to="">Cambiar colores</Link>
                      <Link className="flex items-center pr-0 transition duration-300 ease-in-out hover:bg-[#f1f5f8] rounded-md" to="">Cambiar logo</Link>
                      <Link className="flex items-center pr-0 transition duration-300 ease-in-out hover:bg-[#f1f5f8] rounded-md" to="">Cambiar Favicon</Link>
                      <Link className="flex items-center pr-0 transition duration-300 ease-in-out hover:bg-[#f1f5f8] rounded-md" to="">Método de pago </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          
          </div>
        </NavLink>
      </div>
      <div
        className={`${show ? 'block opacity-0' : 'hidden'} fixed w-screen h-screen z-[19] opacity-0 bottom-0 top-0 right-0 left-0 bg-black bg-opacity-40`}
        onClick={() => setShow(false)}
      />
    </li>
  )
}

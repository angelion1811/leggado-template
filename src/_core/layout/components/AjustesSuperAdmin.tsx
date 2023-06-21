import { useState } from "react"
import { ReactComponent as ajustes } from '../../../assets/media/svg/ADMIN Y SUPERADMIN/ajustes.svg'
import { RiArrowDownSFill } from "react-icons/ri"
import { Link } from "react-router-dom"

export const AjustesSuperAdmin = () => {
  const [show, setShow] = useState(false)
  const Icon = ajustes
  return (
    <>
      <Link to="/dashboard/superadmin/settings" className="mt-4 pl-2 flex justify-center relative dropdown">
          <svg className="box-container w-5 h-5 mr-3">
            <Icon/>
          </svg>
          <div className="">
            <h2 className="text-main font-bold text-sm md:text-base">Ajustes</h2>
          </div>

        <div className="ml-12">
          <span onClick={() => setShow(prev => !prev)} className=" text-2xl cursor-pointer text-main">
                <RiArrowDownSFill />
          </span>
      </div>
        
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
      </Link>
      <div
        className={`${show ? 'block opacity-0' : 'hidden'} fixed w-screen h-screen z-[19] opacity-0 bottom-0 top-0 right-0 left-0 bg-black bg-opacity-40`}
        onClick={() => setShow(false)}
      />
    </>
  )
}

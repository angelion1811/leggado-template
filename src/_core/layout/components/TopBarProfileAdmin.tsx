import { useState } from "react"
import { FaUser } from "react-icons/fa"
import { RiArrowDownSFill } from "react-icons/ri"
import { Link } from "react-router-dom"

import { ModalUsers } from "../../../app/modules/home/components/modalUsers"
import { EditProfileSuperAdmin } from "../../../app/modules/home/components/modalEditProfileSuperAdmin"

export const TopBarProfileAdmin = () => {
  const [show, setShow] = useState(false)

  
  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}
  return (
    <>

      <ModalUsers isOpen={isOpen}>
        <EditProfileSuperAdmin close={closeModal} />
      </ModalUsers>

      <div className="flex items-end relative dropdown">
        <div className="text-3xl md:text-4xl mb-2 mr-2 text-white">
          <FaUser />
        </div>
        <div>
          <div className="flex justify-start items-center">
            <h2 className="text-white font-bold text-sm md:text-lg">Ángel Selsdedos Gavira</h2>
            <span onClick={() => setShow(prev => !prev)} className="text-2xl cursor-pointer text-white">
              <RiArrowDownSFill />
            </span>
          </div>
          <p className="text-white font-medium text-sm md:text-base">mi perfil</p>
        </div>
        <div className={`dropdown-box mt-10 absolute w-full top-3 right-0 z-20 ${show ? 'show' : ''}`}>
          <div className="dropdown-box__content box bg-white text-main text-base">
            <div className="p-2">
              <button className="flex items-center px-3 transition duration-300 ease-in-out hover:bg-[#f1f5f8] rounded-md" onClick={()=>openModal()}>Configuración de perfil</button>
              <Link className="un_one flex items-center px-3 transition duration-300 ease-in-out hover:bg-[#f1f5f8] rounded-md" to="">Cerrar sesión</Link>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`${show ? 'block opacity-0' : 'hidden'} fixed w-screen h-screen z-[19] opacity-0 bottom-0 top-0 right-0 left-0 bg-black bg-opacity-40`}
        onClick={() => setShow(false)}
      />
    </>
  )
}

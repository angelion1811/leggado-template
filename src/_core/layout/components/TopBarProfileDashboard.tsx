import { useState } from "react"
import { FaUser } from "react-icons/fa"
import { RiArrowDownSFill } from "react-icons/ri"
import { Link } from "react-router-dom"
import { ModalUsers } from "../../../app/modules/home/components/modalUsers"
import { EditProfile } from "../../../app/modules/home/components/modalEditProfile"
import { ReactComponent as User} from "../../../assets/media/svg/users.svg"
import { ReactComponent as Help} from "../../../assets/media/svg/help.svg"
import { ReactComponent as Off} from "../../../assets/media/svg/off.svg"

export const TopBarProfileDashboard = () => {
  const [show, setShow] = useState(false)
  
  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}

  return (
    <>
      <ModalUsers isOpen={isOpen}>
        <EditProfile close={closeModal} />
      </ModalUsers>

      <div className="flex items-end relative dropdown">
        <div className="text-2xl md:text-4xl mb-2 mr-2 text-main">
          <FaUser />
        </div>
        <div>
          <div className="flex justify-start items-center">
            <h2 className="text-main font-bold md:text-lg">Kevin Anderson</h2>
            <span onClick={() => setShow(prev => !prev)} className="text-2xl cursor-pointer">
              <RiArrowDownSFill />
            </span>
          </div>
          <p className="text-main font-medium md:text-base">admin</p>
        </div>
        <div className={`dropdown-box mt-10 absolute w-full top-3 right-0 z-20 ${show ? 'show' : ''}`}>
          <div className="dropdown-box__content box text-main text-base ">
            <div className="p-2 bg-main rounded-[0.5rem]">
              <div className="text-center text-white font-bold text-lg">Kevin Anderson</div>
              <div className="text-center text-[#cbd5e1] text-sm">Administrador</div>
              <button className="border-t border-[rgb(148,163,184,0.5)] flex py-3 w-[100%] transition duration-300 ease-in-out hover:bg-[rgb(191,219,254,0.5)] text-white" onClick={()=>openModal()}>
              <div className="row w-[2.5rem] m-0 p-0 justify-center items-center">
                  <div className="col-6 m-0 p-0 rounded-full">
                    <User className="w-[100%] h-[100%] fill-white"/>
                  </div>
                </div>
                Mi perfil
              </button>
              <Link className="border-t border-[rgb(148,163,184,0.5)] flex py-3 transition duration-300 ease-in-out hover:bg-[rgb(191,219,254,0.5)] text-white" to="">
                <div className="row w-[2.5rem] m-0 p-0 justify-center items-center">
                  <div className="col-6 m-0 p-0">
                    <Help className="w-[100%] h-[100%] stroke-white"/>
                  </div>
                </div>

                ¿Necesitas ayuda?
              </Link>
              <Link className="border-t border-[rgb(148,163,184,0.5)] flex py-3 transition duration-300 ease-in-out hover:bg-[rgb(191,219,254,0.5)] text-white" to="">
                <div className="row w-[2.5rem] m-0 p-0 justify-center items-center">
                  <div className="col-6 m-0 p-0">
                    <Off className="w-[100%] h-[100%] fill-white"/>
                  </div>
                </div>
                Cerrar sesión
              </Link>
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

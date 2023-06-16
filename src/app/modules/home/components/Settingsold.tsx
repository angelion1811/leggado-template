import { ReactComponent as CambiarLogo } from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/cambiar logo.svg"
import { ReactComponent as Modificar} from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/modificar planes.svg"
import { ReactComponent as Colores} from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/cambiar colores.svg"
import { ReactComponent as Favicon} from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/cambiar favicon.svg"
import {ReactComponent as pago} from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/metodo de pago.svg"
import { ModalUsers } from "./modalUsers";
import { useState } from "react";
import { EditFavicon } from "./EditFavicon";
import { EditLogo } from "./EditLogo"
import { EditPaymentMethod } from "./EditPaymentMethod"
import { EditColor } from "./EditColor"


export const Settingsold = () => {
    const Icon1 = Modificar;
    const Icon2 = Colores;
    const Icon3 = CambiarLogo;
    const Icon4 = Favicon;
    const Icon5 = pago;

    const [isOpen, setOpen] = useState(false);
    function openModal() {setOpen(true)}
    function closeModal() {setOpen(false)}

    const [isOpen2, setOpen2] = useState(false);
    function openModal2() {setOpen2(true)}
    function closeModal2() {setOpen2(false)}

    const [isOpen3, setOpen3] = useState(false);
    function openModal3() {setOpen3(true)}
    function closeModal3() {setOpen3(false)}

    const [isOpen4, setOpen4] = useState(false);
    function openModal4() {setOpen4(true)}
    function closeModal4() {setOpen4(false)}
    return (
        <>
            <ModalUsers isOpen={isOpen}>
                <EditFavicon close={closeModal}/>
            </ModalUsers>
            <ModalUsers isOpen={isOpen2}>
                <EditLogo close={closeModal2}/>
            </ModalUsers>
            <ModalUsers isOpen={isOpen3}>
                <EditPaymentMethod close={closeModal3}/>
            </ModalUsers>
            <ModalUsers isOpen={isOpen4}>
                <EditColor close={closeModal4}/>
            </ModalUsers>
            
            <div className="row m-5 p-0 h-full md:h-[80%] bg-white shadow-[0_0_20px_rgba(0,0,0,0.2)]  rounded-3xl jutify-center">
                <div className="col-12 ">
                    <div className="-mb-5 ">
                        <div className="p-1 pl-10">
                            <h1 className="text-2xl xl:text-2xl font-bold font-sans text-main">Ajustes</h1>
                        </div>
                    </div>

                    <div className="row m-0 pt-5 min-h-[px] h-full md:h-[90%] justify-center ">
                        
                        <div className="col-10 md:col-3 mx-[1%]">
                            
                            <button className="mt-3  box-container w-[100%] h-[80%] md:h-[95%] relative bg-white rounded-[2.5rem] shadow-[0_0_20px_rgba(0,0,0,0.5)] active:bg-blue-300 overflow-hidden"
                            onClick={()=>open("/dashboard/plans")}>
                                <div className="absolute inset-x-[10%] top-0">
                                    <h1 className="text-[5vw] md:text-[2vw] font-bold font-sans text-main">Modificar Planes</h1>
                                </div>
                                <div className="box-container w-[17%] sm:w-[15%] md:w-[30%] absolute inset-x-[40%] sm:inset-x-[40%] md:inset-x-[37%] top-[35%] justify-self-center">
                                    <Icon1/>
                                </div>
                            </button>
                        </div>
                    
                        <div className="col-10 md:col-3 mx-[1%]">
                            
                            <button className="mt-3  box-container w-[100%] h-[80%] md:h-[95%] relative bg-white rounded-[2.5rem] shadow-[0_0_20px_rgba(0,0,0,0.5)] active:bg-blue-300 overflow-hidden"
                            onClick={()=>openModal4()}>
                                <div className="absolute inset-x-[10%] top-0">
                                    <h1 className="text-[5vw] md:text-[2vw] font-bold font-sans text-main">Cambiar Colores</h1>
                                </div>
                                <div className="box-container w-[17%] sm:w-[15%] md:w-[30%] absolute inset-x-[40%] sm:inset-x-[40%] md:inset-x-[37%] top-[35%] justify-self-center">
                                    <Icon2/>
                                </div>
                            </button>
                        </div>

                        <div className="col-10 md:col-3 mx-[1%]">
                            
                            <button className="mt-3  box-container w-[100%] h-[80%] md:h-[95%] relative bg-white rounded-[2.5rem] shadow-[0_0_20px_rgba(0,0,0,0.5)] active:bg-blue-300 overflow-hidden"
                            >
                                <div className="box-container w-[27%] sm:w-[22%] md:w-[70%] md:h-14 absolute inset-x-[38%] sm:inset-x-[39%] md:inset-x-[20%] top-3 justify-self-center"
                                onClick={()=>openModal2()}>
                                    <Icon3/>
                                </div>
                            </button>
                        </div>

                        <div className="col-10 md:col-3 mx-[1%]">
                            
                            <button className="mt-3  box-container w-[100%] h-[80%] md:h-[95%] relative bg-white rounded-[2.5rem] shadow-[0_0_20px_rgba(0,0,0,0.5)] active:bg-blue-300 overflow-hidden"
                            onClick={()=>openModal()}>
                                <div className="absolute inset-x-[10%] top-0">
                                    <h1 className="text-[5vw] md:text-[2vw] font-bold font-sans text-main">Cambiar Favicon</h1>
                                </div>
                                <div className="box-container w-[17%] sm:w-[15%] md:w-[30%] absolute inset-x-[40%] sm:inset-x-[40%] md:inset-x-[37%] top-[35%] justify-self-center">
                                    <Icon4/>
                                </div>
                            </button>
                        </div>

                        <div className="col-10 md:col-3 mx-[1%]">
                            
                            <button className="mt-3  box-container w-[100%] h-[80%] md:h-[95%] relative bg-white rounded-[2.5rem] shadow-[0_0_20px_rgba(0,0,0,0.5)] active:bg-blue-300 overflow-hidden"
                            >
                                <div className="absolute inset-x-[10%] top-0">
                                    <h1 className="text-[4vw] md:text-[1.5vw] font-bold font-sans text-main">Cambiar método de pago</h1>
                                </div>
                                <div className="box-container w-[32%] sm:w-[27%] md:w-[50%] absolute inset-x-[39%] sm:inset-x-[39%] md:inset-x-[30%] top-[35%] justify-self-center"
                                onClick={()=>openModal3()}>
                                    <Icon5/>
                                </div>
                            </button>
                        </div>

                        <div className="col-10 md:col-3 mx-[1%] invisible">
                            
                            <button className="mt-3  box-container w-[100%] h-[80%] md:h-[95%] relative bg-white rounded-[2.5rem] shadow-[0_0_20px_rgba(0,0,0,0.5)] active:bg-blue-300 overflow-hidden"
                            onClick={()=>open("/dashboard/plans")}>
                                <div className="absolute inset-x-[10%] top-0">
                                    <h1 className="text-[5vw] md:text-[2vw] font-bold font-sans text-main">Modificar Planes</h1>
                                </div>
                                <div className="box-container w-[17%] sm:w-[1%] md:w-[30%] absolute inset-x-[40%] sm:inset-x-[40%] md:inset-x-[37%] top-[35%] justify-self-center">
                                    <Icon1/>
                                </div>
                            </button>
                        </div>

                    </div>
                </div>
            </div>


        </>
    )
};















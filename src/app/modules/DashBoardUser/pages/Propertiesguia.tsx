import { Layout } from "../../../../_core/layout/core";

import { PropertiesCards } from "../../home/components/PropertiesCards";
import { PropertiesCardInfo } from "../../../data/PropirtiesCardInfo";
import { ModalUsers } from "../../home/components/modalUsers";
import { Email } from "../../home/components/modalEmail";
import { useState } from "react";
import { ModalTutoStep4 } from "../../home/components/modaltutostep4";

export const Propertiesguia = () =>{
    const [isOpen, setOpen] = useState(false);
    function openModal() {setOpen(true)}
    function closeModal() {setOpen(false)}

    
    const isOpenguia = useState(true);
    return (
        <Layout>

            <ModalUsers isOpen={isOpenguia}>
                <ModalTutoStep4 link={"/dashboard/usuario/faith-of-life."} close={"/dashboard/usuario/properties"}/>
            </ModalUsers>
            
            <ModalUsers isOpen={isOpen}>
                <Email close={closeModal}/>
            </ModalUsers>

            <div className="col lg:col-12">
                <div className="bg-white rounded-3xl shadow-2xl text-main">
                    <div className="p-1 pl-10">
                        <h1 className="text-lg sm:text-xl font-bold font-sans text-main">BIENES</h1>
                    </div>
                    
                    <div className="mx-auto row flex justify-center">
                            
                            {PropertiesCardInfo.first.map((elem) => (
                                <PropertiesCards title={elem.title} Icon={elem.Icon} cantidad={elem.cantidad} OpenModal={openModal}/>
                            ))}

                    </div>


                </div>
            </div>
        </Layout>
    )
}

export default Propertiesguia;
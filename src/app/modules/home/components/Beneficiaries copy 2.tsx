import { InfoBeneficiaries } from "../../../data/Infobeneficiaries";
import { TableBeneficiaries } from "./TableBeneficiaries";
import { ModalUsers } from "./modalUsers";
import {useState} from "react"
import { Add } from "./Add";
import { EditTable } from "./EditTable";

export const  BeneficiariesNew = () => {
  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}

  const [isOpen2, setOpen2] = useState(false);
  function openModal2() {setOpen2(true)}
  function closeModal2() {setOpen2(false)}


  return (
    
    <>
      <ModalUsers isOpen={isOpen} >
        <Add closeAgg = {closeModal} />
      </ModalUsers>

      <ModalUsers isOpen={isOpen2}>
        
        <EditTable closeEdit={closeModal2}/>

      </ModalUsers>

        <section className="bg-white rounded-3xl drop-shadow-md min-h-[30rem]">
        

          <div className="p-2 pl-10">
            <h1 className="text-sm lg:text-xl font-bold font-sans text-main ">Beneficiarios</h1>
          </div>
          
          <div className="mx-auto mt-2 mb-4 overflow-auto w-[95%] min-h-[25rem]">
          
          
          <table className="mt-2 h-auto table-fixed w-[100%]">
            <thead className="border-b border-main">
              <tr className="p-3">
                <th className="text-xs lg:text-lg font-bold font-sans">Nombre</th>
                <th className="text-xs lg:text-lg font-bold">Relación</th>
                <th className="un_last text-xs lg:text-lg font-bold">Teléfono</th>
                <th className="un_one text-xs lg:text-lg font-bold">Tipo de acceso</th>
                <th className="un_first text-xs lg:text-lg font-bold">Correo electrónico</th>
                <th className="un_first text-xs lg:text-lg font-bold">Contraseña</th>
                <th className="text-xs lg:text-lg font-bold"></th>
              </tr>
          </thead>
          
          <tbody className="container mx-auto border-t">

                {InfoBeneficiaries.map((elem) => (
                  <TableBeneficiaries name={elem.name} relation={elem.relation} phone={elem.phone} typeOfAccess={elem.typeOfAccess} Email = {elem.Email} password={elem.password} edit={openModal2} />
                ))}  
                  
                
            </tbody>

          </table>
          </div>

          <div className="relative bottom-0 w-full h-24">
            
            <button className="box-border h-9 w-[10.5rem] absolute inset-y-5 right-[2rem] md:right-20 rounded-md bg-main text-white text-lg"
            onClick={()=>openModal()}>Añadir Beneficiario</button>

          </div>

        </section>
    </>    
  );
};













/*<table className="">
              
              <thead className="border-b border-main">
                <tr className="p-3">
                  <th className="text-xs lg:text-lg font-bold font-sans">Nombre</th>
                  <th className="text-xs lg:text-lg font-bold">Relación</th>
                  <th className="collapse md:visible text-xs lg:text-lg font-bold">Teléfono</th>
                  <th className="invisible md:visible text-xs lg:text-lg font-bold">Tipo de acceso</th>
                  <th className="  text-xs lg:text-lg font-bold">Correo electrónico</th>
                  <th className=" text-xs lg:text-lg font-bold">Contraseña</th>
                  <th className="text-xs lg:text-lg font-bold"></th>
                  
                </tr>
              </thead>

              <tbody className="container mx-auto border-t">

                {InfoBeneficiaries.map((elem) => (
                  <TableBeneficiaries name={elem.name} relation={elem.relation} phone={elem.phone} typeOfAccess={elem.typeOfAccess} Email = {elem.Email} password={elem.password} edit={openModal2} />
                ))}  
                  
                
              </tbody>

            </table>





*/
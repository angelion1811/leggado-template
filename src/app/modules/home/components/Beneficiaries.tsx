import { InfoBeneficiaries } from "../../../data/Infobeneficiaries";
import { TableBeneficiaries } from "./TableBeneficiaries";
import { ModalUsers } from "./modalUsers";
import { useModal } from "./LogicModal";
import { Add } from "./Add";
import { EditTable } from "./EditTable";

export const Beneficiaries = () => {
  const [isOpenAgg, openAgg, closeAgg] = useModal(false)
  const [isOpenEdit, openEdit, closeEdit] = useModal(false)

  return (
    
    <>
      <ModalUsers isOpen={isOpenAgg} >
        <Add closeAgg = {closeAgg} />
      </ModalUsers>

      <ModalUsers isOpen={()=>isOpenEdit}>
        
        <EditTable closeEdit={()=>closeEdit}/>

      </ModalUsers>
      
        <section className="bg-white rounded-3xl drop-shadow-md">

          <div className="p-2 pl-10">
            <h1 className="text-sm lg:text-xl font-bold font-sans text-main ">Beneficiarios</h1>
          </div>
          
          <div className="mx-auto mt-2 mb-4 overflow-auto w-[95%]">
            <table className="mt-2 h-auto table-fixed min-w-[600px] w-[100%]">
              
              <thead className="">
                <tr className="p-3">
                  <th className="text-xs lg:text-lg font-bold">Nombre</th>
                  <th className="text-xs lg:text-lg font-bold">Relación</th>
                  <th className="text-xs lg:text-lg font-bold">Teléfono</th>
                  <th className="text-xs lg:text-lg font-bold">Tipo de acceso</th>
                  <th className="text-xs lg:text-lg font-bold">Correo electrónico</th>
                  <th className="text-xs lg:text-lg font-bold"></th>
                  
                </tr>
              </thead>

              <tbody className="container mx-auto border-t">

                {InfoBeneficiaries.map((elem) => (
                  <TableBeneficiaries 
                  name={elem.name} 
                  relation={elem.relation} 
                  phone={elem.phone} 
                  typeOfAccess={elem.typeOfAccess}
                  Email={elem.Email} 
                  edit={()=>openEdit} />
                ))}  
                  
                
              </tbody>

            </table>
          </div>

          <div className="relative w-full h-24">
            
            <button className="box-border h-14 w-14 absolute inset-y-5 right-20 rounded-full bg-main text-white text-xl"
            onClick={()=>openAgg}>+</button>

          </div>

        </section>
    </>    
  );
};





















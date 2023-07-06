import { TableAffiliates } from "./TableAffiliates";
import {useState} from "react"
import { ModalUsers } from "./modalUsers";
import { AddAffiliates } from "./AddAffiliates";
import { EditTableAffiliates } from "./EditTableAffiliates";

export const Affiliates = () => {
  
  //const [query, setquery] = useState ("")
  const [cant, setcant] = useState ("5")

  const [isOpen, setOpen] = useState(false);
  function openModal() {setOpen(true)}
  function closeModal() {setOpen(false)}

  
  const [isOpen2, setOpen2] = useState(false);
  function openModal2() {setOpen2(true)}
  function closeModal2() {setOpen2(false)}


  return (
    <>
      <ModalUsers isOpen={isOpen}>

        <AddAffiliates closeAgg = {closeModal} />

      </ModalUsers>

      <ModalUsers isOpen={isOpen2}>
        
        <EditTableAffiliates closeEdit={closeModal2}/>

      </ModalUsers>

      <section className="p-5 rounded-none">
          
          <div className="rounded-[5rem] min-h-[80vh] md:min-h-[85vh] drop-shadow-[0px_0px_10px_rgba(0,0,0,0.4)] drop-shadow-2xl bg-white ">
            <div className="mb-5 pt-5 flex flex-wrap justify-between">
              <h1 className="ml-10 text-base xl:text-2xl font-bold text-main">Afiliados</h1>
              <button className="w-20 mr-10 bg-main rounded-xl text-white text-lg" 
              onClick={()=>openModal()}>Añadir +</button>
            </div>
            
            <div className="mt-3 mx-5 flex flex-wrap justify-between">
              <div className="flex">
                <label className="text-main text-base">Mostar</label>
                <select id="cant" className="ml-2 border border-slate-300 outline-none"
                onChange={(e) => setcant(e.target.value)}>
                  <option>5</option>
                  <option>10</option>
                </select>
              </div>
              <div className="flex">
                {/*<label className="text-main text-base">Buscar: </label>
                <input id="search" type="search" className="ml-2 border border-slate-300 rounded-lg outline-none" 
                onChange={(e) => setquery(e.target.value)}
                />*/}
              </div>
            </div> 

            <div className="h-[650px]">
              <TableAffiliates cant = {cant} search="" edit={openModal2} />
            </div>
          </div>


      </section>
    </>  
  );
};





















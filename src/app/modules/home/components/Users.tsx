import { TableUsers } from "./TableUsers";
import {useState} from "react"
import { ModalUsers } from "./modalUsers";
//import { AddUsers } from "./AddUsers";
//import { EditTableUsers } from "./EditTableUsers"; 
import { AddUsersNew } from "./AddUsersNew";
import { EditTableUsersNew } from "./EditTableUsersNew";
//import { AddUsers } from "./AddUsers";

export const Users = () => {
  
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

        <AddUsersNew closeAgg = {closeModal} />

      </ModalUsers>

      <ModalUsers isOpen={isOpen2}>

        <EditTableUsersNew closeEdit={closeModal2}/>

      </ModalUsers>

        <section className="p-5 rounded-none">
            
            <div className=" rounded-[2rem] min-h-[80vh] md:min-h-[80vh] drop-shadow-[0px_0px_10px_rgba(0,0,0,0.4)] bg-white ">
              <div className="mb-5 pt-5 flex flex-wrap  md:flex-nowrap justify-between">
                <h1 className="ml-[10%] text-base xl:text-2xl font-bold text-main">Usuarios</h1>
                
                <div className="mt-5 w-full flex justify-around md:justify-end gap-1">
                  <button className="w-40 md:w-52 md:mr-1 bg-red-700 rounded-md text-white text-sm md:text-lg">Ver fe de vida caducada</button>
                  <button className="w-16 md:w-20 md:mr-[7%] bg-main rounded-md text-white text-sm md:text-lg"
                  onClick={()=>openModal()}>Añadir +</button>
                </div>
              </div>

              <div className=" mt-3 mx-5 flex flex-wrap justify-between">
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

              <div className="h-[75vh] md:h-[68vh]">
                <TableUsers cant = {cant} search='' edit={openModal2}/>
              </div>
            </div>


        </section>
    </>
  );
};





















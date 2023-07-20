/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeEdit: any;
}

export const EditTableInmuebles  = ({closeEdit}:Props) => {

  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[60%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[85%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Editar</h1>
          <button onClick={() => closeEdit()} className="w-[15%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-10 grid gap-1]">
          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Pais</label>          
          <input type="text" id="" className="shadow-xl border border-gray-400 rounded-md w-[60%]  outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Direccion</label> 
          <input type="text" id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Valor</label> 
          <input type="number" id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Hipoteca</label>
          <select id="" className="py-0.5 shadow-xl border border-gray-400 rounded-md w-[60%] outline-none">
            <option>No</option>
            <option>Si</option>
          </select>

          <div className="relative top-7 left-[35%] md:left-[32%] text-center w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Guardar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















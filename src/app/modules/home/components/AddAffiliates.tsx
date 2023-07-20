/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeAgg: any;
}
export const AddAffiliates = ({ closeAgg }:Props) => {
  
  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[40%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[90%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Añadir</h1>
          <button onClick={() => closeAgg()} className="w-[20%] md:w-[10%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-10 grid gap-1">
          <label htmlFor="name" className="mt-2 font-bold text-main text-xl">Nombre y Apellidos</label>          
          <input type="text" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

         {/*<label htmlFor="records" className="mt-2 font-bold text-main text-xl">Registros</label>
          <input type="number" min={0} id="records" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>*/}
          
          {/*<label htmlFor="url" className="mt-2 font-bold text-main text-xl">Enlace</label> 
          <input type="url" id="url" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] appearance-none outline-none"/>*/}

          <label htmlFor="redirection" className="mt-2 font-bold text-main text-xl">Redireccion</label> 
          <input type="url" id="redirection" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] appearance-none outline-none"/>

          <div className="relative top-7 left-[27%] md:left-[40%] text-center text-sm md:text-lg w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Agregar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















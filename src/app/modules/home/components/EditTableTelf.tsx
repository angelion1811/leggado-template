/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeEdit: any;
}

export const  EditTableTelf  = ({closeEdit}:Props) => {

  return (
    <div className="box-content mx-auto w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[75%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[85%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Añadir</h1>
          <button onClick={() => closeEdit()} className="w-[15%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-10 grid gap-1]">
          <label htmlFor="disp" className="mt-2 font-bold text-main text-xl">Dispositivo</label>          
          <input type="text" id="disp" className="shadow-xl border border-gray-400 rounded-md w-[60%]  outline-none"/>

          <label htmlFor="codig" className="mt-2 font-bold text-main text-xl">Código de desbloqueo</label> 
          <input type="text" pattern="[0-9]" id="codig" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="pin" className="mt-2 font-bold text-main text-xl">Código PIN</label> 
          <input type="number" pattern="[0-9]" id="pin" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="valor" className="mt-2 font-bold text-main text-xl">Código PUK</label> 
          <input type="number" pattern="[0-9]" id="valor" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="Puk" className="mt-2 font-bold text-main text-xl">valor</label> 
          <input type="number" pattern="[0-9]" id="Puk" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="benef" className="mt-2 font-bold text-main text-xl">beneficiario</label>
          <select id="benef" className="py-0.5 shadow-xl border border-gray-400 rounded-md w-[60%] outline-none">
            <option>No especificado</option>
          </select>

          <div className="relative top-7 left-[35%] md:left-[32%] text-center w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Agregar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















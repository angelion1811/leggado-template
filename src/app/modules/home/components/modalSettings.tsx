/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  close: any;
}
export const Settings = ({ close }:Props) => {
  
  return (
    <div className="box-content mx-auto md:ml-[35%] lg:ml-[40%] w-[60%] md:w-[45%] xl:max-w-[40%] h-[20rem] lg:h-[23rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[50%] h-[74%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[90%] pl-7 text-main text-xl font-bold">Ajustes</h1>
          <button onClick={() => close()} className="w-[20%] text-main text-xl">x</button>
        </div>
        
        <form className="w-full grid gap-1 justify-items-center">
          

          <label htmlFor="relation" className="mt-2 font-bold text-main text-base md:text-xl">Prioridad</label>
          <select id="relation" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>Semanal</option>
            <option>Mensual</option>
            <option>Trimestral</option>
            <option>Anual</option>
          </select>
          
          <label htmlFor="name" className="mt-2 font-bold text-main text-base md:text-xl">Pin</label>          
          <input type="password" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
          
          
          
          <div className="relative top-7 text-center w-[30%] md:w-[30%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer text-xs lg:text-lg" type="submit" value="Guardar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















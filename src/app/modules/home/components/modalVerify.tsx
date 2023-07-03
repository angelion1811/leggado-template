/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  close: any;
}
export const Verify = ({ close }:Props) => {
  
  return (
    <div className="box-content mx-auto md:ml-[35%] lg:ml-[40%] w-[30%] md:w-[45%] xl:max-w-[40%] h-[20rem] lg:h-[23rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[55%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[80%] pl-[25%] text-main text-xl font-bold">Dar fe de vida</h1>
          <button onClick={() => close()} className="w-[20%] text-main text-xl">x</button>
        </div>
        
        <form className="w-full grid gap-1 justify-items-center">
          
          
          <label htmlFor="name" className="mt-5 font-bold text-main text-base md:text-base">Introduce el código de seguridad</label>          
          <input type="password" id="name" className="mt-5 shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[60%] outline-none"/>
          
          <div className="relative top-7 text-center w-[30%] md:w-[30%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer text-xs lg:text-lg" type="submit" value="Guardar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















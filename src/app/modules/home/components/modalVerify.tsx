/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  close: any;
}
export const Verify = ({ close }:Props) => {
  
  return (
    <div className="box-content mx-auto md:ml-[35%] lg:ml-[40%] w-[60%] md:w-[48%] xl:max-w-[40%] h-[20rem] lg:h-[23rem]">
      <div className="relative top-[15%] w-[100%] md:w-[20rem] h-[55%] bg-white rounded-[2rem]">
        
      <div className="pt-1 row justify-center">
            <div className="col col-8 md:col-10">
              <h1 className="pl-[10%] md:pl-[20%] text-center text-main text-[0.8rem] md:text-base font-bold">Dar fe de vida</h1>
            </div> 
            <div className="col-2 md:col-2 pr-3 md:pr-5 flex justify-end md:justify-center">
              <button onClick={() => close()} className="text-main">x</button>
            </div>
      </div>


        <form className="w-full grid gap-1 justify-items-center">
          
          
          <label htmlFor="name" className="mt-5 font-bold text-main text-[2.5vw] md:text-[1.05vw] xl:text-[1rem]">Introduce el código de seguridad</label>          
          <input type="password" id="name" className="mt-5 shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[60%] outline-none"/>
          
          <div className="relative top-7 text-center w-[30%] md:w-[30%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer text-xs lg:text-[0.8rem]" type="submit" value="Guardar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactComponent as colors} from "../../../../assets/media/svg/ADMIN Y SUPERADMIN/color.svg"


interface Props {
  close: any;
}
export const EditColor = ({ close }:Props) => {

  const Icon = colors

  return (
    <div className="box-content mx-auto relative w-[100%] h-[50rem]">
      <div className="box-container relative md:absolute mx-auto top-[25%] right-[0] md:top-[20%] md:left-[0] w-[20rem] md:w-[35rem] h-[65%] md:h-[70%] bg-white rounded-[3rem]">

          <div className="row m-0 p-0">
            <h1 className="col-10 text-main pl-5 pt-2 text-xl md:text-[2rem] font-bold text-center">Cambiar Color</h1>
            <button onClick={() => close()} className="col-2 text-main text-xl">x</button>
          </div>

          <form className="row m-0 p-0 h-[92%]">
            <div className="col-12">
              
              <div className="row m-0 p-0 h-[8%] md:h-[8%]">
                <div className="ml-5 col-9 h-[100%] overflow-hidden">
                  <h1 className="text-main text-xl md:text-[1.5rem] font-bold" >Colores del documento </h1>
                  </div>
                </div>
                
                <div className="row m-0 p-0 h-[5%] md:h-[7%] overflow-hidden">
                  <input type="button" className="ml-5 col-1 h-[100%] bg-main cursor-pointer border focus:border-2 border-black rounded-md "/>
                  <input type="button" className="ml-2 col-1 h-[100%] bg-gray-500 cursor-pointer border focus:border-2 border-black rounded-md"/>
                  <input type="button" className="ml-2 col-1 h-[100%] bg-white cursor-pointer border focus:border-2 border-black rounded-md"/>
                </div>

                <div className="row m-0 p-0 h-[8%] md:h-[8%]">
                  <div className="ml-5 col-9 h-[100%] overflow-hidden">
                    <h1 className="text-main text-xl md:text-[1.5rem] font-bold" >Selector de colores</h1>
                  </div>
                </div>
                
                <div className="row m-0 p-0 h-[17%] md:h-[17%] justify-center overflow-hidden">
                  <div className="col-11 h-[100%] bg-gradient-to-br from-white via-black via-50% to-main"/>
                </div>
                
                <div className="row m-0 mt-1 p-0 h-[3%] md:h-[3%] justify-center">
                    <input type="range" className="col-11"/>
                </div>

                <div className="row mt-2 m-0 p-0 h-[7%] md:h-[7%]">
                  
                  <input type="text" placeholder="#173458" className="ml-5 col-4 h-[100%] border outline-none text-center placeholder:text-center shadow-[0px_2px_5px_rgba(0,0,0,0.5)] rounded-md"/>
                  
                  <button className="ml-5 col-1 h-[100%] relative overflow-hidden shadow-[0px_2px_5px_rgba(0,0,0,0.5)] rounded-md">
                    <div className="absolute w-[60%] xl:w-[60%] top-[25%] md:top-[14%] inset-x-[20%] md:inset-x-[17%]">
                      <Icon/>
                    </div>
                  </button>
                
                </div>

                <div className="row m-0 p-0 h-[7%] md:h-[7%]">
                <div className="ml-5 col-9 h-[100%] overflow-hidden">
                  <h1 className="text-main text-xl md:text-[1.5rem] font-bold" >Colores Solidos</h1>
                  </div>
                </div>

                <div className="row m-0 p-0 h-[7%] md:h-[7%] justify-center">
                  <div className="col-12">
                    
                    <div className="row m-0 p-0 h-[100%] md:h-[100%] justify-evenly">
                      <input type="button" className="col-1 h-[100%] bg-black cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-zinc-700 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-gray-500 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-slate-400 cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-slate-100 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-white cursor-pointer border focus:border-2 border-black rounded-md"/>
                    </div>
                  
                  </div>
                </div>

                <div className="row mt-2 m-0 p-0 h-[7%] md:h-[7%] justify-center">
                  <div className="col-12">
                    
                    <div className="row m-0 p-0 h-[100%] md:h-[100%] justify-evenly">
                      <input type="button" className="col-1 h-[100%] bg-red-600 cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-red-400 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-pink-300 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-purple-400 cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-purple-700 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-purple-950 cursor-pointer border focus:border-2 border-black rounded-md"/>
                    </div>
                  
                  </div>
                </div>

                <div className="row mt-2 m-0 p-0 h-[7%] md:h-[7%] justify-center">
                  <div className="col-12">
                    
                    <div className="row m-0 p-0 h-[100%] md:h-[100%] justify-evenly">
                      <input type="button" className="col-1 h-[100%] bg-cyan-600 cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-sky-300 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-cyan-500 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-indigo-400 cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-blue-700 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-cyan-800 cursor-pointer border focus:border-2 border-black rounded-md"/>
                    </div>
                  
                  </div>
                </div>

                <div className="row mt-2 m-0 p-0 h-[7%] md:h-[7%] justify-center">
                  <div className="col-12">
                    
                    <div className="row m-0 p-0 h-[100%] md:h-[100%] justify-evenly">
                      <input type="button" className="col-1 h-[100%] bg-emerald-500 cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-green-300 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-lime-300 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-orange-300 cursor-pointer border focus:border-2 border-black rounded-md "/>
                      <input type="button" className="col-1 h-[100%] bg-orange-400 cursor-pointer border focus:border-2 border-black rounded-md"/>
                      <input type="button" className="col-1 h-[100%] bg-amber-500 cursor-pointer border focus:border-2 border-black rounded-md"/>
                    </div>
                  
                  </div>
                </div>
                
                <div className="row  mt-1 m-0 p-0 w-[90%] md:w-full h-[30%] md:h-[7%] justify-end">
                  <div className="col-2 relative">
                    <button onClick={() => close()} className="bg-main text-white px-1 rounded-lg text-[1rem] absolute right-[50%] top-[5%]">Guardar</button>
                  </div>
                </div>
                
              
            </div>
          </form>




      </div>
    </div>
  );
};	

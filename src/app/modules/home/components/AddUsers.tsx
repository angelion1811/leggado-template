/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeAgg: any;
}
export const AddUsers = ({ closeAgg }:Props) => {
  
  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[48rem]">
      <div className="box-container relative mx-auto top-[3%] w-[100%] md:w-[60%] h-[80%] bg-white rounded-[2rem] ">
        
        <div className="flex w-full">
          <h1 className="w-[90%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Añadir</h1>
          <button onClick={() => closeAgg()} className="w-[10%] text-main text-xl">x</button>
        </div>
        
        <form>
          <div className="row ml-5 mr-0.5">

            
          <div className="col-6  grid gap-2">

          <label htmlFor="name" className="mt-2 font-bold text-main text-xl">Nombre y Apellido</label>          
          <input type="text" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Documento Nacional de Identidad</label>
          <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
          
          <label htmlFor="email" className="mt-2 font-bold text-main text-xl">Correo Electronico</label> 
          <input type="email" id="email" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] appearance-none outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Contraseña</label>
          <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Pin</label>
          <input type="number" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Fecha de nacimiento</label>
          <input type="date" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none"/>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">País de nacimiento</label>
          <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          </div>

          


          <div className="col-6  grid gap-1">
          
          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Dirección actual</label>
          <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          <label htmlFor="Subscription" className="mt-2 font-bold text-main text-xl">Provincia</label>
          <select id="Subscription" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
            <option>Sevilla</option>
            <option>Otro</option>
            <option>X</option>
          </select>

          <label htmlFor="" className="mt-2 font-bold text-main text-xl">Municipio</label>
          <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          <label htmlFor="affiliate" className="mt-2 font-bold text-main text-xl">Estado Civil</label>
          <select id="affiliate" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
            <option>Soltero/a</option>
            <option>Pareja de Hecho</option>
            <option>Casado/a</option>
            <option>Divorciado/a</option>
            <option>Sepradado/a no legal</option>
            <option>Viudo/a</option>
          </select>

          <label htmlFor="affiliate" className="mt-2 font-bold text-main text-xl">Seguro de decesos</label>
          <select id="affiliate" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
            <option>Si</option>
            <option>No</option>
          </select>

          <label htmlFor="faithOfLife" className="mt-2 font-bold text-main text-xl">Testamento</label>
          <select id="faithOfLife" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
            <option>Si</option>
            <option>No</option>
          </select>
          </div>

          </div>
          <div className="relative top-7 left-[35%] md:left-[40%] text-center md:text-lg w-[30%] md:w-[15%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Agregar" />
          </div>
        </form>
      </div>
    </div>
  );
};	


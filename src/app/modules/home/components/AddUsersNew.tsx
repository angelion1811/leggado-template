/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeAgg: any;
}
export const AddUsersNew = ({ closeAgg }:Props) => {
  
  return (
    <div className="w-[100%] h-[100] pt-10 flex justify-center">
      <div className="w-[100%] md:w-[40%] mt-20 bg-white rounded-[2rem]">
        
        <div className="row px-5">
          <div className="col col-12 flex justify-between px-5 pb-5">
            <h1 className="text-main text-xl font-bold">Añadir</h1>
            <button onClick={() => closeAgg()} className="w-[20%] md:w-[10%] text-main text-xl">x</button>
          </div>
        </div>
        
        <form className="ml-5 mr-0.5">
          <div className="grid gap-1" >
            <div className="row">
              <div className="col col-12">
                  <label htmlFor="name" className="mt-2 font-bold text-main text-xl">Nombre y Apellido</label>
              </div>
              <div className="col col-12">          
                  <input type="text" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="" className="mt-2 font-bold text-main text-xl">Documento Nacional de Identidad</label>
              </div>
              <div className="col col-12">
                <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                  <label htmlFor="email" className="mt-2 font-bold text-main text-xl">Correo Electronico</label>
              </div>
              <div className="col col-12"> 
                  <input type="email" id="email" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] appearance-none outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="" className="mt-2 font-bold text-main text-xl">Contraseña</label>
              </div>
              <div className="col col-12">
                <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="" className="mt-2 font-bold text-main text-xl">Pin</label>
              </div>
              <div className="col col-12">
                <input type="number" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="" className="mt-2 font-bold text-main text-xl">Fecha de nacimiento</label>
              </div>
              <div className="col col-12">
                <input type="date" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="" className="mt-2 font-bold text-main text-xl">País de nacimiento</label>
              </div>
              <div className="col col-12">
                <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="" className="mt-2 font-bold text-main text-xl">Dirección actual</label>
              </div>
              <div className="col col-12">
                <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="Subscription" className="mt-2 font-bold text-main text-xl">Provincia</label>
              </div>
              <div className="col col-12">
                <select id="Subscription" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
                  <option>Sevilla</option>
                  <option>Otro</option>
                  <option>X</option>
                </select>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="" className="mt-2 font-bold text-main text-xl">Municipio</label>
              </div>
              <div className="col col-12">
                <input type="text" min={0} id="" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="affiliate" className="mt-2 font-bold text-main text-xl">Estado Civil</label>
              </div>
              <div className="col col-12">
                <select id="affiliate" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
                  <option>Soltero/a</option>
                  <option>Pareja de Hecho</option>
                  <option>Casado/a</option>
                  <option>Divorciado/a</option>
                  <option>Sepradado/a no legal</option>
                  <option>Viudo/a</option>
                </select>
              </div>
            </div>
            <div className="row">
              <div className="col col-12">
                <label htmlFor="affiliate" className="mt-2 font-bold text-main text-xl">Seguro de decesos</label>
              </div>
              <div className="col col-12">
                <select id="affiliate" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
                    <option>Si</option>
                    <option>No</option>
                </select>
              </div>
            </div> 
            <div className="row">
              <div className="col col-12">
                <label htmlFor="faithOfLife" className="mt-2 font-bold text-main text-xl">Testamento</label>
              </div>
              <div className="col col-12">
                <select id="faithOfLife" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] h-[1.6rem] outline-none">
                  <option>Si</option>
                  <option>No</option>
                </select>
              </div>
            </div>
            <div className="row my-5">
              <div className="col col-12 flex justify-center">
                <div className="w-[50%] bg-main rounded-md text-center">
                  <input className="text-white cursor-pointer" type="submit" value="Agregar" />
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
      
  );
};	










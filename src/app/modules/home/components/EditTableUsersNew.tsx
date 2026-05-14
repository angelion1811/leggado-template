/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeEdit: any;
}

export const EditTableUsersNew = ({closeEdit}:Props) => {

  return (
    <div className="w-[100%] h-[100] flex justify-center">
      <div className="w-[100%] md:w-[40%] bg-white rounded-[2rem]">
        
        <div className="row px-5">
          <div className="col col-12 flex justify-between px-5 pb-5">
            <h1 className="text-main text-xl font-bold">Editar</h1>
            <button onClick={() => closeEdit()} className="w-[20%] md:w-[10%] text-main text-xl">x</button>
          </div>
        </div>
        
        <form className="ml-5 mr-0.5">
          <div className="h-[78vh] md:h-[78vh] lg:h-[70vh] grid gap-1 overflow-auto" >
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

          <div className="row my-5">
              <div className="col col-12 flex justify-center">
                <div className="text-center w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
                  <input className="text-white cursor-pointer" type="submit" value="Editar" />
                </div>
              </div>
            </div>

        </form>


      </div>
    </div>
  );
};





















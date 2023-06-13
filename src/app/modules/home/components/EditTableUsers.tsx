/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeEdit: any;
}

export const EditTableUsers = ({closeEdit}:Props) => {

  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[74%] bg-white rounded-xl overflow-y-scroll">
        
        <div className="flex w-full">
          <h1 className="w-[90%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Editar</h1>
          <button onClick={() => closeEdit()} className="w-[10%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-2 grid gap-1 overflow-y-scroll">
          <label htmlFor="name" className="mt-2 font-bold text-main text-xl">Nombre y apellido</label>          
          <input type="text" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          <label htmlFor="records" className="mt-2 font-bold text-main text-xl">Registros</label>
          <input type="number" min={0} id="records" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
          
          <label htmlFor="email" className="mt-2 font-bold text-main text-xl">Correo Electronico</label> 
          <input type="email" id="email" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] appearance-none outline-none"/>

          <label htmlFor="Subscription" className="mt-2 font-bold text-main text-xl">Suscripción</label>
          <select id="Subscription" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>Si</option>
            <option>No</option>
          </select>

          <label htmlFor="affiliate" className="mt-2 font-bold text-main text-xl">afiliado</label>
          <select id="affiliate" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>Si</option>
            <option>No</option>
          </select>

          <label htmlFor="faithOfLife" className="mt-2 font-bold text-main text-xl">fe de vida</label>
          <select id="faithOfLife" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>En Orden</option>
            <option>En espera</option>
          </select>

          <div className="relative top-7 left-[35%] md:left-[40%] text-center w-[30%] md:w-[13%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="agregar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















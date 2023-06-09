/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeEdit: any;
}

export const EditTable = ({closeEdit}:Props) => {

  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[74%] bg-white rounded-xl">
        
        <div className="flex w-full">
          <h1 className="w-[90%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Editar</h1>
          <button onClick={() => closeEdit()} className="w-[10%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-2 grid gap-1">
          <label htmlFor="name" className="mt-2 font-bold text-main text-xl">Nombre y apellido</label>          
          <input type="text" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          <label htmlFor="relation" className="mt-2 font-bold text-main text-xl">Relacion</label>
          <select id="relation" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>Madre</option>
            <option>Padre</option>
            <option>Esposa</option>
            <option>Esposo</option>
            <option>Hermano</option>
            <option>Hermana</option>
            <option>Hijo</option>
            <option>Hija</option>
          </select>
          
          <label htmlFor="phone" className="mt-2 font-bold text-main text-xl">Telefono</label> 
          <input type="tel" pattern="[0-9]" id="phone" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] appearance-none outline-none"/>
          
          <label htmlFor="access" className="mt-2 font-bold text-main text-xl">Tipo de Acceso</label> 
          <select id="access" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>Inmediato sin precio</option>
            <option>Después de la defunción</option>
          </select>
          
          <label htmlFor="Email" className="mt-2 font-bold text-main text-xl">Correo Electronico</label>
          <input type="email" id="Email" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>
          
          <div className="relative top-7 left-[35%] md:left-[40%] text-center w-[30%] md:w-[13%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="guardar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeAgg: any;
}
export const Add = ({ closeAgg }:Props) => {
  
  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[78%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[85%] pl-[28%] md:pl-[33%] text-main text-base md:text-xl font-bold">Nuevo Beneficiario</h1>
          <button onClick={() => closeAgg()} className="w-[15%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-10 grid gap-1]">
          <label htmlFor="name" className="mt-2 font-bold text-main text-xl">Nombre y Apellidos</label>          
          <input type="text" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%]  outline-none"/>

          <label htmlFor="relation" className="mt-2 font-bold text-main text-xl">Relacion</label>
          <select id="relation" className="shadow-xl border border-gray-400 rounded-md w-[60%] outline-none">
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
          <input type="tel" pattern="[0-9]" id="phone" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>
          
          <label htmlFor="access" className="mt-2 font-bold text-main text-xl">Tipo de Acceso</label> 
          <select id="access" className="shadow-xl border border-gray-400 rounded-md w-[60%] outline-none">
            <option>Inmediato sin precio</option>
            <option>Inmediato con precio</option>
            <option>Después de la defunción</option>
          </select>
          
          <label htmlFor="Email" className="mt-2 font-bold text-main text-xl">Correo Electronico</label>
          <input type="email" id="Email" className="shadow-xl border border-gray-400 rounded-md w-[60%] outline-none"/>

          <label htmlFor="password" className="mt-2 font-bold text-main text-xl">Contraseña</label>
          <input type="password" id="Password" className="shadow-xl border border-gray-400 rounded-md w-[60%] outline-none"/>
          
          <div className="relative top-7 left-[30%] md:left-[32%] text-center w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Agregar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















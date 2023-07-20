/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeAgg: any;
}
export const AddPayments = ({ closeAgg }:Props) => {
  
  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[50%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[90%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Añadir</h1>
          <button onClick={() => closeAgg()} className="w-[20%] md:w-[10%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-2 grid gap-1">
          <label htmlFor="users" className="mt-2 font-bold text-main text-xl">Usuario</label>          
          <input type="text" id="users" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>

          {/*<label htmlFor="date" className="mt-2 font-bold text-main text-xl">Fecha</label>
          <input type="date" min={0} id="date" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none"/>*/}
          
          {/*<label htmlFor="hour" className="mt-2 font-bold text-main text-xl">Hora</label> 
          <input type="time" id="hour" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] appearance-none outline-none"/>*/}

          <label htmlFor="method" className="mt-2 font-bold text-main text-xl">Metodo</label>
          <select id="method" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>(Stripe 177€ + 20€/año)</option>
            <option>Manual</option>
          </select>

          <label htmlFor="Bill" className="mt-2 font-bold text-main text-xl">Factura</label>
          <select id="Bill" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[45%] outline-none">
            <option>Factura</option>
            <option>No Disponible</option>
          </select>

          <div className="relative top-7 left-[35%] md:left-[40%] text-center text-sm md:text-lg w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Agregar" />
          </div>
        </form>
      </div>
    </div>
  );
};	










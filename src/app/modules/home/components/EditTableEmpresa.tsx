/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeEdit: any;
}

export const EditTableEmpresa  = ({closeEdit}:Props) => {

  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[75%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[85%] pl-[38%] md:pl-[42%] text-main text-xl font-bold">Editar</h1>
          <button onClick={() => closeEdit()} className="w-[15%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-10 grid gap-1]">
          <label htmlFor="name" className="mt-2 font-bold text-main text-xl">Nombre</label>          
          <input type="text" id="name" className="shadow-xl border border-gray-400 rounded-md w-[60%]  outline-none"/>

          <label htmlFor="cif" className="mt-2 font-bold text-main text-xl">CIF</label> 
          <input type="text" id="cif" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="porcen" className="mt-2 font-bold text-main text-xl">Participación (porcentaje)</label> 
          <input type="number" id="porcen" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="Email" className="mt-2 font-bold text-main text-xl">Correo electrónico (socios)</label> 
          <input type="Email" id="Email" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>


          <label htmlFor="valor" className="mt-2 font-bold text-main text-xl">Valor</label> 
          <input type="number" pattern="[0-9]" id="valor" className="shadow-xl border border-gray-400 rounded-md w-[60%] appearance-none outline-none"/>

          <label htmlFor="benef" className="mt-2 font-bold text-main text-xl">beneficiario</label>
          <select id="benef" className="py-0.5 shadow-xl border border-gray-400 rounded-md w-[60%] outline-none">
            <option>No especificado</option>
          </select>

          <div className="relative top-7 left-[35%] md:left-[32%] text-center w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Guardar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  closeEdit: any;
}

export const EditTableAffiliates = ({closeEdit}:Props) => {

  return (
    <div className="box-content mx-auto md:ml-[21%]  w-[77%] h-[37rem]">
      <div className="box-container relative mx-auto top-[15%] w-[100%] md:w-[40%] h-[30%] bg-white rounded-[2rem]">
        
        <div className="flex w-full">
          <h1 className="w-[90%] pl-[45%] text-main text-xl font-bold">Editar</h1>
          <button onClick={() => closeEdit()} className="w-[20%] md:w-[10%] text-main text-xl">x</button>
        </div>
        
        <form className="ml-2 flex flex-col items-center gap-1">
          <label htmlFor="redirection" className="mt-2 font-bold text-main text-xl">Redireccion</label> 
          <input type="url" id="redirection" className="shadow-xl border border-gray-400 rounded-md w-[60%] md:w-[65%] appearance-none outline-none"/>

          <div className="relative top-7 text-center w-[30%] md:w-[25%] h-[100%] bg-main rounded-md">
            <input className="text-white cursor-pointer" type="submit" value="Agregar" />
          </div>
        </form>
      </div>
    </div>
  );
};





















/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Explicacion: string;
  benef: string;
  edit: any;
  Ubicacion: string;
}
export const ContentTableDeudas = ({Explicacion, benef, Ubicacion, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Explicacion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Ubicacion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <div className="bg-main cursor-pointer rounded-md px-0.1 lg:px-5 lg:py-0.1"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















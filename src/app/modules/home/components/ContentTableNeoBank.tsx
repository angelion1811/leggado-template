/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Entidad: string;
  Datos: string;
  benef: string;
  edit: any;
  Ubicacion: string;
}
export const ContentTableNeoBank = ({Entidad, Datos, benef, Ubicacion, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Entidad}</td>
      <td className="un_one h-[5] text-xs lg:text-sm text-center">{Datos}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Ubicacion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center flex justify-center">
        <div className="bg-main text-white cursor-pointer rounded-md w-[40%]"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















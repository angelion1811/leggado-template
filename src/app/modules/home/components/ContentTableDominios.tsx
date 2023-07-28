/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Dominio: string;
  Registrador: string;
  Datos: string;
  edit: any;
  val: number;
  benef: string;
  Ubicacion: string;
}
export const ContentTableDominios = ({Dominio, Registrador, Datos, val,  benef, Ubicacion, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Dominio}</td>
      <td className="un_one h-[5] text-xs lg:text-sm text-center ">{Registrador}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center ">{Datos}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Ubicacion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{val}€</td>
      <td className="h-[5] text-xs lg:text-sm text-center flex justify-center">
        <div className="bg-main text-white cursor-pointer rounded-md w-[40%]"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















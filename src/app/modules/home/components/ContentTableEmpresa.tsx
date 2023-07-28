/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Nombre: string;
  CIF: string;
  benef: string;
  edit: any;
  val: number;
  Correo: string;
  Participacion: string;
}
export const ContentTableEmpresa = ({Nombre, CIF, benef, Participacion, val, Correo, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Nombre}</td>
      <td className="un_one h-[5] text-xs lg:text-sm text-center">{CIF}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Participacion}</td>
      <td className="un_last h-[5] text-xs lg:text-sm text-center">{Correo}</td>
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





















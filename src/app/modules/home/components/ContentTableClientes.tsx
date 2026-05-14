/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Nombre: string;
  Trabajo: string;
  Periodicidad: string;
  edit: any;
  val: number;
  benef: string;
  Contacto: string;
}
export const ContentTableClientes = ({Nombre, Trabajo, Periodicidad, val, benef, Contacto, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Nombre}</td>
      <td className="un_one h-[5] text-xs lg:text-sm text-center ">{Trabajo}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center ">{Periodicidad}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Contacto}</td>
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





















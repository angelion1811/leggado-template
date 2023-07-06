/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Nombre: string;
  Trabajo: string;
  Periodicidad: string;
  edit: any;
  benef: string;
  Contacto: string;
}
export const ContentTableClientes = ({Nombre, Trabajo, Periodicidad, benef, Contacto, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Nombre}</td>
      <td className="h-[5] text-xs lg:text-sm text-center ">{Trabajo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center ">{Periodicidad}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Contacto}</td>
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





















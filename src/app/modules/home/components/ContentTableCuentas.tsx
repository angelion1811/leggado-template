/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Entidad: string;
  Oficina: string;
  edit: any;
  benef: string;
}
export const ContentTableCuentas = ({Entidad, Oficina, benef, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Entidad}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Oficina}</td>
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





















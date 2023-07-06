/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  correo: string;
  ubi: string;
  benef: string;
  val: number;
  edit: any;
}
export const ContentTableEmail = ({correo, ubi, benef, val, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{correo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{ubi}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">€{val}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <div className="bg-main cursor-pointer rounded-md px-0.1 lg:px-5 lg:py-0.1"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















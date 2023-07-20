/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Acuerdo: string;
  edit: any;
  benef: string;
}
export const ContentTableAcuerdo = ({Acuerdo, benef , edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Acuerdo}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center flex justify-center">
        <div className="bg-main text-white cursor-pointer rounded-md w-[40%]"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















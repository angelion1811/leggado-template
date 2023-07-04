
interface prop {
  Acuerdo: string;
  benef: string;
}
export const ContentTableAcuerdo = ({Acuerdo, benef } : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Acuerdo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1">Editar</button>
      </td>
    </tr>
    
      
  );
};





















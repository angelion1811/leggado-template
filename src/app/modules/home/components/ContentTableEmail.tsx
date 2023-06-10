
interface prop {
  correo: string;
  ubi: string;
  benef: string;
  val: number;
}
export const ContentTableEmail = ({correo, ubi, benef, val} : prop) => {
  


  return (
    
    <tr className=" border-t border-b border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{correo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{ubi}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">€{val}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1">Editar</button>
      </td>
    </tr>
    
      
  );
};





















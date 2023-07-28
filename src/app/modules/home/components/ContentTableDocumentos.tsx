
/* eslint-disable @typescript-eslint/no-explicit-any */
interface prop {
  val: number;
  Documento: string;
  Nota: string;
  edit: any;
  Tipo: string;
}
export const ContentTableDocumentos = ({Documento, Nota, val, Tipo, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Documento}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Tipo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Nota}</td>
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





















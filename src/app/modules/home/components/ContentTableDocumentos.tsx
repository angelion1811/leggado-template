
/* eslint-disable @typescript-eslint/no-explicit-any */
interface prop {
  Documento: string;
  Nota: string;
  edit: any;
  Tipo: string;
}
export const ContentTableDocumentos = ({Documento, Nota, Tipo, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Documento}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Tipo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Nota}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <div className="bg-main cursor-pointer rounded-md px-0.1 lg:px-5 lg:py-0.1"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















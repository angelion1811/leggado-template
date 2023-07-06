
interface prop {
  Documento: string;
  Nota: string;
  Tipo: string;
}
export const ContentTableDocumentos = ({Documento, Nota, Tipo} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Documento}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Tipo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Nota}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1">Editar</button>
      </td>
    </tr>
    
      
  );
};





















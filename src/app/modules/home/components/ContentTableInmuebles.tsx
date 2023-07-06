
interface prop {
  Pais: string;
  Direccion: string;
  Valor: string;
  Hipoteca: string;
}
export const ContentTableInmuebles = ({Pais, Direccion , Valor, Hipoteca }: prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Pais}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Direccion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Valor}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Hipoteca}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1">Editar</button>
      </td>
    </tr>
    
      
  );
};





















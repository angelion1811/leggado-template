
/* eslint-disable @typescript-eslint/no-explicit-any */
interface prop {
  Pais: string;
  Direccion: string;
  Valor: string;
  edit: any;
  Hipoteca: string;
}
export const ContentTableInmuebles = ({Pais, Direccion , Valor, Hipoteca, edit }: prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Pais}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Direccion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Valor}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Hipoteca}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <div className="bg-main cursor-pointer rounded-md px-0.1 lg:px-5 lg:py-0.1"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















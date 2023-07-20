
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
      <td className="un_one h-[5] text-xs lg:text-sm text-center">{Direccion}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Valor}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Hipoteca}</td>
      <td className="h-[5] text-xs lg:text-sm text-center flex justify-center">
        <div className="bg-main text-white cursor-pointer rounded-md w-[40%]"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















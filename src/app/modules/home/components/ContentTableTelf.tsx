/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Dispositivo: string;
  Desbloqueo: string;
  Codigo_PIN: string;
  Codigo_PUK: string;
  val: number;
  Beneficiario: string;
  edit: any;
}
export const  ContentTableTelf = ({Dispositivo, Desbloqueo, Codigo_PIN, Codigo_PUK, Beneficiario, val, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Dispositivo}</td>
      <td className="un_one h-[5] text-xs lg:text-sm text-center">{Desbloqueo}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Codigo_PIN}</td>
      <td className="un_first h-[5] text-xs lg:text-sm text-center">{Codigo_PUK}</td>
      <td className="un_last h-[5] text-xs lg:text-sm text-center">{Beneficiario}</td>
      <td className="un_one h-[5] text-xs lg:text-sm text-center">{val}€</td>
      <td className="h-[5] text-xs lg:text-sm text-center flex justify-center">
        <div className="bg-main text-white cursor-pointer rounded-md w-[40%]"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















/* eslint-disable @typescript-eslint/no-explicit-any */

interface prop {
  Dispositivo: string;
  Desbloqueo: string;
  Codigo_PIN: string;
  Codigo_PUK: string;
  Beneficiario: string;
  edit: any;
}
export const ContentTableTelf = ({Dispositivo, Desbloqueo, Codigo_PIN, Codigo_PUK, Beneficiario, edit} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Dispositivo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Desbloqueo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Codigo_PIN}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Codigo_PUK}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Beneficiario}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <div className="bg-main cursor-pointer rounded-md px-0.1 lg:px-5 lg:py-0.1"
        onClick={()=>edit()}>
          Editar
        </div>
      </td>
    </tr>
    
      
  );
};





















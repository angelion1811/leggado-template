
interface prop {
  Nombre: string;
  CIF: string;
  benef: string;
  Correo: string;
  Participacion: string;
}
export const ContentTableEmpresa = ({Nombre, CIF, benef, Participacion, Correo} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Nombre}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{CIF}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Participacion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Correo}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1">Editar</button>
      </td>
    </tr>
    
      
  );
};





















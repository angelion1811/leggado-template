
interface prop {
  Dominio: string;
  Registrador: string;
  Datos: string;
  benef: string;
  Ubicacion: string;
}
export const ContentTableDominios = ({Dominio, Registrador, Datos, benef, Ubicacion} : prop) => {
  


  return (
    
    <tr className=" border-t border-main">
      <td className="h-[5] text-xs lg:text-sm text-center ">{Dominio}</td>
      <td className="h-[5] text-xs lg:text-sm text-center ">{Registrador}</td>
      <td className="h-[5] text-xs lg:text-sm text-center ">{Datos}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{Ubicacion}</td>
      <td className="h-[5] text-xs lg:text-sm text-center">{benef}</td>
      <td className="h-[5] text-xs lg:text-sm text-center text-white w-[10%] h-px">
        <button className="bg-main rounded-md px-0.1 lg:px-5 lg:py-0.1">Editar</button>
      </td>
    </tr>
    
      
  );
};





















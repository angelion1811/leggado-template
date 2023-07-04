
import { ContentTableWebs } from "./ContentTableWebs";
export const TableWebs = () => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="w-[30%] text-xs  lg:text-base font-bold text-main ">Url de ADMIN</th>
                <th className="w-[20%] text-xs  lg:text-base font-bold text-main">Datos de acceso (email de registro)</th>
                <th className="w-[20%] text-xs  lg:text-base font-bold text-main">Ubicación de la contraseña</th>
                <th className="w-[10%] text-xs  lg:text-base font-bold text-main">Beneficiario</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableWebs Url="montandomelo.online/wp-admin" Datos="seisdedos@hotmail.com" benef="María Vívas" Ubicacion="Libreta negra" />
            </tbody>

          </table>

          <div className="absolute inset-x-0 bottom-0 w-full h-24">
            
            <button className="box-border h-14 w-14 absolute inset-y-5 right-20 rounded-full bg-main text-white text-xl"
            >+</button>

          </div>

        </div>

    </section>
      
  );
};





















                

import { ContentTableHosting } from "./ContentTableHosting";
export const TableHosting = () => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Empresa</th>
                <th className="text-xs  lg:text-base font-bold text-main">Datos de acceso (Email o teléfono)</th>
                <th className="text-xs  lg:text-base font-bold text-main">Ubicación de la contraseña</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableHosting Empresa="Profesionalhosting" Datos="jperez25@gmail.com" benef="María Vívas" Ubicacion="Libreta negra" />
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                
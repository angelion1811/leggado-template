import { ContentTableClientes } from "./ContentTableClientes";

export const TableClientes = () => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Nombre del cliente</th>
                <th className="text-xs  lg:text-base font-bold text-main ">Trabajo</th>
                <th className="text-xs  lg:text-base font-bold text-main ">Periodicidad</th>
                <th className="text-xs  lg:text-base font-bold text-main">Contacto</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableClientes Nombre="" Trabajo="" Periodicidad="" Contacto="Libreta negra" benef="María Vívas"  />
            </tbody>

          </table>

          

        </div>

    </section>
      
  );
};





















                
import { ContentTableEmpresa } from "./ContentTableEmpresa";

export const TableEmpresa = () => {

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <table className="mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs  lg:text-base font-bold text-main ">Nombre</th>
                <th className="text-xs  lg:text-base font-bold text-main">CIF</th>
                <th className="text-xs  lg:text-base font-bold text-main">Participación (porcentaje)</th>
                <th className="text-xs  lg:text-base font-bold text-main">Correo electrónico (socios)</th>
                <th className="text-xs  lg:text-base font-bold text-main">Beneficiario</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t overflow-auto">

            
                <ContentTableEmpresa Nombre="YOUNG AND REBEL SL" CIF="B90369968" Participacion="" Correo="ceo@opositores.net" benef="María Vívas"/>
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





















                
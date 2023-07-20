/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-types */
import { InfoPayments } from "../../../data/InfoPayments";
import { ContentTablePayments } from "./ContentTablePayments";
import { SetStateAction, useState } from "react"

interface prop {
  cant: string;
  search: string;
  delete: any;
}

export const TablePayments = ({cant, search }: prop ) => {
  
  const [CurrentPage, setCurrenPage] = useState(1)
  const recordsPerPage = parseInt(cant);
  const lastIndex = CurrentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const records = InfoPayments.slice(firstIndex, lastIndex);
  const nPage = Math.ceil(InfoPayments.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);
  search = search.toLocaleLowerCase();

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%] ">
          <div className="min-h-[500px] overflow-auto">
            <table className="mt-8 md:w-full h-auto table-fixed">
              
              <thead>
                <tr>
                  <th className="un_one px-2 text-xs  lg:text-lg font-bold text-main ">ID</th>
                  <th className="px-2 text-xs  lg:text-lg font-bold text-main">Usuarios</th>
                  <th className="un_one px-2 text-xs  lg:text-lg font-bold text-main">Fecha</th>
                  <th className="un_one px-2 text-xs  lg:text-lg font-bold text-main">Hora</th>
                  <th className="px-2 text-xs  lg:text-lg font-bold text-main">Metodo</th>
                  <th className="px-2 text-xs  lg:text-lg font-bold text-main">Factura</th>
                  <th className="px-2 text-xs  lg:text-lg font-bold text-main">Opciones</th>
              
                </tr>
              </thead>

              <tbody className="container mx-auto border-t">

                {records.filter(info=> info.Name.toLocaleLowerCase().includes(search)).map( elem => (
                  <ContentTablePayments ID={elem.ID} Name={elem.Name} Date={elem.Date} Hours={elem.Hours} Method={elem.Method} invoice={elem.invoice} delete="" />
                ))
                }
              </tbody>

            </table>
          </div>

          <nav className="box-container w-full h-[5%]  absolute bottom-10 flex justify-between text-main">
            <h1>Mostrando {firstIndex+1}-{lastIndex > InfoPayments.length ? `${InfoPayments.length}` : `${lastIndex}`} de {InfoPayments.length}</h1>
            
            
            
            <ul className="text-xs text-main flex">
              <li>
                <a href="#"
                  className={`${CurrentPage === firstIndex+1 ? 'invisible' :"" }`} 
                  onClick={()=>prePage(CurrentPage, setCurrenPage)}>anterior</a>
              </li>
              <li>
                <a href="#"
                className={`px-0.5 ${CurrentPage === 1 ? 'underline' :"" } 
                            ${CurrentPage === 2 ? 'hidden' :"" }
                `} 
                onClick={() => setCurrenPage(1)}>{CurrentPage > 1 ? "1 ..." : "" }</a>
              </li>
              {
                numbers.map((n) => (
                  <li>
                    <a href="#" 
                      className={`px-px ${CurrentPage === n ? "underline" : ""} 
                                  ${CurrentPage+1 < n   ? "hidden" : "" }
                                  ${CurrentPage-1 > n   ? "hidden" : "" }

                      `}
                      onClick={() => changeCPage(n, setCurrenPage)}
                      >{n}</a>
                  </li>
                )

                )
              }
              <li>
                <a href="#"
                className={`px-0.5 ${CurrentPage === nPage ? 'underline' :"" } 
                            ${CurrentPage === nPage-1 ? 'hidden' :"" }

                `} 
                onClick={() => setCurrenPage(nPage)}>{CurrentPage < nPage ? `... ${nPage}` : "" }</a>
              </li>
              <li>
                <a href="#"
                className={`${CurrentPage === nPage ? 'invisible' :"" } px-0.5`} 
                onClick={() => nextPage (CurrentPage, nPage, setCurrenPage)}>siguente</a>
              </li>
            </ul>

          </nav>

        </div>

    </section>
      
  );
};

function prePage (CurrentPage: number, funct: { (value: SetStateAction<number>): void; (arg0: number): void; } ) {
  if ( CurrentPage !== 1 ) {
    funct (CurrentPage - 1)
  }
}

function changeCPage (id: number, funct: { (value: SetStateAction<number>): void; (arg0: number): void; } ) {
  funct(id)
}

function nextPage (CurrentPage: number, nPage: number, funct: { (value: SetStateAction<number>): void; (arg0: number): void; } )  {
  if ( CurrentPage !== nPage ) {
    funct (CurrentPage + 1)
  }
}






















                
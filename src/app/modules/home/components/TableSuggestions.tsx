import { InfoSuggestions } from "../../../data/InfoSuggestions";
import { ContentTableSuggestions } from "./ContentTableSuggestions";
import { SetStateAction, useState } from "react"

interface prop {
  cant: string;
  search: string;
}

export const TableSuggestions = ({cant, search}: prop ) => {
  
  const [CurrentPage, setCurrenPage] = useState(1)
  const recordsPerPage = parseInt(cant);
  const lastIndex = CurrentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const records = InfoSuggestions.slice(firstIndex, lastIndex);
  const nPage = Math.ceil(InfoSuggestions.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);
  search = search.toLocaleLowerCase();

  return (
    
    <section className="m-0 px-3 h-full">
        
        <div className="relative h-[90%]">
          <div className="max-h-[310px] overflow-auto">
            <table className="mt-8 w-[40rem] md:w-full h-auto table-fixed ">
              
              <thead>
                <tr>
                  <th className="text-xs w-[10%] lg:text-base font-bold text-main ">ID</th>
                  <th className="text-xs w-[15%] lg:text-base font-bold text-main">Usuarios</th>
                  <th className="text-xs w-[10%] lg:text-base font-bold text-main">Fecha</th>
                  <th className="text-xs w-[10%] lg:text-base font-bold text-main">Hora</th>
                  <th className="text-xs w-[55%] lg:text-base font-bold text-main">Sugerencias</th>
              
                </tr>
              </thead>

              <tbody className="container mx-auto border-t overflow-y-scroll">

                {records.filter(info=> info.Name.toLocaleLowerCase().includes(search)).map( elem => (
                  <ContentTableSuggestions ID={elem.ID} Name={elem.Name} Date={elem.Date} Hours={elem.Hours} Suggestions={elem.Suggestions} />
                ))
                }
              </tbody>

            </table>
          </div>

          <nav className="box-container w-full h-[5%]  absolute bottom-0 flex justify-between text-main">
            <h1>Mostrando {firstIndex+1}-{lastIndex > InfoSuggestions.length ? `${InfoSuggestions.length}` : `${lastIndex}`} de {InfoSuggestions.length}</h1>
            
            
            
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






















                
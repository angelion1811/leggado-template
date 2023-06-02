import { InfoAffiliates } from "../../../data/InfoAffiliates";
import { ContentTableAffiliates } from "./ContentTableAffiliates";
import { SetStateAction, useState } from "react"

interface prop {
  cant: string;
  search: string;
}

export const TableAffiliates = ({cant, search}: prop ) => {
  
  const [CurrentPage, setCurrenPage] = useState(1)
  const recordsPerPage = parseInt(cant);
  const lastIndex = CurrentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const records = InfoAffiliates.slice(firstIndex, lastIndex);
  const nPage = Math.ceil(InfoAffiliates.length / recordsPerPage);
  const numbers = [...Array(nPage + 1).keys()].slice(1);
  search = search.toLocaleLowerCase();

  return (
    
    <section className="container w-full h-full">
        
        <div className="container container-center px-5 relative w-full h-[90%] ">
          <table className="container container-center mt-8 w-full h-auto table-fixed">
            
            <thead>
              <tr>
                <th className="text-xs w-[5%] lg:text-base font-bold text-main ">ID</th>
                <th className="text-xs w-[15%] lg:text-base font-bold text-main">Nombre</th>
                <th className="text-xs w-[10%] lg:text-base font-bold text-main">Registros</th>
                <th className="text-xs lg:text-base font-bold text-main">Enlace</th>
                <th className="text-xs lg:text-base font-bold text-main">Redireccion</th>
                <th className="text-xs w-[10%]  lg:text-base font-bold text-main">Opciones</th>
            
              </tr>
            </thead>

            <tbody className="container mx-auto border-t">

              {records.filter(info=> info.Name.toLocaleLowerCase().includes(search)).map( elem => (
                <ContentTableAffiliates ID={elem.ID} Name={elem.Name} Register={elem.Register} Link={elem.Link} Redirection=  {elem.Redirection} />
              ))
              }
            </tbody>

          </table>

          <nav className="box-container w-[90%] h-[5%]  absolute bottom-10 flex justify-between text-main">
            <h1>Mostrando {firstIndex+1}-{lastIndex > InfoAffiliates.length ? `${InfoAffiliates.length}` : `${lastIndex}`} de {InfoAffiliates.length}</h1>
            
            
            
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


















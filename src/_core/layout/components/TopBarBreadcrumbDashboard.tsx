import { ReactComponent as Search } from "../../../assets/media/svg/search.svg"

export const TopBarBreadcrumbDashboard = () => {
  return (
      <div className="row w-full h-[40%] md:h-[70%] relative justify-center">
        <input id="search" type="search" placeholder="Buscar" className="col-11 h-[100%] rounded-full outline-none border-2 border-main placeholder:font-bold placeholder:text-main placeholder:text-lg pl-[3.5rem] text-lg "
        />
        <div className="row m-0 h-[100%] p-0 justify-center items-center absolute left-[7%]">
          <div className="col-7 h-[95%] m-0 p-0">
            <Search className="w-[100%] h-[100%] "/>
          </div>
        </div>
        
      </div>
  )
}

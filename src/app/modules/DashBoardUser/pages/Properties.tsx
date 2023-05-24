import { Layout } from "../../../../_core/layout/core";

import { PropertiesCards } from "../../home/components/PropertiesCards";
import { PropertiesCardInfo } from "../../../data/PropirtiesCardInfo";

export const Properties = () =>{
    return (
        <Layout>
            <div className="col lg:col-12">
                <div className="bg-white w-[100%] lg:h-[521px] rounded-3xl shadow-2xl text-main">
                    <div className="p-1 pl-10">
                        <h1 className="text-lg sm:text-xl font-bold font-sans text-main">BIENES</h1>
                    </div>
                    
                    <div className="container mx-auto pt-2 grid grid-cols-1 sm:grid-cols-4 justify-items-center gap-3 w-[97%] h-[470px] overflow-auto">
                            
                            {PropertiesCardInfo.first.map((elem) => (
                                <PropertiesCards title={elem.title} Icon={elem.Icon} cantidad={elem.cantidad}/>
                            ))}

                    </div>


                </div>
            </div>
        </Layout>
    )
}

export default Properties;
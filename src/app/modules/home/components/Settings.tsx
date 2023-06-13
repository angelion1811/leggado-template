import { CardSettings } from "./CardsSettings";
import {  CardSettingsInfo } from "../../../data/CardSettings";
import { CardSettings1 } from "./CardsSettings1";
import { CardSettings2 } from "./CardsSettings2";

export const Settings = () => {

    return (

            <div className="col lg:col-12">
                <div className="mt-5 bg-white w-[100%] h-auto lg:h-[570px] rounded-3xl shadow-2xl text-main">
                    <div className="p-1 pl-10">
                        <h1 className="text-base xl:text-2xl font-bold font-sans text-main">Ajustes</h1>
                    </div>
                    
                    <div className="container mx-auto mt-5 grid grid-cols-1 sm:grid-cols-3 justify-items-center gap-3 w-[97%] h-[1024PX] md:h-[490px]">
                            
                            {CardSettingsInfo.first.map((elem) => (
                                <CardSettings title={elem.title} Icon={elem.Icon} />
                            ))}

                            <CardSettings1 />

                            <CardSettings2 />


                    </div>


                </div>
            </div>
  )
};





















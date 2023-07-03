/* eslint-disable @typescript-eslint/no-explicit-any */
import {ReactComponent as users} from "../../../../assets/media/svg/DASHBOARD USUARIO/foto usuario.svg" 
import {ReactComponent as edit} from "../../../../assets/media/svg/DASHBOARD USUARIO/editar.svg" 

interface Props {
  close: any;
}
export const EditProfile = ({ close }:Props) => {
  const Icon2 = users;
  const Icon = edit
  
  return (
    <div className="mx-auto mt-[10%] md:mt-[3%] max-w-[70%] md:max-w-[27rem] min-h-[38rem] md:min-h-[35rem] bg-white rounded-[2rem]">
      <div className="m-auto">
        
        <div className="flex">
          <h1 className="w-[90%] pl-3 text-main text-xl font-bold">Ajustes</h1>
          <button onClick={() => close()} className="w-[10%] text-main text-xl">x</button>
        </div>
        
        <form className="h-full" >
          
          <div className=" h-22 md:flex justify-center">
            <div className=" flex justify-center">
            <Icon2 className=" w-10 md:w-12"/>
            </div>
              <div className="mx-4 flex justify-between items-center">
                <h1 className="text-main text-base sm:text-sm font-bold">Ángel Selsdedos Gavira</h1>
                <button className="md:ml-2"> 
                  <Icon className="w-5"/>
                </button>
              </div>
          </div>

          <div className=" px-2 md:pl-[30%] md:mt-1 h-[78%] md:h-[85%] flex flex-col overflow-y-scroll">
            <label htmlFor="DNI" className="text-base text-main font-bold">Documento de indentificacion</label>
            <input type="text" name="DNI" className="w-[65%] md:w-[40%] outline-none border-2"/>

            <label htmlFor="email" className="text-base text-main font-bold">Email</label>
            <input type="email" name="email" className="w-[65%] md:w-[40%] outline-none border-2"/>

            <label htmlFor="phone" className="text-base text-main font-bold">Telefono</label>
            <input type="phone" min={0} name="phone"  className="w-[65%] md:w-[40%] outline-none border-2"/>
            
            <label htmlFor="address" className="text-base text-main font-bold">Direccion</label>
            <input type="text" name="address" className="w-[65%] md:w-[60%] outline-none border-2"/>

            <label htmlFor="province" className="text-base text-main font-bold">Provincia</label>
            <select name="province" className="w-[65%] md:w-[40%] outline-none border-2">
              <option value="sevilla">Sevilla</option>
              <option value="otro">Otro</option>
              <option value="x">X</option>
            </select>

            <label htmlFor="municipality" className="text-base text-main font-bold">Municipio</label>
            <input type="text" name="municipality" className="w-[65%] md:w-[50%] outline-none border"/>

            <label htmlFor="civilStatus" className="text-base text-main font-bold">Estado Civil</label>
            <select name="civilStatus" className="w-[65%] md:w-[30%] outline-none border-2">
              <option value="soltero/a">soltero/a</option>
              <option value="pareja de heho">pareja de heho</option>
              <option value="casado/a">casado/a</option>
              <option value="divorciado/a">divorciado/a</option>
              <option value="separado/a no legal">separado/a no legal</option>
              <option value=""></option>
            </select>
            
            <label htmlFor="deathInsurance" className="text-base text-main font-bold">Seguro de Decesos</label>
            <select name="deathInsurance" className="w-[65%] md:w-[20%] outline-none border-2">
              <option value="si">si</option>
              <option value="no">no</option>
            </select>
            
            <label htmlFor="will" className="text-base text-main font-bold">Testamento</label>
            <select name="will" className="w-[65%] md:w-[20%] outline-none border-2">
              <option value="si">si</option>
              <option value="no">no</option>
            </select>

            <input className="ml-[32%] md:ml-36 mt-5 mb-5 md:mt-1 bg-main py-1 rounded-2xl text-white w-[40%]" type="submit" value="guardar" />
          </div>
          
        </form>
      </div>
    </div>
  );
};





















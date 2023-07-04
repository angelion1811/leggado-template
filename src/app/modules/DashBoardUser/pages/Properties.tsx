import {ReactComponent as Email} from "../../../../assets/media/svg/DASHBOARD USUARIO/correos electronicos.svg"
import {ReactComponent as Telf} from "../../../../assets/media/svg/DASHBOARD USUARIO/telefonos moviles.svg"
import {ReactComponent as Bank} from "../../../../assets/media/svg/DASHBOARD USUARIO/Cuentas bancarias tradicionales.svg"
import {ReactComponent as NeoBanco} from "../../../../assets/media/svg/DASHBOARD USUARIO/NeoBanco.svg"
import {ReactComponent as Crypto} from "../../../../assets/media/svg/DASHBOARD USUARIO/Crypto.svg"
import {ReactComponent as Exchange} from "../../../../assets/media/svg/DASHBOARD USUARIO/exchanges.svg"
import {ReactComponent as Hosting} from "../../../../assets/media/svg/DASHBOARD USUARIO/hosting.svg"
import {ReactComponent as Webs} from "../../../../assets/media/svg/DASHBOARD USUARIO/Webs.svg"
import {ReactComponent as Acuerdo} from "../../../../assets/media/svg/DASHBOARD USUARIO/acuerdos privados.svg"
import {ReactComponent as Empr} from "../../../../assets/media/svg/DASHBOARD USUARIO/empresas y sociedades.svg"
import {ReactComponent as Affi} from "../../../../assets/media/svg/DASHBOARD USUARIO/afiliados.svg"
import {ReactComponent as Deudas} from "../../../../assets/media/svg/DASHBOARD USUARIO/deudas con terceros.svg"
import {ReactComponent as Dominios} from "../../../../assets/media/svg/DASHBOARD USUARIO/dominios.svg"
import {ReactComponent as Fondos} from "../../../../assets/media/svg/DASHBOARD USUARIO/fondos indexados.svg"
import {ReactComponent as Cliente} from "../../../../assets/media/svg/DASHBOARD USUARIO/clientes.svg"
import {ReactComponent as Redes} from "../../../../assets/media/svg/DASHBOARD USUARIO/redes sociales.svg"
import {ReactComponent as Password} from "../../../../assets/media/svg/DASHBOARD USUARIO/gestor de contraseña.svg"
import {ReactComponent as App} from "../../../../assets/media/svg/DASHBOARD USUARIO/aplicacion lifetime.svg"
import {ReactComponent as Docum} from "../../../../assets/media/svg/DASHBOARD USUARIO/documentos importantes.svg"
import {ReactComponent as inmueble} from "../../../../assets/media/svg/DASHBOARD USUARIO/inmuebles.svg"

import { Layout } from "../../../../_core/layout/core";

import { PropertiesCards } from "../../home/components/PropertiesCards";
import { ModalUsers } from "../../home/components/modalUsers";
import { ModalEmail } from "../../home/components/modalEmail";

import { Modal } from "../../home/components/Modals";
import { ModalTelf } from "../../home/components/modalTelf"
import { ModalNeoBank } from "../../home/components/modalNeobanco"
import { ModalCuentas } from "../../home/components/modalCuentas"
import { ModalCrypto } from "../../home/components/modalCrypto"
import { ModalExchanges } from "../../home/components/modalExchanges"
import { ModalHosting } from "../../home/components/modalHosting"
import { ModalWebs } from "../../home/components/modalWebs"
import { ModalAcuerdo } from "../../home/components/modalAcuerdo"
import { ModalEmpresa } from "../../home/components/modalEmpresa"
import { ModalAfiliados } from "../../home/components/modalAfiliados"
import { ModalDeudas } from "../../home/components/modalDeudas"



export const Properties = () =>{
    const [isEmail, openEmail, closeEmail] = Modal(false)
    const [isTelf, openTelf, closeTelf] = Modal(false)
    const [isCuentas, openCuentas, closeCuentas] = Modal(false)
    const [isNeoBank, openNeoBank, closeNeoBank] = Modal(false)
    const [isCrypto, openCrypto, closeCrypto] = Modal(false)
    const [isExchange, openExchange, closeExchange] = Modal(false)
    const [isHosting, openHosting, closeHosting] = Modal(false)
    const [isWebs, openWebs, closeWebs] = Modal(false)
    const [isAcuerdo, openAcuerdo, closeAcuerdo] = Modal(false)
    const [isEmpresa, openEmpresa, closeEmpresa] = Modal(false)
    const [isAfiliados, openAfiliados, closeAfiliados] = Modal(false)
    const [isDeudas, openDeudas, closeDeudas] = Modal(false)
    const [isDominios, openDominios, closeDominios] = Modal(false)

    return (
        <Layout>


            
            <ModalUsers isOpen={isEmail}>
                <ModalEmail close={closeEmail}/>
            </ModalUsers>

            <ModalUsers isOpen={isTelf}>
                <ModalTelf close={closeTelf}/>
            </ModalUsers>

            <ModalUsers isOpen={isCuentas}>
                <ModalCuentas close={closeCuentas}/>
            </ModalUsers>

            <ModalUsers isOpen={isNeoBank}>
                <ModalNeoBank close={closeNeoBank}/>
            </ModalUsers>

            <ModalUsers isOpen={isCrypto}>
                <ModalCrypto close={closeCrypto}/>
            </ModalUsers>

            <ModalUsers isOpen={isExchange}>
                <ModalExchanges close={closeExchange}/>
            </ModalUsers>

            <ModalUsers isOpen={isHosting}>
                <ModalHosting close={closeHosting}/>
            </ModalUsers>

            <ModalUsers isOpen={isWebs}>
                <ModalWebs close={closeWebs}/>
            </ModalUsers>

            <ModalUsers isOpen={isAcuerdo}>
                <ModalAcuerdo close={closeAcuerdo}/>
            </ModalUsers>

            <ModalUsers isOpen={isEmpresa}>
                <ModalEmpresa close={closeEmpresa}/>
            </ModalUsers>

            <ModalUsers isOpen={isAfiliados}>
                <ModalAfiliados close={closeAfiliados}/>
            </ModalUsers>

            <ModalUsers isOpen={isDeudas}>
                <ModalDeudas close={closeDeudas}/>
            </ModalUsers>


            <div className="col lg:col-12">
                <div className="bg-white rounded-3xl shadow-2xl text-main">
                    <div className="p-1 pl-10">
                        <h1 className="text-lg sm:text-xl font-bold font-sans text-main">BIENES</h1>
                    </div>
                    
                    <div className="mx-auto row flex justify-center">
                        <PropertiesCards title="Correos electronicos" Icon={Email} cantidad="€1,520" OpenModal={openEmail}/>

                        <PropertiesCards title="Telefonos moviles" Icon={Telf} cantidad="€1,520" OpenModal={openTelf}/>

                        <PropertiesCards title="Cuentas Bancarias Tradicionales" Icon={Bank} cantidad="€1,520" OpenModal={openCuentas}/>

                        <PropertiesCards title="NeoBanco (Banca Digital)" Icon={NeoBanco} cantidad="€1,520" OpenModal={openNeoBank}/>

                        <PropertiesCards title="Crypto" Icon={Crypto} cantidad="€1,520" OpenModal={openCrypto}/>

                        <PropertiesCards title="Exchange" Icon={Exchange} cantidad="€1,520" OpenModal={openExchange}/>

                        <PropertiesCards title="Hosting" Icon={Hosting} cantidad="€1,520" OpenModal={openHosting}/>

                        <PropertiesCards title="Webs" Icon={Webs} cantidad="€1,520" OpenModal={openWebs}/>

                        <PropertiesCards title="Acuerdos Privados" Icon={Acuerdo} cantidad="€1,520" OpenModal={openAcuerdo}/>

                        <PropertiesCards title="Empresas y sociedades" Icon={Empr} cantidad="€1,520" OpenModal={openEmpresa}/>

                        <PropertiesCards title="Afiliados" Icon={Affi} cantidad="€1,520" OpenModal={openAfiliados}/>

                        <PropertiesCards title="Deudas con terceros" Icon={Deudas} cantidad="€1,520" OpenModal={openDeudas}/>

                        <PropertiesCards title="Dominios" Icon={Dominios} cantidad="€1,520" OpenModal={openDominios}/>

  {/*                       <PropertiesCards title="Fondos Indexados" Icon={Fondos} cantidad="€1,520" OpenModal={}/>

                        <PropertiesCards title="Clientes (Trabajos Pendiente)" Icon={Cliente} cantidad="€1,520" OpenModal={}/>
                        
                        <PropertiesCards title="Redes Sociales" Icon={Redes} cantidad="€1,520" OpenModal={}/>
                        
                        <PropertiesCards title="Gestores de Contraseña" Icon={Password} cantidad="€1,520" OpenModal={}/>
                        
                        <PropertiesCards title="Aplicaciones Lifetime" Icon={App} cantidad="€1,520" OpenModal={}/>
                        
                        <PropertiesCards title="Documentos Importantes" Icon={Docum} cantidad="€1,520" OpenModal={}/>
                        
                        <PropertiesCards title="Inmuebles" Icon={inmueble} cantidad="€1,520" OpenModal={}/>*/}
    
                    </div>


                </div>
            </div>
        </Layout>
    )
}

export default Properties;
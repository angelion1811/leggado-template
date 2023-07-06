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
import { ModalFondos } from "../../home/components/modalFondos"
import { ModalClientes } from "../../home/components/modalClientes"
import { ModalDominios } from "../../home/components/modalDominios"
import { ModalRedes } from "../../home/components/modalRedes"
import { ModalPassword } from "../../home/components/modalPassword"
import { ModalApp } from "../../home/components/modalApp"
import { ModalDocumentos } from "../../home/components/modalDocumentos"
import { ModalInmuebles } from "../../home/components/modalInmuebles"

import { AddEmail } from "../../home/components/AddEmail"
import { EditTableEmail } from "../../home/components/EditTableEmail"
import { AddTelf } from "../../home/components/AddTelf"
import { EditTableTelf } from "../../home/components/EditTableTelf"
import { AddCuentas } from "../../home/components/AddCuentas"
import { EditTableCuentas } from "../../home/components/EditTableCuentas"
import { AddNeoBank } from "../../home/components/AddNeoBank"
import { EditTableNeoBank } from "../../home/components/EditTableNeoBank"
import { AddCrypto } from "../../home/components/AddCrypto"
import { EditTableCrypto } from "../../home/components/EditTableCrypto"
import { AddExchange } from "../../home/components/AddExchange"
import { EditTableExchange } from "../../home/components/EditTableExchange"
import { AddHosting } from "../../home/components/AddHosting"
import { EditTableHosting } from "../../home/components/EditTableHosting"
import { AddWebs } from "../../home/components/AddWebs"
import { EditTableWebs } from "../../home/components/EditTableWebs"
import { AddAcuerdo } from "../../home/components/AddAcuerdo"
import { EditTableAcuerdo } from "../../home/components/EditTableAcuerdo"
import { AddEmpresa } from "../../home/components/AddEmpresa"
import { EditTableEmpresa } from "../../home/components/EditTableEmpresa"
import { AddAfiliados } from "../../home/components/AddAfiliados"
import { EditTableAfiliados } from "../../home/components/EditTableAfiliados"
import { AddDeudas } from "../../home/components/AddDeudas"
import { EditTableDeudas } from "../../home/components/EditTableDeudas"
import { AddFondos } from "../../home/components/AddFondos"
import { EditTableFondos } from "../../home/components/EditTableFondos"
import { AddClientes } from "../../home/components/AddClientes"
import { EditTableClientes } from "../../home/components/EditTableClientes"
import { AddDominios } from "../../home/components/AddDominios"
import { EditTableDominios } from "../../home/components/EditTableDominios"
import { AddRedes } from "../../home/components/AddRedes"
import { EditTableRedes } from "../../home/components/EditTableRedes"
import { AddPassword } from "../../home/components/AddPassword"
import { EditTablePassword } from "../../home/components/EditTablePassword"
import { AddApp } from "../../home/components/AddApp"
import { EditTableApp } from "../../home/components/EditTableApp"
import { AddDocumentos } from "../../home/components/AddDocumentos"
import { EditTableDocumentos } from "../../home/components/EditTableDocumentos"
import { AddInmuebles } from "../../home/components/AddInmuebles"
import { EditTableInmuebles } from "../../home/components/EditTableInmuebles"





export const Properties = () =>{
    //modals Standard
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
    const [isFondos, openFondos, closeFondos] = Modal(false)
    const [isClientes, openClientes, closeClientes] = Modal(false)
    const [isRedes, openRedes, closeRedes] = Modal(false)
    const [isPassword, openPassword, closePassword] = Modal(false)
    const [isAplicacion, openAplicacion, closeAplicacion] = Modal(false)
    const [isDocumentos, openDocumentos, closeDocumentos] = Modal(false)
    const [isInmuebles, openInmuebles, closeInmuebles] = Modal(false)

    //modals Add
    const [isEmailAdd, openEmailAdd, closeEmailAdd] = Modal(false)
    const [isTelfAdd, openTelfAdd, closeTelfAdd] = Modal(false)
    const [isCuentasAdd, openCuentasAdd, closeCuentasAdd] = Modal(false)
    const [isNeoBankAdd, openNeoBankAdd, closeNeoBankAdd] = Modal(false)
    const [isCryptoAdd, openCryptoAdd, closeCryptoAdd] = Modal(false)
    const [isExchangeAdd, openExchangeAdd, closeExchangeAdd] = Modal(false)
    const [isHostingAdd, openHostingAdd, closeHostingAdd] = Modal(false)
    const [isWebsAdd, openWebsAdd, closeWebsAdd] = Modal(false)
    const [isAcuerdoAdd, openAcuerdoAdd, closeAcuerdoAdd] = Modal(false)
    const [isEmpresaAdd, openEmpresaAdd, closeEmpresaAdd] = Modal(false)
    const [isAfiliadosAdd, openAfiliadosAdd, closeAfiliadosAdd] = Modal(false)
    const [isDeudasAdd, openDeudasAdd, closeDeudasAdd] = Modal(false)
    const [isDominiosAdd, openDominiosAdd, closeDominiosAdd] = Modal(false)
    const [isFondosAdd, openFondosAdd, closeFondosAdd] = Modal(false)
    const [isClientesAdd, openClientesAdd, closeClientesAdd] = Modal(false)
    const [isRedesAdd, openRedesAdd, closeRedesAdd] = Modal(false)
    const [isPasswordAdd, openPasswordAdd, closePasswordAdd] = Modal(false)
    const [isAplicacionAdd, openAplicacionAdd, closeAplicacionAdd] = Modal(false)
    const [isDocumentosAdd, openDocumentosAdd, closeDocumentosAdd] = Modal(false)
    const [isInmueblesAdd, openInmueblesAdd, closeInmueblesAdd] = Modal(false)

    //modals Edit
    const [isEmailEdit, openEmailEdit, closeEmailEdit] = Modal(false)
    const [isTelfEdit, openTelfEdit, closeTelfEdit] = Modal(false)
    const [isCuentasEdit, openCuentasEdit, closeCuentasEdit] = Modal(false)
    const [isNeoBankEdit, openNeoBankEdit, closeNeoBankEdit] = Modal(false)
    const [isCryptoEdit, openCryptoEdit, closeCryptoEdit] = Modal(false)
    const [isExchangeEdit, openExchangeEdit, closeExchangeEdit] = Modal(false)
    const [isHostingEdit, openHostingEdit, closeHostingEdit] = Modal(false)
    const [isWebsEdit, openWebsEdit, closeWebsEdit] = Modal(false)
    const [isAcuerdoEdit, openAcuerdoEdit, closeAcuerdoEdit] = Modal(false)
    const [isEmpresaEdit, openEmpresaEdit, closeEmpresaEdit] = Modal(false)
    const [isAfiliadosEdit, openAfiliadosEdit, closeAfiliadosEdit] = Modal(false)
    const [isDeudasEdit, openDeudasEdit, closeDeudasEdit] = Modal(false)
    const [isDominiosEdit, openDominiosEdit, closeDominiosEdit] = Modal(false)
    const [isFondosEdit, openFondosEdit, closeFondosEdit] = Modal(false)
    const [isClientesEdit, openClientesEdit, closeClientesEdit] = Modal(false)
    const [isRedesEdit, openRedesEdit, closeRedesEdit] = Modal(false)
    const [isPasswordEdit, openPasswordEdit, closePasswordEdit] = Modal(false)
    const [isAplicacionEdit, openAplicacionEdit, closeAplicacionEdit] = Modal(false)
    const [isDocumentosEdit, openDocumentosEdit, closeDocumentosEdit] = Modal(false)
    const [isInmueblesEdit, openInmueblesEdit, closeInmueblesEdit] = Modal(false)


    return (
        <Layout>


            
            <ModalUsers isOpen={isEmail}>
                <ModalEmail close={closeEmail} Add={openEmailAdd} Edit={openEmailEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isEmailAdd} >
                <AddEmail closeAgg = {closeEmailAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isEmailEdit}>
                <EditTableEmail closeEdit={closeEmailEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isTelf}>
                <ModalTelf close={closeTelf} Add={openTelfAdd} Edit={openTelfEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isTelfAdd}>
                <AddTelf closeAgg = {closeTelfAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isTelfEdit}>
                <EditTableTelf closeEdit={closeTelfEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isCuentas}>
                <ModalCuentas close={closeCuentas} Add={openCuentasAdd} Edit={openCuentasEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isCuentasAdd} >
                <AddCuentas closeAgg = {closeCuentasAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isCuentasEdit}>
                <EditTableCuentas closeEdit={closeCuentasEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isNeoBank} >
                <ModalNeoBank close={closeNeoBank} Add={openNeoBankAdd} Edit={openNeoBankEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isNeoBankAdd} >
                <AddNeoBank closeAgg = {closeNeoBankAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isNeoBankEdit}>
                <EditTableNeoBank closeEdit={closeNeoBankEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isCrypto} >
                <ModalCrypto close={closeCrypto} Add={openCryptoAdd} Edit={openCryptoEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isCryptoAdd} >
                <AddCrypto closeAgg = {closeCryptoAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isCryptoEdit}>
                <EditTableCrypto closeEdit={closeCryptoEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isExchange}>
                <ModalExchanges close={closeExchange} Add={openExchangeAdd} Edit={openExchangeEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isExchangeAdd} >
                <AddExchange closeAgg = {closeExchangeAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isExchangeEdit}>
                <EditTableExchange closeEdit={closeExchangeEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isHosting}>
                <ModalHosting close={closeHosting} Add={openHostingAdd} Edit={openHostingEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isHostingAdd} >
                <AddHosting closeAgg = {closeHostingAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isHostingEdit}>
                <EditTableHosting closeEdit={closeHostingEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isWebs}>
                <ModalWebs close={closeWebs} Add={openWebsAdd} Edit={openWebsEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isWebsAdd} >
                <AddWebs closeAgg = {closeWebsAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isWebsEdit}>
                <EditTableWebs closeEdit={closeWebsEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isAcuerdo}>
                <ModalAcuerdo close={closeAcuerdo} Add={openAcuerdoAdd} Edit={openAcuerdoEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isAcuerdoAdd} >
                <AddAcuerdo closeAgg = {closeAcuerdoAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isAcuerdoEdit}>
                <EditTableAcuerdo closeEdit={closeAcuerdoEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isEmpresa}>
                <ModalEmpresa close={closeEmpresa} Add={openEmpresaAdd} Edit={openEmpresaEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isEmpresaAdd} >
                <AddEmpresa closeAgg = {closeEmpresaAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isEmpresaEdit}>
                <EditTableEmpresa closeEdit={closeEmpresaEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isAfiliados}>
                <ModalAfiliados close={closeAfiliados} Add={openAfiliadosAdd} Edit={openAfiliadosEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isAfiliadosAdd} >
                <AddAfiliados closeAgg = {closeAfiliadosAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isAfiliadosEdit}>
                <EditTableAfiliados closeEdit={closeAfiliadosEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isDeudas}>
                <ModalDeudas close={closeDeudas} Add={openDeudasAdd} Edit={openDeudasEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isDeudasAdd} >
                <AddDeudas closeAgg = {closeDeudasAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isDeudasEdit}>
                <EditTableDeudas closeEdit={closeDeudasEdit}/>
            </ModalUsers>
            

            <ModalUsers isOpen={isFondos}>
                <ModalFondos close={closeFondos} Add={openFondosAdd} Edit={openFondosEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isFondosAdd} >
                <AddFondos closeAgg = {closeFondosAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isFondosEdit}>
                <EditTableFondos closeEdit={closeFondosEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isClientes}>
                <ModalClientes close={closeClientes} Add={openClientesAdd} Edit={openClientesEdit} />
            </ModalUsers>
            <ModalUsers isOpen={isClientesAdd} >
                <AddClientes closeAgg = {closeClientesAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isClientesEdit}>
                <EditTableClientes closeEdit={closeClientesEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isDominios}>
                <ModalDominios close={closeDominios} Add={openDominiosAdd} Edit={openDominiosEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isDominiosAdd} >
                <AddDominios closeAgg = {closeDominiosAdd} />
            </ModalUsers>
            <ModalUsers isOpen={isDominiosEdit}>
                <EditTableDominios closeEdit={closeDominiosEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isRedes}>
                <ModalRedes close={closeRedes}  Add={openRedesAdd} Edit={openRedesEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isRedesAdd} >
                <AddRedes closeAgg = {closeRedesAdd}/>
            </ModalUsers>
            <ModalUsers isOpen={isRedesEdit}>
                <EditTableRedes closeEdit={closeRedesEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isPassword}>
                <ModalPassword close={closePassword} Add={openPasswordAdd} Edit={openPasswordEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isPasswordAdd} >
                <AddPassword closeAgg = {closePasswordAdd}/>
            </ModalUsers>
            <ModalUsers isOpen={isPasswordEdit}>
                <EditTablePassword closeEdit={closePasswordEdit}/>
            </ModalUsers>

            <ModalUsers isOpen={isAplicacion}>
                <ModalApp close={closeAplicacion} Add={openAplicacionAdd} Edit={openAplicacionEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isAplicacionAdd} >
                <AddApp closeAgg = {closeAplicacionAdd}/>
            </ModalUsers>
            <ModalUsers isOpen={isAplicacionEdit}>
                <EditTableApp closeEdit={closeAplicacionEdit}/>
            </ModalUsers>
            
            <ModalUsers isOpen={isDocumentos}>
                <ModalDocumentos close={closeDocumentos} Add={openDocumentosAdd} Edit={openDocumentosEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isDocumentosAdd} >
                <AddDocumentos closeAgg = {closeDocumentosAdd}/>
            </ModalUsers>
            <ModalUsers isOpen={isDocumentosEdit}>
                <EditTableDocumentos closeEdit={closeDocumentosEdit}/>
            </ModalUsers>
            
            <ModalUsers isOpen={isInmuebles}>
                <ModalInmuebles close={closeInmuebles} Add={openInmueblesAdd} Edit={openInmueblesEdit}/>
            </ModalUsers>
            <ModalUsers isOpen={isInmueblesAdd} >
                <AddInmuebles closeAgg = {closeInmueblesAdd}/>
            </ModalUsers>
            <ModalUsers isOpen={isInmueblesEdit}>
                <EditTableInmuebles closeEdit={closeInmueblesEdit}/>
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

                        <PropertiesCards title="Fondos Indexados" Icon={Fondos} cantidad="€1,520" OpenModal={openFondos}/>

                        <PropertiesCards title="Clientes (Trabajos Pendiente)" Icon={Cliente} cantidad="€1,520" OpenModal={openClientes}/>
                        
                        <PropertiesCards title="Redes Sociales" Icon={Redes} cantidad="€1,520" OpenModal={openRedes}/>
                        
                        <PropertiesCards title="Gestores de Contraseña" Icon={Password} cantidad="€1,520" OpenModal={openPassword}/>
                        
                        <PropertiesCards title="Aplicaciones Lifetime" Icon={App} cantidad="€1,520" OpenModal={openAplicacion}/>
                        
                        <PropertiesCards title="Documentos Importantes" Icon={Docum} cantidad="€1,520" OpenModal={openDocumentos}/>
                        
                        <PropertiesCards title="Inmuebles" Icon={inmueble} cantidad="€1,520" OpenModal={openInmuebles}/>
    
                    </div>


                </div>
            </div>
        </Layout>
    )
}

export default Properties;
/* eslint-disable @typescript-eslint/no-explicit-any */

interface Props {
  children: any;
  isOpen: any;
}
export const ModalUsers = ({ children, isOpen}: Props) => {


  return (
    
    <>

      
    {
      //*/
      isOpen &&<div 
      className={ "min-w-[100vw] h-[100%] overflow-auto top-0 left-0 fixed flex bg-[rgb(0,0,0,0.5)] z-[100] justify-center items-center m-0 p-0"}>
        {children}
      </div>
      //*/
    }
    
    
    </>
      
  );
};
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
      className={ "w-[100vw] min-h-[100%] overflow-auto top-0 left-0 fixed d-flex bg-[rgb(0,0,0,0.5)] z-[100]"}>
        <div className="md:mt-3 lg:mt-2">{children}</div>
      </div>
      //*/
    }
    
    
    </>
      
  );
};
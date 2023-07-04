import {useState} from "react"


export const Modal = (initialValue = false) => {
  const [isOpen, setOpen] = useState(initialValue);

    function openModal() {setOpen(true)}

    function closeModal() {setOpen(false)}

    return [isOpen, openModal, closeModal]
  
};
























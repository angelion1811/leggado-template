/* eslint-disable @typescript-eslint/no-explicit-any */
import {useState} from "react"

export const useModal = (initialValue = false) => {
    
    const [isOpen, setOpen] = useState(initialValue);
    const openModal = () => setOpen(true);
    const closeModal = () => setOpen(false);
  
    return [isOpen, openModal, closeModal]
};
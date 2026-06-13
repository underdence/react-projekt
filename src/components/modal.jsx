import { useEffect } from "react";
import { MdArrowBackIos } from "react-icons/md";

function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className='modal-backdrop' onClick={onClose}>
      <div className='modal' onClick={(e) => e.stopPropagation()}>
        <button className='modal__close' onClick={onClose}>
          <MdArrowBackIos className='modal__close-icon' />
        </button>
        <h2 className='modal__title'>Dodaj transakcje</h2>
        {children}
      </div>
    </div>
  );
}

export default Modal;

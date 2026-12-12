import React, { useEffect } from 'react';
import './Modal.scss';
import Close from 'svg/Close';

// Управляемая модалка: видимость задаётся пропом isOpen, закрытие — через onClose.
const Modal = ({ children, modalName = '', isOpen = false, onClose }) => {
    // Пока модалка открыта — блокируем прокрутку body
    useEffect(() => {
        if (!isOpen) return;
        document.body.classList.add('no_scroll');
        return () => document.body.classList.remove('no_scroll');
    }, [isOpen]);

    const close = () => {
        if (onClose) onClose();
    }

    // Клик по затемнённому фону (а не по содержимому) закрывает модалку
    const onWrapperClick = (e) => {
        if (e.target === e.currentTarget) close();
    }

    return (
        <div onClick={onWrapperClick} className={'modal_wrapper flex ' + (isOpen ? '' : 'hide ') + modalName}>
            <div className="modal">
                <Close onClick={close} className="modal_close" />
                {children}
            </div>
        </div>
    )
}

export default Modal;

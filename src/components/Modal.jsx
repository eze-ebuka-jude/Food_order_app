import { useState, forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
import Cart from './Cart'
import Checkout from './Checkout'

const Modal = forwardRef(({ CartQuantity }, ref) => {
    const [checkState, setCheckState] = useState(false)
    const [submitState, setSubmitState] = useState(false)

    const dialog = useRef()

    useImperativeHandle(ref, () => {
        return {
            open: () => {
                setCheckState(false)
                setSubmitState(true)
                dialog.current.showModal()
            }
        }
    })

    const switchToCheckout = (e) => {
        e.preventDefault()
        setCheckState(prevState => !prevState)
    }

    const switchToSubmit = (e) => {
        e.preventDefault()
        setSubmitState(prevState => !prevState)
    }

    return createPortal(
        <dialog className="modal" ref={dialog}>
            {checkState && submitState && <Checkout submitState={submitState} /> }
            
            {!checkState && 
                <>
                    <Cart />
                    <form method="dialog" className="modal-actions">
                        {CartQuantity > 0 ? (
                            <>
                                <button className='text-button'>Close</button>
                                <button className='button' onClick={switchToCheckout}>Go to Checkout</button>
                            </>
                        ) : (
                            <button className='text-button'>Close</button>
                        )}
                    </form>
                </>
            }
        </dialog>,
        document.getElementById('modal')
    )
})

export default Modal
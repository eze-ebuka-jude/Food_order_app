import { useRef, useContext } from 'react';
import Logo from '../assets/logo.jpg';
import { CartContext } from '../store/shopping-cart-context';
import Modal from './Modal';

const Header = () => {
  const modal = useRef()
  const food = useContext(CartContext)

  const CartQuantity = food?.food.length

  const handleOpenCart = () => {
    modal.current.open()
  }

  // let modalActions = <button className='text-button'>Close</button>

  // if(CartQuantity > 0) {
  //   modalActions = (
  //     <>
  //       <button className='text-button'>Close</button>
  //       <button className='button' onClick={() => switchToCheckout()}>Go to Checkout</button>
  //     </>
  //   )
  // }

  // const switchToCheckout = () => { 
  //   setCheckState(prevState => !prevState)
  //  }

  return (
    <>
      <Modal
        ref={modal}
        CartQuantity={CartQuantity}
        // action={modalActions}
        // checkState={checkState}
      />
      <div id='main-header'>
        <div id='title'>
            <img src={Logo} alt="Food Logo" />
            <h1>REACTFOOD</h1>
        </div>
        <button onClick={handleOpenCart}>Cart ({ CartQuantity })</button>
      </div>
    </>
  )
}

export default Header
import { useContext } from "react";
import { CartContext } from "../store/shopping-cart-context";

const Cart = () => {
    const { food, updateCartItemQuantity } = useContext(CartContext)

    const totalPrice = food.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    )

    const formattedPrice = totalPrice.toFixed(2)

    return (
        <div className="cart">
            {food.length === 0 && <p>No Food found in Cart!</p>}
            {food.length > 0 && (
                <>
                    <h2>Your Cart</h2>
                    <ul>
                        {food.map(foodItem => {
                            return (
                                <li key={foodItem.id} className="cart-item">
                                    <div>
                                        <span>{foodItem.name}</span>
                                        <span> {foodItem.quantity} x ${foodItem.price}</span>
                                    </div>
                                    <div className="cart-item-actions">
                                        <button onClick={() => updateCartItemQuantity(foodItem.id, -1)}> - </button>
                                        <span>{foodItem.quantity}</span>
                                        <button onClick={() => updateCartItemQuantity(foodItem.id, 1)}> + </button>
                                    </div>
                                </li>
                                
                            )
                        })}
                    </ul>
                </>
            )}
            <span className="cart-total">${formattedPrice}</span>
        </div>
    )
}

export default Cart;
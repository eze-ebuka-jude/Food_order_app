import { useContext } from 'react'
import { CartContext } from '../store/shopping-cart-context'

const MealCard = ({ id, name, price, desc, image }) => {
  const { addToCart } = useContext(CartContext)

  return (
    <article className="meal-item">
        <div>
            <img src={'http://localhost:3000/' + image} alt={name} />
            <h3>{name}</h3>
            <span className="meal-item-price">${price}</span>
            <div className="meal-item-description">{desc}</div>
        </div>
        <div className="meal-item-actions">
            <button className="button" onClick={() => addToCart(id)}>Add to Cart</button>
        </div>
    </article>
)
}

export default MealCard
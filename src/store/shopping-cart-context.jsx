import { createContext, useReducer, useEffect } from "react";

export const CartContext = createContext({
  food: [],
  addToCart: () => {},
  updateCartItemQuantity: () => {},
});

let foodItems = [];

const shoppingCartReducer = (state, action) => {
  if (action.type === "ADD_ITEM") {
    const updatedItems = [...state.food];

    const existingCartItemIndex = updatedItems.findIndex(
      (cartItem) => cartItem.id === action.payload
    );

    const existingCartItem = updatedItems[existingCartItemIndex];

    if (existingCartItem) {
      const updatedItem = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      const foodItem = foodItems.find((item) => item.id === action.payload);
      updatedItems.push({
        id: action.payload,
        name: foodItem.name,
        price: foodItem.price,
        quantity: 1,
      });
    }

    return {
      ...state,
      food: updatedItems,
    };
  }

  if (action.type === "UPDATE_ITEM") {
    const updatedItems = [...state.food];

    const updatedItemIndex = updatedItems.findIndex(
      (item) => item.id === action.payload?.foodId
    );

    const updatedItem = {
      ...updatedItems[updatedItemIndex],
    };

    updatedItem.quantity += action.payload?.amount;

    if (updatedItem.quantity <= 0) {
      updatedItems.splice(updatedItemIndex, 1);
    } else {
      updatedItems[updatedItemIndex] = updatedItem;
    }

    return {
      ...state,
      food: updatedItems,
    };
  }

  return state;
};

const CartContextProvider = ({ children }) => {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppingCartReducer,
    { food: [] }
  );

  useEffect(() => {
    const fetchedData = async () => {
      const res = await fetch("http://localhost:3000/meals");
      const data = await res.json();
      foodItems = data;
    };

    fetchedData();
  }, []);

  const handleAddFoodToCart = (id) => {
    shoppingCartDispatch({
      type: "ADD_ITEM",
      payload: id,
    });
  };

  const handleUpdateCartItemQuantity = (foodId, amount) => {
    shoppingCartDispatch({
      type: "UPDATE_ITEM",
      payload: {
        foodId: foodId,
        amount: amount,
      },
    });
  };

  const ctxValue = {
    food: shoppingCartState.food,
    foodItems: foodItems,
    addToCart: handleAddFoodToCart,
    updateCartItemQuantity: handleUpdateCartItemQuantity,
  };

  return (
    <CartContext.Provider value={ctxValue}>{children}</CartContext.Provider>
  );
};

export default CartContextProvider;

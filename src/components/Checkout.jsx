import { useContext, useState } from 'react'
import Input from './Input'
import { CartContext } from '../store/shopping-cart-context'
import { hasMinLength, isEmail, isNotEmpty } from '../util/validation'
import useInput from '../hooks/useInput'
import SubmittedOrder from "./SubmittedOrder";

const Checkout = ({ submitState }) => {
    const [submittedState, setSubmittedState] = useState(submitState)
    // const [customerData, setCustomerData] = useState()

    const {
        value: fullNameValue,
        handleBlurChange: handleFullNameBlurChange,
        handleInputChange: handleFullNameChange,
        hasError: fullNameHasError
    } = useInput('', value => hasMinLength(value, 10))

    const {
        value: emailValue,
        handleBlurChange: handleEmailBlurChange,
        handleInputChange: handleEmailChange,
        hasError: emailHasError
    } = useInput('', value => isEmail(value) && isNotEmpty(value))

    const {
        value: streetValue,
        handleBlurChange: handleStreetBlurChange,
        handleInputChange: handleStreetChange,
        hasError: streetHasError
    } = useInput('', value => hasMinLength(value, 10))

    const {
        value: postalCodeValue,
        handleBlurChange: handlePostalCodeBlurChange,
        handleInputChange: handlePostalCodeChange,
        hasError: postalCodeHasError
    } = useInput('', value => hasMinLength(value, 3))

    const {
        value: cityValue,
        handleBlurChange: handleCityBlurChange,
        handleInputChange: handleCityChange,
        hasError: cityHasError
    } = useInput('', value => hasMinLength(value, 3))

    const { food } = useContext(CartContext)
    
    const totalPrice = food.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    )

    const formattedPrice = totalPrice.toFixed(2)

    const handleSubmit = (e) => {
        e.preventDefault()
        
        if(emailValue === '' || fullNameValue === '' || streetValue === '' || postalCodeValue === '' || cityValue === '') {
            alert("Kindly fill out all fields")
            return;
        }else if(emailHasError || fullNameHasError || streetHasError || postalCodeHasError || cityHasError) return;

        let customerData = {
            name: fullNameValue,
            email: emailValue,
            street: streetValue,
            postal_code: postalCodeValue,
            city: cityValue
        }

        const url = "http://localhost:3000/orders"
        const config = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                order: {
                    items: food,
                    customer: customerData
                }
            })
        }

        console.log(customerData)
    
        fetch(url, config)

        setSubmittedState(prevState => !prevState)
    }

    return (
        <>
            {submittedState && 
                <form method="dialog">
                    <h2>Checkout</h2>
                    <p>Total Amount ${formattedPrice}</p>
                    <Input 
                        label="Full Name"
                        id="name"
                        type="text"
                        name="full_name"
                        value={fullNameValue}
                        onBlur={handleFullNameBlurChange}
                        onChange={handleFullNameChange}
                        error={fullNameHasError && 'Please enter a valid Name...'}
                    />
                    <Input 
                        label="Email"
                        id="email"
                        type="email"
                        name="email"
                        value={emailValue}
                        onBlur={handleEmailBlurChange}
                        onChange={handleEmailChange}
                        error={emailHasError && 'Please enter a valid Email Address...'}
                    />
                    <Input 
                        label="Street"
                        id="street"
                        type="text"
                        name="street"
                        value={streetValue}
                        onBlur={handleStreetBlurChange}
                        onChange={handleStreetChange}
                        error={streetHasError && 'Please enter a valid street address...'}
                    />
                    <div className='control-row'>
                        <Input 
                            label="Postal Code"
                            id="postal-code"
                            type="number"
                            name="postal_code"
                            value={postalCodeValue}
                            onBlur={handlePostalCodeBlurChange}
                            onChange={handlePostalCodeChange}
                            error={postalCodeHasError && 'Please enter a valid Postal Code...'}
                        />
                        <Input 
                            label="City"
                            id="city"
                            type="text"
                            name="city"
                            value={cityValue}
                            onBlur={handleCityBlurChange}
                            onChange={handleCityChange}
                            error={cityHasError && 'Please enter a valid City...'}
                        />
                    </div>

                    <div className="modal-actions" style={{ marginTop: '10px' }}>
                        <button className='text-button'>Close</button>
                        <button className='button' onClick={handleSubmit}>Submit Order</button>
                    </div> 
                </form>
            }

            {!submittedState && 
                <>
                    <SubmittedOrder /> 
                    <form method="dialog" className="modal-actions">
                        <button className='button'>Okay</button>
                    </form>
                </>
            }
        </>

    )
}

export default Checkout
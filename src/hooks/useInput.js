import { useState } from "react";

const useInput = (defaultValue, validateFn) => {
    const [enteredValue, setEnteredValue] = useState(defaultValue)
    const [didEdit, setDidEdit] = useState(false)

    const valueIsValid = validateFn(enteredValue)

    const handleInputChange = (event) => {
        setEnteredValue(event.target.value)
        setDidEdit(false)
    }

    const handleBlurChange = () => {
        setDidEdit(true)
    }

    return {
        value: enteredValue,
        handleBlurChange,
        handleInputChange,
        hasError: didEdit && !valueIsValid
    }
}

export default useInput
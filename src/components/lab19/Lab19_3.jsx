import { Button } from '@mui/material'
import React, { useMemo, useState } from 'react'

function Lab19_3() {
    const [number, setNumber] = useState(3)
    const [isMode, setIsMode] = useState(false)

    const factorial = useMemo(() => {
        let fact = 1
        for (let i = 1; i <= number; i++) {
            fact *= i
        }
        console.log('Factorial calculated')
        return fact;
    }, [])

    return (
        <>
            <div style={{
                background: isMode ? "black" : "white",
                color: isMode ? "white" : "black",
                padding: "20px"
            }}>
                <h1>Factorial of {number} is : {factorial}</h1>

                <Button variant='contained' onClick={() => setNumber(number + 1)}>Increment</Button>
                <Button variant='contained' onClick={() => setIsMode(!isMode)}>Toggle Mode</Button>
            </div>
        </>
    )
}
export default Lab19_3
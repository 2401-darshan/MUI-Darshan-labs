import React, { useState } from 'react'
import CallBackDemo from './CallBackDemo'
import { Button } from '@mui/material'

function Lab19_1() {
    const [count, setCount] = useState(0)

    return (
        <>
            <CallBackDemo />
            <h1>This is callback module</h1>
            <Button variant='contained' onClick={() => setCount(count + 1)}>Click</Button>
        </>
    )
}

export default Lab19_1

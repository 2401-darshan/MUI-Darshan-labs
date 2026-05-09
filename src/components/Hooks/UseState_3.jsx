import { TextField } from '@mui/material'
import React, { useState } from 'react'

function UseState_3() {
    const [text, setText] = useState('')
    return (
        <div>
            <h1>{text}</h1>
            <TextField onChange={(e) => {setText(e.target.value)}} id="filled-basic" label="Enter input" variant="outlined" />
        </div>
    )
}

export default UseState_3

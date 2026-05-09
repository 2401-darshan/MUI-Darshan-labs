import { Typography } from '@mui/material'
import React from 'react'

function HeadingPara() {
    return (
        <>
            <Typography variant="h1" color='primary' sx={{fontWeight: 'bold'}}>
                H1. Heading   
            </Typography>
            <Typography variant="body1"sx={{fontWeight: 'italic'}}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut doloremque numquam fugiat voluptatem ut iusto unde natus consectetur nesciunt non quos iure, soluta dolores quis. Voluptatum eius reprehenderit magni libero.
            </Typography>
        </>
    )
}

export default HeadingPara

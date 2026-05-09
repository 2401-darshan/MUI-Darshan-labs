import { Box, CardMedia, Typography } from '@mui/material'
import React from 'react'

function Banner() {
    return (
        <>
            <Box>
                <CardMedia
                    component="img"
                    sx={{ objectFit: 'fill' }}
                    image="https://images.ctfassets.net/4cd45et68cgf/22eaxyrfqLTOmD0ZgFJDX0/6d7b8a0f4c3130fd87c9921cbd11d180/image5.jpg?w=1200"
                    height={700}
                    width={100}
                />
                <Typography variant="h1" color='primary' sx={{ fontWeight: 'bold' }}>
                    H1. Heading
                </Typography>
            </Box>
        </>
    )
}

export default Banner

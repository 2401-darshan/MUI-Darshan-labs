import { Box, Button } from '@mui/material'
import React from 'react'

function ButtonHover() {
  return (
    <>
      <Box p={4} textAlign="center">
        <Button variant="contained"
            sx={{
                px: 4,
                py: 2,
                fontWeight: 600,
                textTransform: 'none',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                boxShadow: 2,
                '&:hover': {
                    transform: 'translateY(-4px) scale(1.05)',
                    boxShadow: 10,
                }
            }}
        >
            Hover Button
        </Button>
      </Box>
    </>
  )
}

export default ButtonHover

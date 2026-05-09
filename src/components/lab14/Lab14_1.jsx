import { useFormik } from 'formik'
import React from 'react'
import * as yup from "yup";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from '@mui/material';

function Lab14_1() {
    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
            confirmPassword: ''
        },
        validationSchema: yup.object({
            email: yup.string().email('Invalid email').required('Required'),
            password: yup.string().min(8, 'Password must be at least 8 characters').required('Required'),
            confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required('Required')
        }),
        onSubmit: (values) => {
            alert(JSON.stringify(values, null, 2));
        }
    });

    return (
        <>
            <Box component="form" sx={{ '& > :not(style)': { m: 1, width: '25ch' } }} autoComplete="off" onSubmit={formik.handleSubmit}>
                <TextField
                    onChange={formik.handleChange}
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={formik.touched.email && (formik.errors.email)}
                    id="email" label="Email" variant="outlined"
                    value={formik.values.email}
                />

                <TextField
                    onChange={formik.handleChange}
                    error={formik.touched.password && Boolean(formik.errors.password)}
                    helperText={formik.touched.email && (formik.errors.email)}
                    id="password" label="Password" variant="outlined" required
                />

                <TextField
                    onChange={formik.handleChange}
                    error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                    helperText={formik.touched.confirmPassword && (formik.errors.confirmPassword)}
                    id="confirmPassword" label="Confirm Password" variant="outlined" required
                />

                <Button variant="contained" color="primary" onSubmit={formik.handleSubmit}>Submit</Button>
            </Box>
        </>
    )
}

export default Lab14_1

import React, { useState } from "react";
import { TextField, Button, Typography } from "@mui/material";

function ShowSuccessMsg() {
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("Form submitted successfully!");
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <TextField label="Name" variant="outlined" />
                <br />
                <br />

                <Typography>
                    {message}
                </Typography>
                <Button type="submit" variant="contained">
                    Submit
                </Button>
            </form>
        </div>
    );
}

export default ShowSuccessMsg;
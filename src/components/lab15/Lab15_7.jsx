import { useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { LinearProgress, Stack, Button } from "@mui/material";

export default function Lab15_7() {
    const [loading, setLoading] = useState(false);

    return (
        <>
            <Button
                variant="contained"
                onClick={() => setLoading(!loading)}
                sx={{ mb: 2 }}
            >
                {loading ? "Hide Loader" : "Show Loader"}
            </Button>

            {loading && (
                <>
                    <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                        <CircularProgress />
                    </Box>

                    <Stack sx={{ width: "100%" }} spacing={2}>
                        <LinearProgress color="secondary" />
                        <LinearProgress color="success" />
                        <LinearProgress color="inherit" />
                    </Stack>
                </>
            )}
        </>
    );
}
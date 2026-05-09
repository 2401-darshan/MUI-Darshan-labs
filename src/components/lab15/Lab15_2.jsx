import * as React from "react";
import { Snackbar, Alert, Button, Stack } from "@mui/material";

export default function Lab15_2() {
  const [open, setOpen] = React.useState(false);
  const [severity, setSeverity] = React.useState("success");

  const handleClick = (type) => {
    setSeverity(type);
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  return (
    <>
      <Stack direction="row" spacing={2}>
        <Button variant="contained" color="success" onClick={() => handleClick("success")}>
          Success
        </Button>
        <Button variant="contained" color="info" onClick={() => handleClick("info")}>
          Info
        </Button>
        <Button variant="contained" color="warning" onClick={() => handleClick("warning")}>
          Warning
        </Button>
        <Button variant="contained" color="error" onClick={() => handleClick("error")}>
          Error
        </Button>
      </Stack>

      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity={severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          This is a {severity} message!
        </Alert>
      </Snackbar>
    </>
  );
}

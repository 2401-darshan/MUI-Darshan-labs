import { Button } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Toggle } from "./ThemeSlice";

function ReduxSwitchTheme() {

  const dispatch = useDispatch();
  const theme = useSelector((state) => state.MySlice.value);

  

  return (
    <>
      <div
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: theme ? "lightblue" : "yellow",
          color: theme ? "black" : "black",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        Box
      </div>

      <Button
        variant="contained"
        style={{ marginTop: 10 }}
        onClick={() => dispatch(Toggle())}
      >
        Click me
      </Button>
    </>
  );
}

export default ReduxSwitchTheme;
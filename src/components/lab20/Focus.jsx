import React, { useRef, forwardRef, useImperativeHandle } from "react";
import { Button, TextField } from "@mui/material";

const MyInput = forwardRef((props, ref) => {
    const childRef = useRef();

    useImperativeHandle(ref, () => ({
        focus: () => {
            childRef.current.focus();
        },
    }));

    return (
        <TextField inputRef={childRef} />
    );
});

function Focus() {
    const parentRef = useRef();
    return (
        <>
            <MyInput ref={parentRef} />
            <br /><br /><br />
            <Button variant="contained" onClick={() => parentRef.current.focus()} >
                Focus
            </Button>
        </>
    );
}

export default Focus;
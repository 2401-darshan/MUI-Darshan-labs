import React, { useRef } from 'react'
function MyInput({ ref }) {
    const childRef = useRef();

    UseImperativeHandle_demo(ref, () => {
        return {
            focus: () => {
                childRef.current.focus();
            }
        }
    });
    return (
        <>
            <input type="text" ref={childRef} />
        </>
    )
}

function UseImperativeHandle_demo() {
    const parentRef = useRef();
    return (
        <>
            <MyInput ref={parentRef} />
            <button onClick={() => parentRef.current.focus()}>Focus</button>
        </>
    )
}

export default UseImperativeHandle_demo

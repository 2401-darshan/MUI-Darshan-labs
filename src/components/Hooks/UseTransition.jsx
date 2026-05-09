import React from 'react'
import { useState, useTransition } from 'react'

function UseTransition() {
    const [name, setName] = useState('');
    const [data, setData] = useState([]);
    const [isPending, startTransition] = useTransition();

    function inputChanged(e) {
        setName(e.target.value)
        startTransition(() => {
            let tempData = [];
            for (let i = 0; i < 10; i++) {
                tempData.push(e.target.value);
            }
            setData(tempData);
        })
    }


    return (
        <>
            <input type="text" value={name} onChange={inputChanged} />
            {!isPending && data.map((d, i) => <p key={i}>{d}</p>)}
            {isPending && "Please Wait..."}
        </>
    )
}

export default UseTransition

import React, { useDeferredValue, useEffect } from 'react'

function UseDefaultValue() {
    const [name, setName] = React.useState('');
    const [data, setData] = React.useState([]);

    function inputChanged(e) {
        setName(e.target.value)
    }
    const deferredName = useDeferredValue(name);
    useEffect(() => {
        let tempData = [];
        for (let i = 0; i < 100; i++) {
            tempData.push(name + " " + i);
        }
        setData(tempData);
    }, [deferredName]);

    return (
        <>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            {data.map((d, i) => <p key={i}>{d}</p>)}
        </>
    )
}

export default UseDefaultValue

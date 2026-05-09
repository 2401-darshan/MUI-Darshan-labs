import React from 'react'

function Lab19_2() {
    const [items, setItems] = useState([])

    const addItem = useCallback((newItem) => {
        setItems(prevItems => [...prevItems, newItem])
    }, [])

    return (
        <>

        </>
    )
}

export default Lab19_2

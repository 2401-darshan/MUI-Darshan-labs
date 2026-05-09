import { useState } from "react"
import React from 'react'

function HandleToggle() {
  const [isVisible, setIsVisible] = useState(false)

  const handleToggle = () => {
    setIsVisible(!isVisible)
  }

  return (
    <div>
      <button onClick={handleToggle}>
        {isVisible ? 'Hide' : 'Show'}
      </button>
      {isVisible && <p>This is a toggled paragraph.</p>}
    </div>
  )
}

export default HandleToggle

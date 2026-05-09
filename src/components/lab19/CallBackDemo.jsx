import React, { memo } from 'react'

function CallBackDemo() {
    console.log('CallBackDemo component rendered')
  return (
    <>
      <h1>This is CallBackDemo Component demo</h1>
    </>
  )
}

export default memo(CallBackDemo)
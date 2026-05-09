import React, { useState } from "react";

function Lab17_1() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button 
        onClick={() => setCount(count - 1)} 
        style={{ marginLeft: "10px" }}
      >
        –
      </button>
    </div>
  );
};

export default Lab17_1;

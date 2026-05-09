import React, { useState } from "react";

function Lab17_2() {
  const [show, setShow] = useState(true);

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={() => setShow(!show)}>
          {show ? "Hide" : "Show"} Paragraph
        </button>

        {show && (
          <p style={{ marginTop: "40px", fontSize: "18px" }}>
            Meowwww, Ghop Ghop Ghopppp......!!!!
          </p>
        )}
      </div>
    </>
  );
};

export default Lab17_2;

import React, { useRef } from "react";

const Ref = () => {
  const inputRef = useRef(null);
  const newRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  const showValue = () => {
    alert("Input value: " + inputRef.current.value);
  };

  return (
    <>
      <div>
        <div style={{ padding: "20px" }}>
          <input ref={inputRef} placeholder="Type here..." />
          <button onClick={focusInput}>Focus Input</button>
        </div>
      </div>

      <div style={{ padding: "20px" }}>
        <input ref={inputRef} placeholder="Type something..." />
        <button onClick={showValue}>Show Input Value</button>
      </div>
    </>
  );
};

export default Ref;

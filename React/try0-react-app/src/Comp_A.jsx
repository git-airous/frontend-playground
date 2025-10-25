import React, { useState, useEffect, useRef } from 'react';

function Comp_A() {
  const [count, setCount] = useState(1);
  const inputRef = useRef(null);

  useEffect(() => {
    console.log("component rendered");
  });

  function handleClick() {
    inputRef.current.focus();
    inputRef.current.style.backgroundColor = "yellow";
    setCount((c) => c + 1);
  }

  return (
    <div>
      <button onClick={handleClick}>Click</button>
      <input ref={inputRef} value={count} readOnly />
    </div>
  );
}

export default Comp_A;

import React, {useState, useEffect} from 'react'

function TestingComp() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `count ${count}`;

    return() => {   // clean up function
      // clean up code
    }
  }, [count]);
  function addCount() {
    setCount(c => c + 1);
  }

  return (<>
    <p>Count: {count}</p>
    <button onClick={addCount}>Add</button>
  </>);
}

export default TestingComp
import React, {useState} from 'react';
import './Counter.css'

function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };
    const decrement = () => {
        setCount(count - 1);
    };
    const reset = () => {
        setCount(0);
    };

    return(
        <>
            <div className="container">
                <div className="counter-container">
                    <p className="counter-display">{count}</p>
                    <button className="counter-button bt1" onClick={increment}>Inc</button>
                    <button className="counter-button bt2" onClick={decrement}>Dec</button>
                    <button className="counter-button bt3" onClick={reset}>Reset</button>
                </div>
            </div>
        </>
    );
}

export default Counter
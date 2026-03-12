import React from 'react';
import useCounter from './Hooks/useCounter';

const Counter2 = () => {
    // const [counter,setCounter] =useCounter(5)
    const [counter,setCounter] =useCounter()
    return (
        <div>
      <h2>{counter}</h2>
      <button onClick={() => setCounter(counter + 1)}>increment</button>
      <button onClick={() => setCounter(counter - 1)}>decrement</button>
    </div>
    );
};

export default Counter2;
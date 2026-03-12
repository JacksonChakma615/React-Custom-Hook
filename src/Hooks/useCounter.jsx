 import React, { useState } from 'react';
 
 const useCounter = () => {
//  const useCounter = (initialvalue = 0) => {
    //  const [counter, setCounter] = useState(initialvalue);
     const [counter, setCounter] = useState(22);
    return [counter,setCounter]
 };
 
 export default useCounter;
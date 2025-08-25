import React, { useState, useEffect } from 'react'

function Timer() {
    const [count, setCount] = useState(0);

    useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  });
  return (
    <div>I've rendered {count} times!</div>
  )
}

export default Timer
import React, { useState, useEffect } from 'react';

export default function About() {
  
  const [count, setCount] = useState(3);

  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]); 

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}

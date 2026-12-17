import { useState, useEffect } from "react";

function UseEffectExample() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;

    console.log("Count changed:", count);

    return () => {
      console.log("Cleanup executed");
    };
  }, [count]);

  return (
    <div className="container">
      <h2>useEffect Hook</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default UseEffectExample;
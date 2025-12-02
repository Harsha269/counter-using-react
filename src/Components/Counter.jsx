import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container text-center mt-5">
      <div className="card p-4 shadow-sm">
        <h1 className="mb-4">Counter: {count}</h1>

        <div className="d-flex justify-content-center gap-3">
          <button 
            className="btn btn-success"
            onClick={() => setCount(count + 1)}
          >
            INCREMENT
          </button>

          <button 
            className="btn btn-secondary"
            onClick={() => setCount(0)}
          >
            RESET
          </button>

          <button 
            className="btn btn-danger"
            onClick={() => setCount(count - 1)}
          >
            DECREMENT
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;

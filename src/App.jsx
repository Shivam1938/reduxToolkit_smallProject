import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount } from "./store/slices/counterSlice";
import { useState } from "react";
import Counter2 from "./Counter2";
import "./App.css"; 

function App() {
  const counter = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const [inputValue, setInputValue] = useState(0);

  return (
    <div className="app-container">
      <h1>Counter</h1>
      <div className="counter-value">{counter}</div>
      
      <div className="btn-group">
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
      </div>

      <div className="custom-input-section">
        <label htmlFor="IncrementByAmount">Increment By Amount</label>
        <div className="input-group">
          <input
            id="IncrementByAmount"
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(Number(e.target.value))}
          />
          <button onClick={() => dispatch(incrementByAmount(inputValue))}>
            Add Value
          </button>
        </div>
      </div>

      <div className="counter2-wrapper">
        <Counter2 />
      </div>
    </div>
  );
}

export default App;
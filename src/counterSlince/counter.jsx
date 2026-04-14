import { useDispatch, useSelector } from "react-redux";
import { 
  decrement, 
  increment, 
  getDoubleCounter, 
  getCounter, 
  getSafeCounter 
} from "./counterSlice.js";

export default function Counter() {
  const dispatch = useDispatch();

  // Mengambil data dari store
  const counter = useSelector(getSafeCounter);
  const doubleCounter = useSelector(getDoubleCounter);
  const tripleCounter = useSelector(state => getCounter(state, 3));

  return (
    <div style={{ border: '1px solid gray', padding: '20px', margin: '20px', borderRadius: '10px' }}>
      <h1>Aplikasi Gue</h1>
      <h2>Counter : {counter}</h2>
      <h2>Double Counter : {doubleCounter}</h2>
      <h2>Triple Counter : {tripleCounter}</h2>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(increment(2))}>Increment +2</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(decrement(2))}>Decrement -2</button>
      </div>
    </div>
  );
}
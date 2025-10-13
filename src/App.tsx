import { useState } from 'react';

// @ts-ignore
import './index.css';
import MyStocks from './components/MyStocks';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="bg-grey-1 min-h-screen">
        <MyStocks />
      </div>
    </>
  );
}

export default App;

import {useState} from 'react';

function App() {
  const [counter, setCounter] = useState<number>(0);

  const incriment = () => setCounter(counter + 1);

  return (
    <>
      <div>
        <h1>Я ваш рот маркетил</h1>
        <button onClick={incriment}>increment</button>
        <h1>{counter}</h1>
      </div>
    </>
  );
}

export default App;

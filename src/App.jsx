import { useRef, useState, useTransition } from "react";
import Ref from "./components/Ref";
import Forward from "./components/Forward";
import Card from "./components/Card";
import withBorder from "./components/WithBorder";
import Parent from "./components/Pure";

function App() {
  const [count, setCount] = useState(0);
  const [isPending, startTransition] = useTransition();

  // HOC se wrap karke ek naya component bana liya:
const FancyCard = withBorder(Card);

  const handleClick = () => {
    // Normal update (high priority)
    setCount(count + 1);

    // Low-priority update (transition)
    startTransition(() => {
      // Simulate heavy task
      for (let i = 0; i < 100000000; i++) {}
      console.log("Heavy task done!");
    });
  };


  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus(); // directly child input pe focus
  };


  return (
<>
    <div style={{ padding: "20px" }}>
      <h1>Counter: {count}</h1>
      <button onClick={handleClick}>Increment</button>
      {isPending && <p>Processing heavy task...</p>}
    </div>

  <Ref/>
     <div style={{ padding: "20px" }}>
      <h1>ForwardRef Example</h1>
      <Forward ref={inputRef} />
      <button onClick={focusInput} style={{ marginLeft: "10px" }}>
        Focus Fancy Input
      </button>
    </div>

    <div style={{ padding: "20px" }}>
      <h1> HOC Example with Visible Changes</h1>

      {/* Normal Card */}
      <Card title="Normal Card" description="This card is plain." />

      {/* HOC Wrapped Card */}
      <FancyCard title="Fancy Card" description="This card is wrapped by HOC with border!" />
    </div>
    <Parent/>
</>
  );
}

export default App;

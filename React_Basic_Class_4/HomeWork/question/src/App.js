import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [value, setValue] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setValue(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    // cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="App">
      <div className="wrapper">
        <span>Window Size is:</span>

        <input
          type="text"
          value={value}
          readOnly
        />
      </div>
    </div>
  );
}

export default App;


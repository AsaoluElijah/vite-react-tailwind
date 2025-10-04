import { useState } from "react";
import reactLogo from "./assets/react.svg";

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="flex items-center justify-center h-screen w-screen">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <img src={reactLogo} alt="logo" className="w-10 h-10" />
            <img src="/vite.svg" alt="logo" className="w-10 h-10" />
            <img src="/tailwindcss.svg" alt="logo" className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold">Vite + React + Tailwind</h1>
          <p>Count: {count}</p>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md"
            onClick={() => setCount(count + 1)}
          >
            Click me
          </button>
        </div>
      </div>
    </>
  );
}

export default App;

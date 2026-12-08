
import { useState } from "react";

function App() {

  const [count, setCount] = useState(0);
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center mb-8">
        My Widgets Dashboard
      </h1>

      <div className="flex justify-center gap-6 flex-wrap">

        {/* Counter Widget */}

        <div className="bg-white p-6 rounded-xl shadow-md w-64 text-center">

          <h2 className="text-xl font-bold mb-4">
            Counter
          </h2>

          <h1 className="text-4xl font-bold mb-5">
            {count}
          </h1>

          <div className="flex justify-center gap-4">

            <button
              onClick={() => setCount(count - 1)}
              className="bg-red-500 text-white px-5 py-2 rounded-lg"
            >
              -
            </button>

            <button
              onClick={() => setCount(count + 1)}
              className="bg-blue-500 text-white px-5 py-2 rounded-lg"
            >
              +
            </button>

          </div>

        </div>

        {/* Toggle Widget */}

        <div className="bg-white p-6 rounded-xl shadow-md w-64 text-center">

          <h2 className="text-xl font-bold mb-4">
            Toggle
          </h2>

          <button
            onClick={() => setShow(!show)}
            className="bg-green-500 text-white px-5 py-2 rounded-lg"
          >
            {show ? "Hide" : "Show"}
          </button>

          {show && (
            <p className="mt-4 text-gray-700">
              Hello Mohid!
            </p>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;

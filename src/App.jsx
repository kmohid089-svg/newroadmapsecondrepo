import { useState } from "react";

function App() {

  const [count, setCount] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  // Increase Counter
  function handleIncrease() {
    setCount(count + 1);
    if (count >= 10) {
    alert ("count is greater than 10")  
    setCount(10)   
   
    }
  }

  
  // Decrease Counter
function handleDecrease() {
  if (count > 0) {
    setCount(count - 0);
  } else{
    alert ("count is less than 0")
  }
}

  // Reset Counter
  function handleReset() {
    setCount(0);
  }

  // Show / Hide Details
  function handleToggle() {
    setShowDetails(!showDetails);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
        Counter & Toggle Widgets Dashboard
      </h1>

      <p className="text-center text-gray-500 mb-10">
        Practice with useState, event handling and conditional rendering
      </p>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Counter Widget */}

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">

          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Counter
          </h2>

          <p className="text-5xl font-bold text-blue-600 mb-6">
            {count}
          </p>

          <div className="flex justify-center gap-3">

            <button
              onClick={handleDecrease}
              className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
            >
              -
            </button>

            <button
              onClick={handleIncrease}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              +
            </button>

          </div>

          <button
            onClick={handleReset}
            className="mt-5 text-sm text-gray-500 hover:text-gray-800"
          >
            Reset
          </button>

        </div>

        {/* Toggle Widget */}

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">

          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Show / Hide
          </h2>

          <button
            onClick={handleToggle}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            {showDetails ? "Hide Details" : "Show Details"}
          </button>

          {showDetails && (
            <div className="mt-6 bg-green-50 p-4 rounded-lg">

              <h3 className="text-lg font-bold text-green-700">
                Hello Mohid!
              </h3>

              <p className="text-gray-600 mt-2">
                The state changed, so React re-rendered this box.
              </p>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

export default App;

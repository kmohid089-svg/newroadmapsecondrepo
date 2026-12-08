import { useState } from 'react'

function App() {

  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg text-center">

        <h1 className="text-3xl font-bold mb-5">
          Counter App
        </h1>

        <h2 className="text-3xl font-bold mb-5">
          {count}
        </h2>

        <div className="flex gap-4">

          <button
            onClick={() => setCount(count + 1)}
            className="bg-blue-100 text-white px-10 py-10 rounded-lg"
          >
            +
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="bg-red-100 text-white px-10 py-10 rounded-lg"
          >
            -
          </button>

        </div>

      </div>

    </div>
  )
}

export default App

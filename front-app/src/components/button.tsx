import { useState } from "react";

function Button ()  {
    const [count, setCount] = useState(10)

return (
    <>

    <button
        onClick={() => setCount((numero) => numero + 1)}
        className="rounded-lg bg-green-500 px-6 py-3 font-semibold hover:bg-green-400 active:scale-95 transition"
      >
        Cliques: {count}
      </button>

    </>
)
}

export default Button

import { useState } from "react";


function Test() {
    const [count, setCount] = useState(0)
    return (
        <div className="bg-white">
            <h1>The count is {count}</h1>
            <button className="bg-blue-500" onClick={() => setCount(count + 1)}>+</button>
        </div>
    )
}

export default Test;
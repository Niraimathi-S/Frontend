import { useState } from 'react'

export function MyButton() {
    const [count, setCount] = useState(0)
    const chnagecount = () => {
        setCount((prev) => prev + count);
        console.log("count" + count);
    }
    return (
        <div className="container">
            <h2>Counter Example</h2>
            <button onClick={chnagecount}>
                count is {count}
            </button>
        </div>
    )
}
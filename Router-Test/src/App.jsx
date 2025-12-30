import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Child from './Child'

function App() {
  const [count, setCount] = useState(0)
  const [countChild, setCountChild] = useState(0)

  const handleClick = () => {
    setCount((count) => count + 1)
    setCountChild((countChild) => countChild + 1)
  }

  const increment = () => {
    setCount((count) => count + 1)
    setCountChild((countChild) => countChild + 1)
  }

  const decrement = () => {
    setCount((count) => count - 1)
    setCountChild((countChild) => countChild - 1)
  }
  return (
    <>
      <div className="card">
        Parent count : {count}
        <button onClick={decrement}> - </button>
        <button onClick={increment}> + </button>
      <Child setCount={setCountChild} count={countChild} />
      </div>
    </>
  )
}

export default App

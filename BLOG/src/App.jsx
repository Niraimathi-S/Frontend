import { useState } from 'react'
import './App.css'
import { Login } from './components/Login'
import { Outlet } from 'react-router-dom'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <header className='bg-cyan-500 p-'>
          <h1 className='text-2xl font-bold p-10'>Blog.com</h1>
        </header>
        <Outlet/>
      </div>
    </>
  )
}

export default App

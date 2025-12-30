import { useState } from 'react'
import './App.css'
import { MyButton } from './components/Button'
import { SyncedInputs } from './components/SyncedInputs'
import { UseRefExample } from './components/UseRefExample'
import { Link, Outlet } from 'react-router-dom'

function App() {


  return (
    <>
      <div id="sidebar">
        <h1>React Concept example</h1>
        <div>
          <form id="search-form" role="search">
            <input
              id="q"
              aria-label="Search examples"
              placeholder="Search"
              type="search"
              name="q"
            />
            <div
              id="search-spinner"
              aria-hidden
              hidden={true}
            />
            <div
              className="sr-only"
              aria-live="polite"
            ></div>
          </form>
          <form method="post">
            <button type="submit">New</button>
          </form>
        </div>
        <nav>
          <ul>
            <li>
              <Link to="/counter">Button Click counter</Link>
            </li>
            <li>
              <Link to="/synced-inputs">Synced Inputs</Link>
            </li>
            <li>
              <Link to="/useref">UseRef Example</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div id="detail"> <Outlet /></div>

    </>
  )
}

export default App

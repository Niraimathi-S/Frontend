import { useState } from 'react';
import { Suspense } from 'react';
import { createTodos } from './util/utils.jsx';
// import TodoList from './components/TodoList.jsx';
import './App.css'
import React from 'react';
const TodoList = React.lazy(() => import('./components/TodoList.jsx'));


const todos = createTodos();

export default function App() {
  const [tab, setTab] = useState('all');
  const [isDark, setIsDark] = useState(false);
  return (
    <>
      <button onClick={() => setTab('all')}>
        All
      </button>
      <button onClick={() => setTab('active')}>
        Active
      </button>
      <button onClick={() => setTab('completed')}>
        Completed
      </button>
      <br />
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={e => setIsDark(e.target.checked)}
        />
        Dark mode
      </label>
      <hr />
      <Suspense fallback={<Loading />}>
        <TodoList
          todos={todos}
          tab={tab}
          theme={isDark ? 'dark' : 'light'}
        />
      </Suspense>
    </>
  );
}

function Loading() {
  return (<>
    <p><b>Note: <code>List</code> is artificially slowed down!</b></p>
    <p>Loading todos...</p>
  </>);
}

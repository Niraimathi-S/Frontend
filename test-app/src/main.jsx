import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Root from "./routes/root";
// import { Children } from 'react';
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router-dom';
import { SyncedInputs } from './components/SyncedInputs.jsx';
import { UseRefExample } from './components/UseRefExample.jsx';
import { MyButton } from './components/Button.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "counter",
        element: <MyButton />
      },
      {
        path: "synced-inputs",
        element: <SyncedInputs />
      },
      {
        path: "useref",
        element: <UseRefExample />
      },
    ]
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <RouterProvider router={router} />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import Home from './pages/Home.tsx'
import Welcome from './pages/Welcome.tsx'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/welcome', element: <Welcome /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

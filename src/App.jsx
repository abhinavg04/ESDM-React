import { useState } from 'react'
import './App.css'
import Login from './pages/Login'
import { createBrowserRouter, RouterProvider } from 'react-router'

function App() {
  const router = createBrowserRouter([
    { path: '/', element: <Login /> },
  
  ])

  return (
    <RouterProvider router={router}/>
  )
}

export default App

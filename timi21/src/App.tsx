import { useState } from 'react'

import './App.css'
import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import UsestatePage from './pages/useState'
import UseMemoPage from './pages/useMemo'
import UseCallbackPage from './pages/useCallback'
import UseRefPage from './pages/useRef'
import Timaverkefni21 from './pages/Timaverkefni21'

function Layout({children}: {children: React.ReactNode}) {
  return(
    <div style={{
      padding: "1.5rem",
      maxWidth: 800,
      margin: "0 auto"
    }}>
      <h1>React Hooks - Tími 21</h1>
      <nav>
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap"

        }} 
      <Link to="/">Home</Link>
      <Link to="/useState">UseState</Link>
      <Link to="/useRef">UseRef</Link>
      <Link to="/useCallback">UseCallback</Link>
      <Link to="/useMemo">UseMemo</Link>
      <Link to="timaverkefni">tímaverkefni</Link>

      </nav>
      {children}
    </div>
  )
}

function HomePage(){
  return(
    <div>
      Þetta er homepage
      <div>
        <h1>UseStatePage</h1>
        <UsestatePage/>
      </div>

      <div>
        <h1>UseRefPage</h1>
        <UseRefPage/>
      </div>

      <div>
        <h1>UseMemoPage</h1>
        <UseMemoPage/>
      </div>

      <div>
        <h1>UseCallbackPage</h1>
        <UseCallbackPage/>
      </div>

      <div>
        <h1>Tímaverkefni</h1>
        <Timaverkefni21/>
      </div>

      

      
    </div>
  )
}

function App() {
  

  return (
    <>
    <HomePage/>

    
      
    </>
  )
}

export default App

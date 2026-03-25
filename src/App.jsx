import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Dashboard from './components/DashBoard'
import LightSwitch from './components/LightSwitch'   
import Counter from './components/Counter' 
import SearchBar from './components/SearchBar'
import SecretMessage from './components/SecretMessage' 
import TodoList from './components/TodoList' 
import AutoFocusForm from './components/AutoFocusForm' 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
      
      
      </section>

      <Dashboard />
      <h2 style={{ textAlign: 'center', color: '#646cff', marginTop: '40px' }}>
        💡 Light Switch — useState Demo
      </h2>
      <LightSwitch />

      <h2 style={{ textAlign: 'center', color: '#646cff', marginTop: '40px' }}>
        🔢 Counter App — useState Challenge
      </h2>
      <Counter />

      <h2 style={{ textAlign: 'center', color: '#646cff', marginTop: '40px' }}>
        🔍 Search Bar — onChange Exercise
      </h2>
      <SearchBar />

      <h2 style={{ textAlign: 'center', color: '#646cff', marginTop: '40px' }}>
        🔐 Secret Message — Conditional Rendering
      </h2>
      <SecretMessage />

      <h2 style={{ textAlign: 'center', color: '#646cff', marginTop: '40px' }}>
        📝 Todo List — Lists & Keys
      </h2>
      <TodoList />

      <h2 style={{ textAlign: 'center', color: '#646cff', marginTop: '40px' }}>
        📋 Auto Focus Form — useRef
      </h2>
      <AutoFocusForm />

    </>
  )
}

export default App

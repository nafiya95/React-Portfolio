import React from 'react'
import NavbarCom from './components/NavbarCom'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import './bootstrap.min (4).css'
import './App.css'
// import "bootstrap/dist/css/bootstrap.min.css"


function App() {
  return (
    <>
        <NavbarCom/>
        <Home/>
        
        <Skills/>
        <Projects/>
        <Contact/>
    </>
  )
}

export default App
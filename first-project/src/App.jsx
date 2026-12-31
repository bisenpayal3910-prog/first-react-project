import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function Header() {
  return <h1>Welcome to React JS</h1>;
}

function App() {
  return (
    <div>
      <Header />
      <p>My First React Application</p>
    </div>
  );
}

export default App;



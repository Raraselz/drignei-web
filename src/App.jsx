import { useState } from 'react'
import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/navbar.jsx'
import CosminBounce from './pages/cosminbounce.jsx'
import Home from './pages/home.jsx'

function loadDegrees() {
  const saved = localStorage.getItem('degrees');
  const value = Number(saved);
  // 0 is a valid angle, so only fall back when nothing usable is saved
  return saved === null || Number.isNaN(value) ? 160 : value;
}

function App() {
  const [color1, setColor1] = useState(() => localStorage.getItem('color1') || '#dc2626');
  const [color2, setColor2] = useState(() => localStorage.getItem('color2') || '#000000');
  const [color3, setColor3] = useState(() => localStorage.getItem('color3') || '#000000');
  const [degrees, setDegrees] = useState(loadDegrees);

  return (
    <>
      <div
        className="w-full h-full"
        style={{ background: `linear-gradient(${degrees}deg, ${color1} 0%, ${color2} 50%, ${color3} 100%)` }}
      >
        <NavBar></NavBar>
        <main>
          <Routes>
            <Route path='/' element={
              <Home
                color1={color1} setColor1={setColor1}
                color2={color2} setColor2={setColor2}
                color3={color3} setColor3={setColor3}
                degrees={degrees} setDegrees={setDegrees}
              />
            } />
            <Route path='/bouncegame' element={<CosminBounce />} />
            <Route path='*' element={<Navigate to='/' replace />} />
          </Routes>
        </main>
      </div>
    </>
  )
}

export default App

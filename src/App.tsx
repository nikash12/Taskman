import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/layout/Navbar.js'
import Login from './pages/login.js'
import Register from './pages/register.js'
function App() {

  return (
    <>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col ">
          <Navbar />
          <main className="flex-1 flex flex-col ">
            <Routes>
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App

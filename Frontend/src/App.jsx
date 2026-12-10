import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './pages/Registration/Registration'
import Login from './pages/Login/Login'
import Home from "./pages/Home/Home"
import NotFound from "./pages/NotFound/NotFound"
import ProtectedRoute from './components/ProtectedRoute'
import GuestRoute from './components/GuestRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <ProtectedRoute><Home /></ProtectedRoute>
          }/>
        <Route path="/signup" element={
          <GuestRoute><Signup /></GuestRoute>} 
          />
        <Route path="/login" element={
          <GuestRoute><Login /></GuestRoute>} 
          />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutCursillo from './pages/AboutCursillo'
import Weekends from './pages/Weekends'
import Contact from './pages/Contact'

function ComingSoon({ title }) {
  return (
    <div className="fade-in max-w-[1100px] mx-auto px-6 py-24">
      <p className="font-['Lora'] text-[32px] font-bold text-[#1a1a1a] mb-3">{title}</p>
      <p className="text-[18px] text-gray-500">This page is coming soon.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-white">
        <NavBar />
        <main className="flex-1" id="main-content">
          <Routes>
            <Route path="/"               element={<Home />}          />
            <Route path="/about-cursillo" element={<AboutCursillo />} />
            <Route path="/weekends"       element={<Weekends />}      />
            <Route path="/contact"        element={<Contact />}       />
            <Route path="/community"      element={<ComingSoon title="Community" />}    />
            <Route path="/resources"      element={<ComingSoon title="Resources" />}    />
            <Route path="/about"          element={<ComingSoon title="About Us" />}     />
            <Route path="*"              element={<ComingSoon title="Page Not Found" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

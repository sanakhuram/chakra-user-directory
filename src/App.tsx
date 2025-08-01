import { Routes, Route } from "react-router-dom"
import Navbar from "./components/NavBar"
import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"
import ContactPage from "./pages/ContactPage"
import UsersPage from "./pages/UsersPage"

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </>
  )
}

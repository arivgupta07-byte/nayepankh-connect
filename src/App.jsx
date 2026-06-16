import { useState } from 'react'



import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import VolunteerForm from "./components/VolunteerForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <VolunteerForm />
      <Contact />
      <Footer />
    </>
  )
}

export default App

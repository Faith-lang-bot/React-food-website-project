import React from 'react'
import Navbar from "./Components/Navbar/Navbar"
import Hero from "./Components/Home/Hero"
import Menu from "./Components/Menu/Menu"
import About from "./Components/About/About"
import Visit from "./Components/Contact/Visit"
import Footer from "./Components/Footer/Footer"

function App() {
  return (
    <>
      <Navbar/>

      <Hero/>
      <Menu/>
      <About/>
      <Visit/>

      <Footer/>
    </>
  );
}

export default App;
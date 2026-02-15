import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Programs from './Components/Programs'
import Title from './Components/Title'
import About from './Components/About'
import Campus from './Components/Campus'
import Testimonials from './Components/Testimonials'
function App() {

  return (
    <>
    <Navbar></Navbar>
    <Hero></Hero>
    <div className='container'>
      <Title subTitle='Our Program' title='What We Offer'></Title>
      <Programs></Programs>
      <About></About>
      <Title subTitle='Gallery' title='Campus Photos'></Title>
      <Campus/>
      <Title subTitle='Testimonials' title='What The Students Say'></Title>
      <Testimonials></Testimonials>
    </div>
    </>
  )
}

export default App

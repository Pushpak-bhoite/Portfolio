import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import AchievementShowcase from './components/AchievementsShowcase'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'


const App = () => {
  return (
    <>
      
 <main className="overflow-hidden bg-stone-50 tracking-tighter text-stone-800 antialiased transition-colors duration-300 dark:bg-black dark:text-gray-200">
         <Navbar />
         <HeroSection />
         <About />
         <Experience />
         <Projects />
         <Skills />
         <AchievementShowcase />
         {/* <Testimonials /> */}
         <ContactForm />
         <Footer />
       </main>

    </>
  )
}

export default App



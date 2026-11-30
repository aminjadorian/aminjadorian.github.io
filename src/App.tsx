import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Footer from './components/layout/Footer'
import {profile} from './data/profile'
function App() {
  return (
    <>
      <Navbar />

      <Hero
          name={profile.name}
          role={profile.role}
          description={profile.description}
          image={profile.image}
          socialLinks={profile.socialLinks}
          skills={profile.skills}
        />
      <About />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </>
  )
}

export default App

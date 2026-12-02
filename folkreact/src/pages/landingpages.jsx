
import React from 'react'

import Nav from '../component/nav'
import Hero from '../component/hero'
import Services from '../component/service'
import About from '../component/about'
import Why from '../component/why'
import Footer from '../component/footer'

const Landing = () => {
  return (
    <div>
      <Nav />

      {/* Home / Hero */}
      <section id="home">
        <Hero />
      </section>

      {/* Services */}
      <section id="services">
        <Services />
      </section>

      {/* About */}
      <section id="about">
        <About />
      </section>
     
    {/* Why */}
      <section id="Why">
        <Why />
      </section>

      {/* Footer */}
      <section id="Footer">
        <Footer />
      </section>

    </div>
  )
}

export default Landing



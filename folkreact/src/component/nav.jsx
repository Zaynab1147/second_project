

import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4">
      <section className="flex bg-white justify-between items-center mx-auto max-w-5xl h-20 rounded-2xl p-5 shadow-lg">

        <div className="flex items-center gap-3">
          <img src="newlogo.png" alt="Foko logo" />
          <h1 className="text-blue-600 text-2xl font-bold">
            FOKOREMOVALS
          </h1>
        </div>

        <ul className="flex gap-8 items-center text-xl">
          <li>
            <Link to="/" className="text-gray-600 hover:text-blue-600">
              Home
            </Link>
          </li>

          <li>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600">
              Contact
            </Link>
          </li>

          <li>
            <Link to="/services" className="text-gray-600 hover:text-blue-600">
              Service
            </Link>
          </li>

          <li>
            <Link to="/web" className="text-gray-600 hover:text-blue-600">
              web
            </Link>
          </li>
        </ul>

      </section>
    </nav>
  )
}

export default Nav



import React from 'react'

const Contact = () => {
  return (
    <section className="relative bg-blue-600 py-20 px-6 md:px-12 mt-2">

      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-stone-50 text-4xl md:text-5xl font-bold">
          Get a Free Quote Today
        </h1>

        <p className="text-2xl text-olive-400 mt-5">
          Ready to move?
        </p>
      </div>

      {/* Contact information and form */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* Contact information */}
        <div className="bg-stone-50 rounded-2xl p-8 md:p-12">

          <div className="flex items-center gap-5 mb-10">
            <img className="w-10 h-10 object-contain" src="whatsapp.png" alt="WhatsApp" />
            <p className="text-xl md:text-2xl font-bold">
              07920021955
            </p>
          </div>

          <div className="flex items-center gap-5 mb-10">
            <img className="w-10 h-10 object-contain" src="/gmail.png" alt="Email" />
            <p className="text-lg md:text-2xl font-bold break-all">
              Info@fokoremovals.co.uk
            </p>
          </div>

          <div className="flex items-start gap-5">
            <img className="w-10 h-10 object-contain" src="/location.png" alt="Location" />
            <p className="text-xl md:text-2xl font-bold">
              29 Middle Avenue,
              <br />
              Loughborough
              <br />
              LE11 5HZ
            </p>
          </div>

        </div>

        {/* Contact form */}
        <div className="bg-slate-100 rounded-2xl p-6 md:p-10">

          <h1 className="text-center font-bold text-3xl md:text-4xl mb-10">
            Client Contact Form
          </h1>

          <form className="space-y-8">

            <div>
              <label className="block text-2xl font-semibold text-black mb-4">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-transparent outline-none border-b border-gray-400 py-3 text-xl"
              />
            </div>

            <div>
              <label className="block text-2xl font-semibold text-black mb-4">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent outline-none border-b border-gray-400 py-3 text-xl"
              />
            </div>

            <div>
              <label className="block text-2xl font-semibold text-black mb-4">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full bg-transparent outline-none border-b border-gray-400 py-3 text-xl"
              />
            </div>

            <div>
              <label className="block text-2xl font-semibold text-black mb-4">
                Address
              </label>
              <input
                type="text"
                placeholder="Enter your address"
                className="w-full bg-transparent outline-none border-b border-gray-400 py-3 text-xl"
              />
            </div>

            <div>
              <label className="block text-2xl font-semibold text-black mb-4">
                Message
              </label>
              <textarea
                placeholder="Type your message..."
                rows="4"
                className="w-full bg-transparent text-xl border-b border-gray-400 outline-none resize-none py-3"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-blue-500 hover:bg-blue-600 py-5 text-stone-50 text-2xl font-semibold"
            >
              Submit
            </button>

          </form>

        </div>

      </div>

      {/* Footer */}
      <div className="text-center text-olive-400 mt-20">
        <p>
          © 2025 FOKOREMOVALS Technology. All rights reserved.
        </p>
      </div>

    </section>
  )
}

export default Contact

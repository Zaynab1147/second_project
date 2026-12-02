

import React from 'react'

const Services = () => {
  return (
    <section id="services" className="w-full py-20 px-6 md:px-16">

      <h1 className="text-5xl font-bold text-center mb-16 text-blue-600">
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {/* House Removals */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="adam.png"
            alt="House removals"
          />

          <div className="bg-stone-50 p-6">
            <h2 className="text-2xl font-bold mb-3">
              House Removals
            </h2>
            <p className="text-base text-zinc-500">
              Trusted experts in home and office furniture
              collection and timely delivery.
            </p>
          </div>
        </div>

        {/* Office Relocation */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="relocate.png"
            alt="Office relocation"
          />

          <div className="bg-stone-50 p-6">
            <h2 className="text-2xl font-bold mb-3">
              Office Relocation
            </h2>
            <p className="text-base text-zinc-500">
              Seamless moves that minimize downtime and keep
              your business running smoothly.
            </p>
          </div>
        </div>

        {/* Man and Van */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="move.png"
            alt="Man and van services"
          />

          <div className="bg-stone-50 p-6">
            <h2 className="text-2xl font-bold mb-3">
              Man & Van Services
            </h2>
            <p className="text-base text-zinc-500">
              Flexible transport solutions for small or large
              moves at short notice.
            </p>
          </div>
        </div>

      </div>

      <div className="text-center mt-12">
        <button className="text-2xl text-blue-600 font-serif">
          See All What We Offer →
        </button>

         {/* About image */}
<section className="mt-20 w-full">
  <img
    className="w-full h-auto object-cover"
    src="newabout.png"
    alt="About Foko Removals"
  />
</section>
      </div>


    </section>
  )
}

export default Services
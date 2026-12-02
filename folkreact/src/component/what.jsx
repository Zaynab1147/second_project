  
import React from 'react'

const Services = () => {
  return (
    <div className="w-full py-20 px-6 md:px-12">

      {/* Services heading */}
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 text-blue-600">
        Our Services
      </h1>

      {/* Services cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {/* House Removals */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="adam.png"
            alt="House removals"
          />

          <div className="bg-stone-50 p-6">
            <h1 className="text-2xl font-bold mb-3">
              House Removals
            </h1>

            <p className="text-base text-zinc-500">
              Trusted experts in home and office furniture collection
              and timely delivery.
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
            <h1 className="text-2xl font-bold mb-3">
              Office Relocation
            </h1>

            <p className="text-base text-zinc-500">
              Seamless moves that minimize downtime and keep your
              business running smoothly.
            </p>
          </div>
        </div>

        {/* Man and Van */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="/move.png"
            alt="Man and van services"
          />

          <div className="bg-stone-50 p-6">
            <h1 className="text-2xl font-bold mb-3">
              Man & Van Services
            </h1>

            <p className="text-base text-zinc-500">
              Flexible transport solutions for small or large moves
              at short notice.
            </p>
          </div>
        </div>

      </section>

      {/* See all services */}
      <div className="text-center mt-12">
        <button className="text-2xl text-blue-600 font-serif hover:text-blue-800 left-5">
          See All What We Offer →
        </button>
      </div>
    {/* About image */}
<section className="mt-20 w-full">
  <img
    className="w-full h-auto object-cover"
    src="newabout.png"
    alt="About Foko Removals"
  />
</section>

    </div>
  )
}

export default Services
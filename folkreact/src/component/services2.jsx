import React from 'react'

const Services2 = () => {
  return (
    <div className='text-black text-5xl ml-20 mt-10'>
      <h1>
        What we offer at<br></br>
        <span className='text-blue-600 mt-10'>Fokoremovals</span>
      </h1>

      <h2 className='text-stone-500 text-xl font-normal  mt-5'>
        Trusted experts in home and office relocations,<br></br>
  furniture collection and timely delivery
      </h2>

      <h2 className='text-stone-500 text-xl font-normal ml-200 -mt-40'>
        More than 100 Homes, offices,<br></br>
companies have used our services<br></br>
during the years.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-40">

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto mt-10">

        {/* House Removals */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="furniture.png"
            alt="Furniture and Delivery"
          />

          <div className="bg-stone-50 p-6">
            <h2 className="text-2xl font-bold mb-3">
              Furniture and Delivery
            </h2>
            <p className="text-base text-zinc-500">
              Reliable pick-up and drop-off of furniture,<br></br>
            handled with care and efficiency.
            </p>
          </div>
        </div>

        {/* Office Relocation */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="time.png"
            alt="Same day Or Booked"
          />

          <div className="bg-stone-50 p-6">
            <h2 className="text-2xl font-bold mb-3">
              Same day Or Booked
            </h2>
            <p className="text-base text-zinc-500">
             Urgent or planned moves delivered on<br></br>
             time, every time.
            </p>
          </div>
        </div>

        {/* Man and Van */}
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            className="w-full h-64 object-cover"
            src="world.png"
            alt="Local & National"
          />

          <div className="bg-stone-50 p-6">
            <h2 className="text-2xl font-bold mb-3">
              Local & National
            </h2>
            <p className="text-base text-zinc-500">
             Wherever you’re headed in the UK, we’re<br></br>
            ready to get you there.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
} 

export default Services2


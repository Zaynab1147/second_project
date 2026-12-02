
import React from 'react'

const WhyChoose = () => {
  return (
    <section className="w-full px-6 md:px-16 py-20 font-serif">

      {/* Heading section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">

        <div>
          <h1 className="text-3xl md:text-5xl  leading-tight">
            Why choose
            <br />
            <span className="text-blue-600">Fokoremovals</span>
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-stone-500">
            Your trusted partner for stress-free moves across the UK
          </p>
        </div>

        <div className="text-xl md:text-2xl text-stone-500 leading-relaxed">
          At Fokoremovalsltd, we combine professionalism,
          reliability and care to make every move smooth
          and hassle-free.
        </div>

      </div>

      {/* Reasons section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* Card 1 */}
        <div className="bg-slate-100 border border-gray-300 rounded-2xl">

          <div className="relative h-64 rounded-t-2xl overflow-hidden">
            <img
              className="absolute inset-0 w-full h-full object-cover"
              src="road.png"
              alt="Road during a removal journey"
            />

            <img
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-full object-contain object-bottom "
              src="/truck.png"
              alt="Removal truck"
            />
          </div>

          <div className="p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Fully Insured Goods in Transit
            </h2>

            <p className="text-lg text-stone-600">
              Enjoy complete peace of mind knowing your items
              are protected throughout the move.
            </p>
          </div>
        </div>

        {/* Card 2 - Courier image sticking out */}
        <div className="relative bg-slate-100 border border-gray-300 rounded-2xl mt-1 h-120">

          <img
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-3/4 h-80 object-contain object-top"
           src="/courier.png"
           alt="Professional removal team"
            />

          <div className="pt-72 p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Professional, Polite, and Punctual
            </h2>

            <p className="text-lg text-stone-600">
              Our experienced team delivers a courteous,
              timely, and hassle-free service every time.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-slate-100 border border-gray-300 rounded-2xl overflow-hidden">

          <img
            className="w-full h-64 object-cover"
            src="Shop.png"
            alt="Carefully handled belongings"
          />

          <div className="p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Your Belongings Handled with Care
            </h2>

            <p className="text-lg text-stone-600">
              We treat your possessions as if they were our
              own, ensuring safe transport at every stage.
            </p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-slate-100 border border-gray-300 rounded-2xl overflow-hidden">

          <img
            className="w-full h-64 object-cover"
            src="map.png"
            alt="UK map"
          />

          <div className="p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Based in Loughborough, Operating UK-Wide
            </h2>

            <p className="text-lg text-stone-600">
              Local expertise with national reach. Wherever
              you're moving, we've got you covered.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default WhyChoose

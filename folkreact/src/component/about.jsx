
import React from 'react'

const About = () => {
  return (
    <section className="relative w-[91%] mx-auto min-h-\[450px] bg-blue-600 py-16 px-6 md:px-20 font-serif bottom-20">
      <h1 className="text-4xl md:text-5xl text-stone-50  mb-10">
        About Us
      </h1>

      <div className="flex flex-col md:flex-row justify-between gap-10">
        <p className=" text-2xl text-stone-50 leading-relaxed max-w-3xl">
          At Foko Removals, we're all about making your move smooth and
          stress-free. Whether it's a single item, full house, or office
          relocation — we've got you covered with a friendly team, fair
          prices, and full insurance for peace of mind.
        </p>

        <p className="text-xl  text-stone-200 font-bold">
          Reliable, Fast & Timely
        </p>
      </div>
    </section>
  )
}

export default About

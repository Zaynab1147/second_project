import React, { useState, useEffect } from 'react';

const backgroundImages = [
  'adam.png',
  'newabout.png',
  'relocate.png',
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Changes image every 5 seconds (5000ms)

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden flex flex-col md:flex-row justify-between gap-10 px-6 md:px-20 py-20">
      
      {/* Background Image Slideshow */}
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Left side - Contact information */}
      <div className="relative z-10 text-2xl mt-10 md:mt-20">
        <h1 className="text-stone-50 mb-5">
          Trusted By 100+
        </h1>

        <h1 className="text-stone-50 text-4xl md:text-5xl font-bold">
          <span className="text-blue-600">Foko Removals-</span>
          Your<br />
          Move, Our Mission
        </h1>

        <h2 className="text-olive-200 mt-7 text-xl md:text-2xl">
          Reliable man & van and removal services, Based in
          <br className="hidden md:block" />
          Loughborough, serving across the UK.
        </h2>

        <p className="text-stone-50 mt-10">07920021955</p>
        <p className="text-stone-50 mt-5">info@fokoremovals.co.uk</p>
      </div>

      {/* Right side - Contact form */}
      <div className="relative z-10 w-full md:max-w-xl bg-[#5e5b58] rounded-3xl border border-gray-100 p-6 md:p-10">

        <h1 className="text-center mt-5 font-bold text-3xl md:text-4xl text-stone-50">
          Client Contact Form
        </h1>

        <form className="mt-10">

          <div className="mb-8">
            <label className="block text-2xl font-semibold text-stone-50 mb-4">
              Name
            </label>
            <input
              className="w-full bg-transparent text-stone-50 border-b border-gray-100 outline-none py-3"
              type="text"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-8">
            <label className="block text-2xl font-semibold text-stone-50 mb-4">
              Email
            </label>
            <input
              className="w-full bg-transparent text-stone-50 border-b border-gray-100 outline-none py-3"
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-8">
            <label className="block text-2xl font-semibold text-stone-50 mb-4">
              Phone Number
            </label>
            <input
              className="w-full bg-transparent text-stone-50 border-b border-gray-100 outline-none py-3"
              type="tel"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="mb-8">
            <label className="block text-2xl font-semibold text-stone-50 mb-4">
              Address
            </label>
            <input
              className="w-full bg-transparent text-stone-50 border-b border-gray-100 outline-none py-3"
              type="text"
              placeholder="Enter your address"
            />
          </div>

          <div className="mb-8">
            <label className="block text-2xl font-semibold text-stone-50 mb-4">
              Message
            </label>
            <textarea
              className="w-full bg-transparent text-stone-50 border-b border-gray-100 outline-none py-3"
              placeholder="Type your message"
              rows="3"
            />
          </div>

          <button
            type="submit"
            className="w-full h-16 bg-blue-500 hover:bg-blue-600 rounded-2xl text-stone-50 text-xl font-semibold"
          >
            Send Message
          </button>

        </form>
      </div>

    </div>
  );
};

export default Hero;

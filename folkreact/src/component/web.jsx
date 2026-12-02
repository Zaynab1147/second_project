import React from 'react'
import Services from '../data/map'

const Web = () => {
  return (
    <section className='bg-pink-600 '>
        {Services.map((product,index) => (
        <div
            key={index} className='group p-8 sm:p-12 border-r text-white border-b border-neutral-800 hover:bg-neutral-950 transition-colors flex-col justify-between '>
           <h1 className='flex text-pink-400  '>{index+1}</h1>

           <h3 className='flex justify-center flex-row tracking-wide mb-4 font-bold uppercase'>{product.item}</h3>

           <p className='flex justify-center flex-row tracking-wide mb-4 font-bold uppercase'>{product.brand}</p>

           <p className='flex justify-center flex-row leading-relaxed sm:text-base  mb-8'>{product.cost}</p>
           
              </div>

               
        
  ) )}
    </section>
  )
}

export default Web
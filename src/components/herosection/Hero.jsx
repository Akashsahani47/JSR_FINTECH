import React from 'react'

const Hero = () => {
  return (
    <div className='bg-[#112A28] h-150 p-20 '>
      <div className='max-w-6xl max-auto flex flex-col gap-10 text-white p-20'>
        <div className='flex flex-col gap-10 ml-13'>
   <h1 className='text-5xl font-bold text-[#EF9C82]'>JSR Fintech: Your Wealth Journey Begins</h1>
        <h3 className='text-gray-50 text-xl'>Unlock your financial potential. Partner with JSR Fintech for smarter investments.</h3>
        <div className='flex gap-5'>
          <button className='px-5 py-3 bg-[#EF9C82] rounded'>Open an Account</button>
          <button className='px-5 py-3 border border-[#EF9C82] rounded'>Learn More</button>
        </div>
        
        </div>
      </div>
    </div>
  )
}

export default Hero

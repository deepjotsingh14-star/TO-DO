import React from 'react'

const Blur = () => {
  return (
   <div className="   h-full w-full relative  p-10 bg-amber-50 bg-[url('/noise.svg')] rounded-3xl  flex items-center justify-center overflow-hidden ">
         <div className="h-80   w-80 rounded-full animate-fadein "
                      style={{
            backgroundImage: `url('/noise.svg'), radial-gradient(circle, rgba(92, 88, 88, 1) 0%, rgba(0, 0, 0, 1) 50%)`,
          }}
                    >
                     </div>
                     
                     <div className="h-full w-full absolute inset-0 backdrop-blur-md">
                      
                     </div>
    </div>
  )
}

export default Blur
